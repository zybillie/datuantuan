import crypto from 'node:crypto';
import type { DatabaseClient } from '../db/database.js';

let boundDb: DatabaseClient | null = null;

export function bindAuthDb(db: DatabaseClient): void {
  boundDb = db;
}

export function sha256(v: string): string {
  return crypto.createHash('sha256').update(v).digest('hex');
}

export function revokeAuthToken(db: DatabaseClient, token: string, userId: number, expSeconds?: number): void {
  const expiresAt = expSeconds ? new Date(expSeconds * 1000).toISOString() : '';
  db.run(
    "INSERT OR REPLACE INTO auth_token_revocations (token_hash, user_id, expires_at, revoked_at) VALUES (?, ?, ?, datetime('now'))",
    [sha256(token), userId, expiresAt],
  );
}

export function isAuthTokenRevoked(token: string): boolean {
  if (!boundDb || !token) return false;
  try {
    return !!boundDb.get('SELECT token_hash FROM auth_token_revocations WHERE token_hash = ?', [sha256(token)]);
  } catch {
    return false;
  }
}
