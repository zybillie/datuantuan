import type { FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';

type Row = Record<string, unknown>;

/** 订单写操作归属：平台管理员、订单所属团长/供货团长/帮卖团长本人，或其开启 order_manage 的管理员 */
export function canManageOrder(db: DatabaseClient, request: FastifyRequest, order: Row): boolean {
  const uid = Number(request.authUser?.userId || 0);
  if (!uid) return false;
  if (request.authUser && resolvePlatformActor(db, request.authUser)) return true;
  const owners = [Number(order.captain_id || 0), Number(order.supply_captain_id || 0), Number(order.resell_captain_id || 0)].filter((x) => x > 0);
  if (owners.includes(uid)) return true;
  for (const c of owners) {
    const ca = db.get<Row>(
      "SELECT perm_order_manage FROM captain_admins WHERE captain_id = ? AND admin_user_id = ? AND status = 'active'",
      [c, uid],
    );
    if (ca && Number(ca.perm_order_manage) === 1) return true;
  }
  return false;
}
