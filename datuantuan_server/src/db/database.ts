import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import initSqlJs, { type Database as SqlJsDatabase, type SqlValue } from 'sql.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export class DatabaseClient {
  private db: SqlJsDatabase;
  private dbPath: string;
  private inTx = false;
  private lockPath = '';
  private lockHeld = false;

  private constructor(db: SqlJsDatabase, dbPath: string) {
    this.db = db;
    this.dbPath = dbPath;
  }

  static async open(dbPath: string): Promise<DatabaseClient> {
    const SQL = await initSqlJs();
    const memory = dbPath === ':memory:' || dbPath === '';
    if (!memory) fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    const lockPath = memory ? '' : acquireDbLock(dbPath);
    try {
      return DatabaseClient.openLocked(SQL, dbPath, memory, lockPath);
    } catch (err) {
      if (lockPath) releaseDbLock(lockPath);
      throw err;
    }
  }

  private static openLocked(SQL: Awaited<ReturnType<typeof initSqlJs>>, dbPath: string, memory: boolean, lockPath: string): DatabaseClient {
    let db: SqlJsDatabase;
    if (!memory && fs.existsSync(dbPath)) {
      const buf = fs.readFileSync(dbPath);
      db = new SQL.Database(new Uint8Array(buf));
    } else {
      db = new SQL.Database();
    }
    const client = new DatabaseClient(db, dbPath);
    client.lockPath = lockPath;
    client.lockHeld = !!lockPath;
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8');
    db.run(schemaSql);
    client.persist();
    return client;
  }

  all<T = Record<string, unknown>>(sql: string, params: SqlValue[] = []): T[] {
    const stmt = this.db.prepare(sql);
    try {
      stmt.bind(params);
      const rows: T[] = [];
      while (stmt.step()) {
        rows.push(stmt.getAsObject() as T);
      }
      return rows;
    } finally {
      stmt.free();
    }
  }

  get<T = Record<string, unknown>>(sql: string, params: SqlValue[] = []): T | undefined {
    const rows = this.all<T>(sql, params);
    return rows[0];
  }

  run(sql: string, params: SqlValue[] = []): { lastInsertRowid: number; changes: number } {
    this.db.run(sql, params);
    const idRow = this.get<{ id: number }>('SELECT last_insert_rowid() AS id');
    const chRow = this.get<{ c: number }>('SELECT changes() AS c');
    if (!this.inTx) {
      this.persist();
    }
    return {
      lastInsertRowid: Number(idRow?.id ?? 0),
      changes: Number(chRow?.c ?? 0),
    };
  }

  transaction<T>(fn: () => T): T {
    if (this.inTx) return fn(); // 已在事务内：复用外层事务，避免嵌套 BEGIN
    this.db.run('BEGIN IMMEDIATE');
    this.inTx = true;
    try {
      const out = fn();
      this.db.run('COMMIT');
      this.inTx = false;
      this.persist();
      return out;
    } catch (err) {
      this.db.run('ROLLBACK');
      this.inTx = false;
      throw err;
    }
  }

  persist(): void {
    if (this.dbPath === ':memory:' || this.dbPath === '') return;
    const data = this.db.export();
    const tmpPath = `${this.dbPath}.tmp`;
    fs.writeFileSync(tmpPath, Buffer.from(data));
    fs.renameSync(tmpPath, this.dbPath);
  }

  close(): void {
    this.persist();
    this.db.close();
    if (this.lockHeld && this.lockPath) {
      releaseDbLock(this.lockPath);
      this.lockHeld = false;
    }
  }
}

/**
 * 跨进程保护：sql.js 为内存态整库落盘，同一文件被两个进程打开会互相覆盖。
 * 启动时独占创建 <db>.lock（内容为 pid）；锁已存在且持有进程仍存活则拒绝启动；持有进程已退出的陈旧锁自动接管。
 * 同一进程内重复打开同一文件（如测试重启校验）按引用计数放行。
 */
const heldLocks = new Map<string, number>();

function pidAlive(pid: number): boolean {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (err) {
    return (err as NodeJS.ErrnoException).code === 'EPERM';
  }
}

export function acquireDbLock(dbPath: string): string {
  const lockPath = path.resolve(dbPath) + '.lock';
  const held = heldLocks.get(lockPath) || 0;
  if (held > 0) {
    heldLocks.set(lockPath, held + 1);
    return lockPath;
  }
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const fd = fs.openSync(lockPath, 'wx');
      fs.writeSync(fd, String(process.pid));
      fs.closeSync(fd);
      heldLocks.set(lockPath, 1);
      return lockPath;
    } catch (err) {
      if ((err as NodeJS.ErrnoException).code !== 'EEXIST') throw err;
      const owner = Number(String(fs.readFileSync(lockPath, 'utf8')).trim());
      if (owner === process.pid) {
        heldLocks.set(lockPath, 1);
        return lockPath;
      }
      if (pidAlive(owner)) {
        throw new Error('数据库文件已被另一进程占用（pid ' + owner + '，锁文件 ' + lockPath + '），sql.js 架构仅支持单进程运行');
      }
      try {
        fs.unlinkSync(lockPath);
      } catch {
        /* 竞争中被其他进程清理 */
      }
    }
  }
  throw new Error('无法获取数据库锁文件 ' + lockPath);
}

export function releaseDbLock(lockPath: string): void {
  const held = heldLocks.get(lockPath) || 0;
  if (held > 1) {
    heldLocks.set(lockPath, held - 1);
    return;
  }
  heldLocks.delete(lockPath);
  try {
    const owner = Number(String(fs.readFileSync(lockPath, 'utf8')).trim());
    if (owner === process.pid) fs.unlinkSync(lockPath);
  } catch {
    /* 已释放 */
  }
}
