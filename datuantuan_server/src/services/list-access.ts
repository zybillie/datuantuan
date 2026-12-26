import type { FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { extractToken, getOptionalAuthUser, type AuthUser } from '../middleware/auth.js';
import {
  authenticatePlatform,
  hasPermission,
  resolvePlatformActor,
  type PlatformActor,
} from '../middleware/platform-rbac.js';
import { isPlatformToken } from './platform-session.js';

export type ListViewer =
  | { kind: 'public' }
  | { kind: 'invalid' }
  | { kind: 'captain'; user: AuthUser; captainIds: number[] }
  | { kind: 'platform'; user: AuthUser; actor: PlatformActor; canSeeCost: boolean };

const PUBLIC_GOODS_FIELDS = [
  'id',
  'captain_id',
  'library_category_id',
  'platform_category_id',
  'platform_category_path',
  'title',
  'subtitle',
  'cover_url',
  'images_json',
  'price_fen',
  'original_price_fen',
  'stock',
  'sales_count',
  'status',
  'created_at',
  'updated_at',
] as const;

const PUBLIC_ACTIVITY_FIELDS = [
  'id',
  'captain_id',
  'title',
  'description',
  'cover_url',
  'status',
  'start_time',
  'end_time',
  'order_count',
  'created_at',
  'updated_at',
  'activity_type',
] as const;

const COST_FIELDS = ['cost_price_fen'] as const;

export function isDraftActivityStatus(status: unknown): boolean {
  const value = Number(status);
  return value === 0 || value === 3;
}

export function publicActivitySql(alias = ''): string {
  const p = alias ? `${alias}.` : '';
  return [
    `COALESCE(${p}is_deleted, 0) = 0`,
    `${p}status NOT IN (0, 3, 4)`,
    `COALESCE(${p}audit_status, 'approved') = 'approved'`,
    `COALESCE(${p}activity_type, 'normal') != 'evaluation'`,
    `COALESCE(${p}privacy_display_mode, 0) = 0`,
    `${p}title NOT LIKE '%隐藏%'`,
  ].join(' AND ');
}

export const PUBLIC_ACTIVITY_SQL = publicActivitySql();

/** Follow-card titles use the same public activity visibility rules. */
export function publicFollowActivitySql(alias = ''): string {
  return publicActivitySql(alias);
}

export const PUBLIC_GOODS_SQL = [
  'status = 1',
  "COALESCE(audit_status, 'approved') = 'approved'",
  "COALESCE(source_type, 'captain_self') = 'captain_self'",
].join(' AND ');

export const CATALOG_GOODS_SQL = [
  'status = 1',
  "COALESCE(audit_status, 'approved') = 'approved'",
  "source_type IN ('platform_supply', 'supplier')",
].join(' AND ');

function managedCaptainIds(db: DatabaseClient, userId: number): number[] {
  const rows = db.all<{ captain_id: number }>(
    "SELECT captain_id FROM captain_admins WHERE admin_user_id = ? AND status = 'active' AND perm_activity_manage = 1",
    [userId],
  );
  return rows.map((r) => Number(r.captain_id)).filter((id) => id > 0);
}

export function resolveListViewer(db: DatabaseClient, request: FastifyRequest): ListViewer {
  const token = extractToken(request);
  if (token && isPlatformToken(token)) {
    const auth = authenticatePlatform(db, request);
    if (!auth.ok) return { kind: 'invalid' };
    const actor = resolvePlatformActor(db, auth.user);
    if (!actor) return { kind: 'invalid' };
    return {
      kind: 'platform',
      user: auth.user,
      actor,
      canSeeCost: hasPermission(actor, 'goods:read'),
    };
  }

  const optional = getOptionalAuthUser(request);
  if (optional.invalid) return { kind: 'invalid' };
  if (!optional.user) return { kind: 'public' };

  const actor = resolvePlatformActor(db, optional.user);
  if (actor) {
    return {
      kind: 'platform',
      user: optional.user,
      actor,
      canSeeCost: hasPermission(actor, 'goods:read'),
    };
  }

  const role = String(optional.user.role || '').trim().toLowerCase();
  const captainIds = new Set<number>();
  if (role === 'captain') {
    captainIds.add(Number(optional.user.userId));
  }
  for (const id of managedCaptainIds(db, Number(optional.user.userId))) {
    captainIds.add(id);
  }
  if (captainIds.size > 0) {
    return { kind: 'captain', user: optional.user, captainIds: [...captainIds] };
  }
  return { kind: 'public' };
}

export function pickFields(row: Record<string, unknown>, fields: readonly string[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of fields) {
    if (Object.prototype.hasOwnProperty.call(row, field)) {
      out[field] = row[field];
    }
  }
  return out;
}

export function sanitizeGoodsRow(
  row: Record<string, unknown>,
  viewer: ListViewer,
  mode: 'public' | 'manage' | 'catalog',
): Record<string, unknown> {
  if (mode === 'public') {
    return pickFields(row, PUBLIC_GOODS_FIELDS);
  }
  const out = { ...row };
  const canSeeCost = viewer.kind === 'platform' && viewer.canSeeCost;
  if (!canSeeCost) {
    for (const field of COST_FIELDS) delete out[field];
  }
  if (mode === 'catalog') {
    for (const field of COST_FIELDS) delete out[field];
  }
  return out;
}

export function sanitizeActivityRow(row: Record<string, unknown>, mode: 'public' | 'manage'): Record<string, unknown> {
  if (mode === 'public') {
    return pickFields(row, PUBLIC_ACTIVITY_FIELDS);
  }
  return { ...row };
}

export function isPublicGoodsRow(row: Record<string, unknown>): boolean {
  return (
    Number(row.status) === 1 &&
    String(row.audit_status || 'approved') === 'approved' &&
    String(row.source_type || 'captain_self') === 'captain_self'
  );
}

export function isPublicActivityRow(row: Record<string, unknown>): boolean {
  const title = String(row.title || '');
  return (
    Number(row.is_deleted || 0) === 0 &&
    !isDraftActivityStatus(row.status) &&
    Number(row.status) !== 4 &&
    String(row.audit_status || 'approved') === 'approved' &&
    String(row.activity_type || 'normal') !== 'evaluation' &&
    Number(row.privacy_display_mode || 0) === 0 &&
    !title.includes('隐藏')
  );
}

export function canManageCaptain(viewer: ListViewer, captainId: number): boolean {
  if (viewer.kind === 'platform') return true;
  if (viewer.kind === 'captain') return viewer.captainIds.includes(Number(captainId));
  return false;
}

/** 管理详情：所属团长/协管，或具备商品读取权限的平台管理员 */
export function canReadGoodsManageDetail(viewer: ListViewer, captainId: number): boolean {
  if (viewer.kind === 'platform') {
    return hasPermission(viewer.actor, 'goods:read');
  }
  return canManageCaptain(viewer, captainId);
}
