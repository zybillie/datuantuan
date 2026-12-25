/**
 * 只读核对：历史上已驳回（status=3 / status_code=rejected）但未退回余额的提现单。
 * 不自动补退。用法：DB_PATH=/path/to/datuantuan.sqlite npx tsx scripts/audit-unrefunded-rejected-withdraws.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import initSqlJs from 'sql.js';

const dbPath = path.resolve(process.env.DB_PATH || path.join(path.dirname(new URL(import.meta.url).pathname), '../var/datuantuan.sqlite'));

async function main() {
  if (!fs.existsSync(dbPath)) {
    console.error('数据库文件不存在: ' + dbPath);
    process.exit(1);
  }
  const SQL = await initSqlJs();
  const db = new SQL.Database(new Uint8Array(fs.readFileSync(dbPath)));
  const cols = db.exec('PRAGMA table_info(withdraw_records)');
  const names = (cols[0]?.values || []).map((v) => String(v[1]));
  const hasCode = names.includes('status_code');
  const hasRefunded = names.includes('refunded_at');
  const sql = `SELECT w.id, w.withdraw_sn, w.user_id, w.amount_fen, w.status, ${hasCode ? 'w.status_code' : "'' AS status_code"}, ${hasRefunded ? 'w.refunded_at' : "'' AS refunded_at"}, w.created_at
    FROM withdraw_records w
    WHERE (w.status = 3 ${hasCode ? "OR w.status_code = 'rejected'" : ''})
    ORDER BY w.id`;
  const res = db.exec(sql);
  const rows = res[0]?.values || [];
  const colsOut = res[0]?.columns || [];
  const list = rows.map((r) => Object.fromEntries(colsOut.map((c, i) => [c, r[i]])));
  const unrefunded = list.filter((w) => {
    if (String(w.refunded_at || '')) return false;
    const led = db.exec(
      "SELECT COUNT(*) FROM wallet_ledgers WHERE biz_type = 'withdraw_refund' AND biz_id = '" + String(w.withdraw_sn).replace(/'/g, "''") + "'",
    );
    const c = Number(led[0]?.values?.[0]?.[0] ?? 0);
    return c === 0;
  });
  console.log(JSON.stringify({ db: dbPath, rejected_total: list.length, unrefunded_count: unrefunded.length, unrefunded }, null, 2));
  db.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
