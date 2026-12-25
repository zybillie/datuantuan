export { appendLedger, nowStr, walletBalance } from './commission.js';
import type { DatabaseClient } from '../db/database.js';
import { getSettingInt } from '../middleware/platform-rbac.js';
export function getSettingIntSafe(db: DatabaseClient, key: string, fallback: number): number {
  return getSettingInt(db, key, fallback);
}
