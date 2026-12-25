import type { DatabaseClient } from '../db/database.js';

type Row = Record<string, unknown>;

/** 实时榜单：按实际帮卖金额（剔除退款）降序，匹配阶梯 */
export function computeLeaderboardRanking(db: DatabaseClient, leaderboardId: number) {
  const lb = db.get<Row>('SELECT * FROM resell_leaderboards WHERE id = ?', [leaderboardId]);
  if (!lb) return null;
  const tiers = db.all<Row>('SELECT * FROM resell_leaderboard_tiers WHERE leaderboard_id = ? ORDER BY tier_no ASC', [leaderboardId]);
  let scopeSql = '';
  const params: unknown[] = [Number(lb.supply_captain_id)];
  let activityIds: number[] = [];
  try {
    activityIds = JSON.parse(String(lb.activity_ids_json || '[]'));
  } catch {
    activityIds = [];
  }
  if (lb.stat_scope === 'activities' && activityIds.length) {
    scopeSql = ' AND (o.activity_id IN (' + activityIds.map(() => '?').join(',') + ') OR a.parent_activity_id IN (' + activityIds.map(() => '?').join(',') + '))';
    params.push(...activityIds, ...activityIds);
  }
  if (lb.start_time) {
    scopeSql += ' AND o.created_at >= ?';
    params.push(String(lb.start_time));
  }
  if (lb.end_time) {
    scopeSql += ' AND o.created_at <= ?';
    params.push(String(lb.end_time));
  }
  const rows = db.all<Row>(
    "SELECT o.resell_captain_id, u.nickname, u.avatar_url, u.phone, " +
      'COALESCE(SUM(o.paid_amount_fen),0) AS gross_resell_gmv_fen, ' +
      'COALESCE(SUM(o.refund_amount_fen),0) AS refund_amount_fen, ' +
      'COALESCE(SUM(o.paid_amount_fen - o.refund_amount_fen),0) AS net_resell_gmv_fen, ' +
      'COUNT(*) AS order_count ' +
      'FROM orders o LEFT JOIN activities a ON a.id = o.activity_id LEFT JOIN users u ON u.id = o.resell_captain_id ' +
      "WHERE o.supply_captain_id = ? AND o.resell_captain_id > 0 AND o.status IN (20,30,40,60)" +
      scopeSql +
      ' GROUP BY o.resell_captain_id',
    params as never,
  );
  const metric = String(lb.metric || 'net_amount');
  rows.sort((x, y) =>
    metric === 'order_count'
      ? Number(y.order_count) - Number(x.order_count)
      : Number(y.net_resell_gmv_fen) - Number(x.net_resell_gmv_fen),
  );
  const saved = db.all<Row>('SELECT resell_captain_id, reward_status FROM resell_leaderboard_entries WHERE leaderboard_id = ?', [leaderboardId]);
  const rewardMap = new Map(saved.map((s) => [Number(s.resell_captain_id), String(s.reward_status)]));
  const ranking = rows.map((r, i) => {
    const net = Number(r.net_resell_gmv_fen);
    const cnt = Number(r.order_count);
    let matched = 0;
    let reward: Row | null = null;
    for (const t of tiers) {
      const th = metric === 'order_count' ? Number(t.threshold_order_count) : Number(t.threshold_amount_fen);
      const val = metric === 'order_count' ? cnt : net;
      if (th > 0 && val >= th) {
        matched = Number(t.tier_no);
        reward = t;
      }
    }
    return {
      rank_no: i + 1,
      resell_captain_id: Number(r.resell_captain_id),
      nickname: r.nickname,
      avatar_url: r.avatar_url,
      phone: r.phone,
      gross_resell_gmv_fen: Number(r.gross_resell_gmv_fen),
      refund_amount_fen: Number(r.refund_amount_fen),
      net_resell_gmv_fen: net,
      order_count: cnt,
      matched_tier: matched,
      reward_desc: reward ? reward.reward_desc : '',
      reward_amount_fen: reward ? Number(reward.reward_amount_fen) : 0,
      reward_status: rewardMap.get(Number(r.resell_captain_id)) || 'pending',
    };
  });
  // 持久化实时快照
  for (const e of ranking) {
    db.run(
      'INSERT INTO resell_leaderboard_entries (leaderboard_id, resell_captain_id, gross_resell_gmv_fen, refund_amount_fen, net_resell_gmv_fen, order_count, rank_no, matched_tier, reward_status, updated_at) ' +
        "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now')) " +
        'ON CONFLICT(leaderboard_id, resell_captain_id) DO UPDATE SET gross_resell_gmv_fen = excluded.gross_resell_gmv_fen, refund_amount_fen = excluded.refund_amount_fen, net_resell_gmv_fen = excluded.net_resell_gmv_fen, order_count = excluded.order_count, rank_no = excluded.rank_no, matched_tier = excluded.matched_tier, updated_at = excluded.updated_at',
      [leaderboardId, e.resell_captain_id, e.gross_resell_gmv_fen, e.refund_amount_fen, e.net_resell_gmv_fen, e.order_count, e.rank_no, e.matched_tier, e.reward_status],
    );
  }
  return {
    leaderboard: { ...lb, tier_count: tiers.length, payout_type: lb.payout_type },
    tiers,
    ranking,
    reward_wechat_id: lb.reward_wechat_id,
    participant_count: ranking.length,
  };
}

