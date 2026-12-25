import { settleInviteRewardForOrder } from '../routes/invite.js';
import type { DatabaseClient } from '../db/database.js';

export interface MemberLevelMatch {
  levelId: number;
  levelNo: number;
  levelName: string;
  minGrowth: number;
  pointsRate: number;
  discountRate: number;
  benefitsDesc: string;
}

export interface MemberAccountRow {
  id: number;
  captain_id: number;
  user_id: number;
  level_id: number;
  level_name: string;
  growth_value: number;
  points_balance: number;
  total_points_earned: number;
  total_points_spent: number;
  created_at: string;
  updated_at: string;
}

export interface OrderRewardResult {
  awarded: boolean;
  reason?: string;
  pointsEarned: number;
  growthEarned: number;
  pointsBalanceAfter?: number;
  growthAfter?: number;
  levelName?: string;
}

const DEFAULT_LEVEL: MemberLevelMatch = {
  levelId: 0,
  levelNo: 0,
  levelName: '普通会员',
  minGrowth: 0,
  pointsRate: 1.0,
  discountRate: 1.0,
  benefitsDesc: '',
};

export function resolveMemberLevel(
  db: DatabaseClient,
  captainId: number,
  growthValue: number,
): MemberLevelMatch {
  const row = db.get<Record<string, unknown>>(
    `SELECT id, level_no, name, min_growth, points_rate, discount_rate, benefits_desc
     FROM member_levels
     WHERE captain_id = ? AND status = 1 AND min_growth <= ?
     ORDER BY min_growth DESC, level_no DESC, id DESC
     LIMIT 1`,
    [captainId, Math.max(0, Math.floor(growthValue))],
  );
  if (!row) return { ...DEFAULT_LEVEL };
  return {
    levelId: Number(row.id),
    levelNo: Number(row.level_no || 1),
    levelName: String(row.name || '普通会员'),
    minGrowth: Number(row.min_growth || 0),
    pointsRate: Math.max(0.1, Number(row.points_rate || 1.0)),
    discountRate: Math.min(1.0, Math.max(0.1, Number(row.discount_rate || 1.0))),
    benefitsDesc: String(row.benefits_desc || ''),
  };
}

export function ensureMemberAccount(
  db: DatabaseClient,
  captainId: number,
  userId: number,
): MemberAccountRow {
  const existing = db.get<MemberAccountRow>(
    'SELECT * FROM member_accounts WHERE captain_id = ? AND user_id = ?',
    [captainId, userId],
  );
  if (existing) return existing;
  const level = resolveMemberLevel(db, captainId, 0);
  db.run(
    `INSERT OR IGNORE INTO member_accounts
      (captain_id, user_id, level_id, level_name, growth_value, points_balance, total_points_earned, total_points_spent)
     VALUES (?, ?, ?, ?, 0, 0, 0, 0)`,
    [captainId, userId, level.levelId, level.levelName],
  );
  return db.get<MemberAccountRow>(
    'SELECT * FROM member_accounts WHERE captain_id = ? AND user_id = ?',
    [captainId, userId],
  )!;
}

export function syncAllCaptainMemberLevels(db: DatabaseClient, captainId: number): void {
  const accounts = db.all<{ id: number; growth_value: number }>(
    'SELECT id, growth_value FROM member_accounts WHERE captain_id = ?',
    [captainId],
  );
  for (const acct of accounts) {
    const level = resolveMemberLevel(db, captainId, Number(acct.growth_value || 0));
    db.run(
      "UPDATE member_accounts SET level_id = ?, level_name = ?, updated_at = datetime('now') WHERE id = ?",
      [level.levelId, level.levelName, acct.id],
    );
  }
}

export function isCaptainMember(
  db: DatabaseClient,
  captainId: number,
  userId: number,
): boolean {
  const hit = db.get<{ ok: number }>(
    `SELECT 1 AS ok
     WHERE EXISTS (SELECT 1 FROM member_accounts WHERE captain_id = ? AND user_id = ?)
        OR EXISTS (SELECT 1 FROM orders WHERE captain_id = ? AND buyer_id = ?)
        OR EXISTS (SELECT 1 FROM captain_follows WHERE captain_id = ? AND follower_id = ?)`,
    [captainId, userId, captainId, userId, captainId, userId],
  );
  return Boolean(hit);
}

