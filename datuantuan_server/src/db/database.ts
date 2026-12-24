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

  private constructor(db: SqlJsDatabase, dbPath: string) {
    this.db = db;
    this.dbPath = dbPath;
  }

  static async open(dbPath: string): Promise<DatabaseClient> {
    const SQL = await initSqlJs();
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
    let db: SqlJsDatabase;
    if (fs.existsSync(dbPath)) {
      const buf = fs.readFileSync(dbPath);
      db = new SQL.Database(new Uint8Array(buf));
    } else {
      db = new SQL.Database();
    }
    const client = new DatabaseClient(db, dbPath);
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
    this.db.run('BEGIN');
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
    const data = this.db.export();
    const tmpPath = `${this.dbPath}.tmp`;
    fs.writeFileSync(tmpPath, Buffer.from(data));
    fs.renameSync(tmpPath, this.dbPath);
  }

  close(): void {
    this.persist();
    this.db.close();
  }
}
