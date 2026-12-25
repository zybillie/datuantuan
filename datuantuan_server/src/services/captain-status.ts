import type { DatabaseClient } from '../db/database.js';

type Row = Record<string, unknown>;

export const BUSINESS_STATUSES = ['pending_audit', 'active', 'closed_temp', 'paused', 'risk_frozen'];

export function effectiveStatus(profile: Row | undefined): string {
  if (!profile) return 'active';
  const audit = String(profile.audit_status || 'approved');
  const biz = String(profile.business_status || 'active');
  if (audit === 'pending' || biz === 'pending_audit') return 'pending_audit';
  if (audit === 'disabled') return 'disabled';
  if (biz === 'risk_frozen') return 'risk_frozen';
  if (biz === 'closed_temp' || biz === 'paused') return 'closed_temp';
  return 'active';
}

/** 新建类动作拦截：休市 40341 / 待审核 40342 */
export function captainBusinessBlock(db: DatabaseClient, captainId: number): { code: number; msg: string } | null {
  if (!captainId) return null;
  const p = db.get<Row>('SELECT business_status, audit_status FROM captain_profiles WHERE user_id = ?', [captainId]);
  if (!p) return null;
  const eff = effectiveStatus(p);
  if (eff === 'pending_audit') return { code: 40342, msg: '团长资料待平台审核，暂不可开团或接单' };
  if (eff === 'closed_temp') return { code: 40341, msg: '该团长已休市，暂不接受新订单/开团' };
  return null;
}

export function captainStatusView(db: DatabaseClient, captainId: number): { business_status: string; effective_status: string } {
  const p = db.get<Row>('SELECT business_status, audit_status FROM captain_profiles WHERE user_id = ?', [captainId]);
  return { business_status: String(p?.business_status || 'active'), effective_status: effectiveStatus(p) };
}