export function validateTiers(tiers: unknown): { ok: boolean; msg: string; list: Row[] } {
  if (!Array.isArray(tiers)) return { ok: false, msg: '阶梯奖励须为数组', list: [] };
  if (tiers.length < 1) return { ok: false, msg: '至少配置 1 级阶梯奖励', list: [] };
  if (tiers.length > 10) return { ok: false, msg: '单期最多配置 10 级阶梯奖励', list: [] };
  for (const t of tiers as unknown[]) {
    if (!t || typeof t !== 'object') return { ok: false, msg: '阶梯奖励格式非法', list: [] };
    const row = t as Row;
    for (const k of ['threshold_amount_fen', 'reward_amount_fen']) {
      const v = row[k];
      if (v === undefined || v === null) continue;
      if (typeof v !== 'number' || !Number.isSafeInteger(v) || v < 0 || v > 100_000_000)
        return { ok: false, msg: k + ' 须为不超过 100000000 的非负整数（单位：分）', list: [] };
    }
    const c = row.threshold_order_count;
    if (c !== undefined && c !== null && (typeof c !== 'number' || !Number.isSafeInteger(c) || c < 0 || c > 100_000))
      return { ok: false, msg: 'threshold_order_count 须为不超过 100000 的非负整数', list: [] };
  }
  return { ok: true, msg: '', list: tiers as Row[] };
}

export function saveTiers(db: DatabaseClient, leaderboardId: number, tiers: Row[]) {
  db.run('DELETE FROM resell_leaderboard_tiers WHERE leaderboard_id = ?', [leaderboardId]);
  tiers.forEach((t, i) => {
    db.run(
      'INSERT INTO resell_leaderboard_tiers (leaderboard_id, tier_no, threshold_amount_fen, threshold_order_count, reward_desc, reward_amount_fen) VALUES (?, ?, ?, ?, ?, ?)',
      [
        leaderboardId,
        Number(t.tier_no ?? i + 1),
        Number(t.threshold_amount_fen ?? 0),
        Number(t.threshold_order_count ?? 0),
        String(t.reward_desc ?? ''),
        Number(t.reward_amount_fen ?? 0),
      ],
    );
  });
}

export function activeLeaderboardConflict(db: DatabaseClient, supplyCaptainId: number, excludeId = 0): boolean {
  const row = db.get<Row>("SELECT id FROM resell_leaderboards WHERE supply_captain_id = ? AND status = 'active' AND id != ?", [
    supplyCaptainId,
    excludeId,
  ]);
  return !!row;
}

function parseTimeMs(v: unknown): number | null {
  const s = v === undefined || v === null ? '' : String(v).trim();
  if (!s) return null;
  const iso = s.includes('T') ? s : s.replace(' ', 'T');
  const ms = Date.parse(iso);
  return Number.isFinite(ms) ? ms : null;
}

function pickTime(b: Record<string, unknown>, keys: string[], fallback: unknown): { provided: boolean; raw: unknown } {
  for (const k of keys) {
    if (b[k] !== undefined && b[k] !== null) return { provided: true, raw: b[k] };
  }
  return { provided: false, raw: fallback };
}

/** 创建/更新龙虎榜时间窗：提供了时间则必须合法且 end > start；均未提供时兼容旧调用 */
export function resolveLeaderboardWindow(
  b: Record<string, unknown>,
  current?: { start_time?: unknown; end_time?: unknown },
): { ok: boolean; msg: string; start: string; end: string } {
  const startPick = pickTime(b, ['start_at', 'start_time'], current?.start_time ?? '');
  const endPick = pickTime(b, ['end_at', 'end_time'], current?.end_time ?? '');
  const start = startPick.raw === undefined || startPick.raw === null ? '' : String(startPick.raw).trim();
  const end = endPick.raw === undefined || endPick.raw === null ? '' : String(endPick.raw).trim();
  const touched = startPick.provided || endPick.provided;
  if (!touched && !current) return { ok: true, msg: '', start, end };
  if (!touched && current) return { ok: true, msg: '', start, end };
  const startMs = parseTimeMs(start);
  const endMs = parseTimeMs(end);
  if (startMs === null || endMs === null) return { ok: false, msg: '龙虎榜开始/结束时间须为合法时间', start, end };
  if (!(endMs > startMs)) return { ok: false, msg: '龙虎榜结束时间必须晚于开始时间', start, end };
  return { ok: true, msg: '', start, end };
}