/**
 * 订单确认收货时自动累计成长值并发放积分（单事务 + 幂等唯一键保证不重复发放）。
 * 规则：每实付 1 元（100 分）累计 1 成长值（>0 分保底 1），积分 = floor(实付元 * 当前等级积分倍率)（保底 1）。
 */
// Auto-also settles invitee first-order reward idempotently when confirmed
export function awardOrderMembershipRewards(
  db: DatabaseClient,
  orderId: number,
): OrderRewardResult {
  const order = db.get<Record<string, unknown>>(
    'SELECT id, order_sn, captain_id, buyer_id, paid_amount_fen, status, confirm_receipt_at FROM orders WHERE id = ?',
    [orderId],
  );
  if (!order) return { awarded: false, reason: 'order_not_found', pointsEarned: 0, growthEarned: 0 };
  const captainId = Number(order.captain_id || 0);
  const buyerId = Number(order.buyer_id || 0);
  const status = Number(order.status || 0);
  const paidFen = Math.max(0, Math.floor(Number(order.paid_amount_fen || 0)));
  if (captainId <= 0 || buyerId <= 0 || captainId === buyerId) {
    return { awarded: false, reason: 'invalid_party', pointsEarned: 0, growthEarned: 0 };
  }
  if ([10, 50, 60].includes(status)) {
    return { awarded: false, reason: 'invalid_status', pointsEarned: 0, growthEarned: 0 };
  }
  if (!String(order.confirm_receipt_at || '') && status !== 40) {
    return { awarded: false, reason: 'not_confirmed', pointsEarned: 0, growthEarned: 0 };
  }
  if (paidFen <= 0) {
    return { awarded: false, reason: 'zero_paid', pointsEarned: 0, growthEarned: 0 };
  }

  return db.transaction<OrderRewardResult>(() => {
    const bizId = String(orderId);
    const dup = db.get<{ id: number }>(
      `SELECT id FROM member_point_ledgers
       WHERE captain_id = ? AND user_id = ? AND biz_type = 'order_reward' AND biz_id = ?`,
      [captainId, buyerId, bizId],
    );
    if (dup) {
      return { awarded: false, reason: 'already_awarded', pointsEarned: 0, growthEarned: 0 };
    }

    const acct = ensureMemberAccount(db, captainId, buyerId);
    const curGrowth = Math.max(0, Number(acct.growth_value || 0));
    const curPoints = Math.max(0, Number(acct.points_balance || 0));
    const currentLevel = resolveMemberLevel(db, captainId, curGrowth);

    const growthEarned = Math.max(1, Math.floor(paidFen / 100));
    const pointsEarned = Math.max(1, Math.floor((paidFen / 100) * currentLevel.pointsRate));
    const newGrowth = curGrowth + growthEarned;
    const newPoints = curPoints + pointsEarned;
    const nextLevel = resolveMemberLevel(db, captainId, newGrowth);

    db.run(
      `UPDATE member_accounts
       SET growth_value = ?,
           points_balance = ?,
           total_points_earned = total_points_earned + ?,
           level_id = ?,
           level_name = ?,
           updated_at = datetime('now')
       WHERE captain_id = ? AND user_id = ?`,
      [newGrowth, newPoints, pointsEarned, nextLevel.levelId, nextLevel.levelName, captainId, buyerId],
    );

    db.run(
      `INSERT INTO member_point_ledgers
        (captain_id, user_id, change_points, balance_after, change_growth, growth_after, biz_type, biz_id, remark, operator_id)
       VALUES (?, ?, ?, ?, ?, ?, 'order_reward', ?, ?, 0)`,
      [
        captainId,
        buyerId,
        pointsEarned,
        newPoints,
        growthEarned,
        newGrowth,
        bizId,
        `订单 ${String(order.order_sn || orderId)} 确认收货奖励`,
      ],
    );

    return {
      awarded: true,
      pointsEarned,
      growthEarned,
      pointsBalanceAfter: newPoints,
      growthAfter: newGrowth,
      levelName: nextLevel.levelName,
    };
  });
}
