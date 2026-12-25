#!/usr/bin/env bash
# SQLite 一致性热备：sql.js 以临时文件 + 原子 rename 落盘，直接复制当前文件即为一致快照。
# 复制后执行完整性校验，gzip 保存，滚动保留 7 天。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DB="${DB_PATH:-$ROOT/var/datuantuan.sqlite}"
DEST="${BACKUP_DIR:-$ROOT/backups}"
KEEP_DAYS="${BACKUP_KEEP_DAYS:-7}"
mkdir -p "$DEST"
if [[ ! -f "$DB" ]]; then
  echo "database not found: $DB" >&2
  exit 1
fi
STAMP="$(date +%Y%m%d-%H%M%S)"
TMP="$DEST/.snap-$STAMP.sqlite"
cp "$DB" "$TMP"
check_integrity() {
  local file="$1"
  if command -v sqlite3 >/dev/null 2>&1; then
    sqlite3 "$file" 'PRAGMA integrity_check;'
  else
    node --input-type=module -e "
      import fs from 'node:fs';
      import initSqlJs from 'sql.js';
      const SQL = await initSqlJs();
      const db = new SQL.Database(new Uint8Array(fs.readFileSync(process.argv[1])));
      const r = db.exec('PRAGMA integrity_check');
      console.log(String(r[0]?.values?.[0]?.[0] ?? 'missing'));
      db.close();
    " "$file"
  fi
}
RESULT="$(check_integrity "$TMP" | tr -d '\r' | head -n 1)"
if [[ "$RESULT" != "ok" ]]; then
  echo "integrity_check failed: $RESULT" >&2
  rm -f "$TMP"
  exit 2
fi
OUT="$DEST/datuantuan-$STAMP.sqlite.gz"
gzip -c "$TMP" > "$OUT"
rm -f "$TMP"
find "$DEST" -name 'datuantuan-*.sqlite.gz' -type f -mtime +"$KEEP_DAYS" -delete
echo "backup ok: $OUT"
