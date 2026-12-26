import type { DatabaseClient } from './database.js';
import { migrateLaunchHardening, migratePlatformSchema } from './platform-migrate.js';
import { hashPlatformPassword, platformDemoPassword } from '../services/platform-password.js';

export const PLATFORM_SETTING_DEFAULTS: Array<{
  key: string;
  value: string;
  value_type: string;
  description: string;
}> = [
  {
    key: 'goods_source_model',
    value: 'single_table_dual_track',
    value_type: 'string',
    description: '总部货盘归属：单表双轨 + source_type（platform_supply / captain_self / supplier），不与外部供货商结算流混用',
  },
  {
    key: 'leaderboard_payout_type',
    value: 'offline_wechat',
    value_type: 'string',
    description: '帮卖龙虎榜兑奖方式：v1 展示供货团长领奖微信号线下兑奖（预留 platform_balance）',
  },
  { key: 'leaderboard_max_tiers', value: '10', value_type: 'int', description: '龙虎榜单期最多阶梯级数' },
  {
    key: 'commission_base_mode',
    value: 'paid',
    value_type: 'string',
    description: '非满减营销（优惠券/会员折扣）折后佣金基数：paid=按实付商品金额（默认），original=按折前金额',
  },
  {
    key: 'auto_confirm_receipt_days',
    value: '7',
    value_type: 'int',
    description: '自动确认收货天数：默认发货后 7 天',
  },
  {
    key: 'presale_unfreeze_days',
    value: '3',
    value_type: 'int',
    description: '预售团确认收货后 T+N 解冻天数',
  },
  {
    key: 'platform_commission_rate_bp',
    value: '0',
    value_type: 'int',
    description: '平台抽佣比例（万分比），默认 0%',
  },
  {
    key: 'channel_fee_rate_bp',
    value: '60',
    value_type: 'int',
    description: '支付通道费率（万分比），默认 0.6%',
  },
  {
    key: 'balance_pay_subsidy_rate_bp',
    value: '60',
    value_type: 'int',
    description: '余额支付正常供货结算单平台补贴比例（万分比），默认 0.6%',
  },
  {
    key: 'empower_disabled_entry_mode',
    value: 'keep_and_prompt',
    value_type: 'string',
    description: '团长赋能开关关闭后小程序入口：保留入口并提示',
  },
  {
    key: 'empower_disabled_message',
    value: '暂无权限，请联系平台开通',
    value_type: 'string',
    description: '团长赋能开关关闭后的提示文案',
  },
  {
    key: 'presale_deposit_rate_bp',
    value: '0',
    value_type: 'int',
    description: '预售履约保证金默认比例（万分比），首月为 0',
  },
];

export const PLATFORM_ROLE_DEFAULTS = [
  { code: 'super_admin', name: '超级管理员', permissions: ['*'] },
  {
    code: 'ops',
    name: '平台运营',
    permissions: [
      'dashboard:read',
      'activities:read',
      'activities:write',
      'goods:read',
      'goods:write',
      'captains:read',
      'captains:write',
      'members:read',
      'members:write',
      'resell:read',
      'resell:write',
      'suppliers:read',
      'compliance:read',
      'settings:read',
    ],
  },
  {
    code: 'auditor',
    name: '商品审核员',
    permissions: ['dashboard:read', 'goods:read', 'goods:audit', 'activities:read', 'compliance:read', 'compliance:write'],
  },
  {
    code: 'finance',
    name: '财务结算员',
    permissions: ['dashboard:read', 'finance:read', 'finance:write', 'finance:review', 'finance:payout', 'suppliers:read', 'suppliers:write', 'resell:read'],
  },
  {
    code: 'cashier',
    name: '出纳',
    permissions: ['finance:read', 'finance:payout'],
  },
  {
    code: 'cs',
    name: '客服/履约专员',
    permissions: ['dashboard:read', 'fulfillment:read', 'fulfillment:write', 'activities:read', 'members:read', 'compliance:read'],
  },
];

function ensureUser(
  db: DatabaseClient,
  id: number,
  openid: string,
  role: string,
  nickname: string,
  phone: string,
  shopName = '',
): number {
  const byOpenid = db.get<{ id: number }>('SELECT id FROM users WHERE openid = ?', [openid]);
  if (byOpenid) return Number(byOpenid.id);
  const byId = db.get<{ id: number }>('SELECT id FROM users WHERE id = ?', [id]);
  if (byId) {
    const res = db.run(
      'INSERT INTO users (openid, role, nickname, phone, real_name, shop_name) VALUES (?, ?, ?, ?, ?, ?)',
      [openid, role, nickname, phone, nickname, shopName],
    );
    return res.lastInsertRowid;
  }
  db.run(
    'INSERT INTO users (id, openid, role, nickname, phone, real_name, shop_name) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [id, openid, role, nickname, phone, nickname, shopName],
  );
  return id;
}

function daysAgo(n: number, hour = 10): string {
  const d = new Date(Date.now() - n * 86400000);
  d.setUTCHours(hour, 0, 0, 0);
  return d.toISOString().slice(0, 19).replace('T', ' ');
}
function daysLater(n: number): string {
  return daysAgo(-n);
}

/** 平台端 v1 幂等迁移 + 演示种子数据 */
export function seedPlatformData(db: DatabaseClient): void {
  migratePlatformSchema(db);
  migrateLaunchHardening(db);
  db.transaction(() => {
    for (const s of PLATFORM_SETTING_DEFAULTS) {
      db.run(
        'INSERT OR IGNORE INTO platform_settings (key, value, value_type, description) VALUES (?, ?, ?, ?)',
        [s.key, s.value, s.value_type, s.description],
      );
    }
    for (const r of PLATFORM_ROLE_DEFAULTS) {
      db.run('INSERT OR IGNORE INTO platform_roles (code, name, permissions_json) VALUES (?, ?, ?)', [
        r.code,
        r.name,
        JSON.stringify(r.permissions),
      ]);
    }

    // 平台端账密登录：为 5 个种子管理员幂等补全演示密码哈希（仅补空 password_hash，不覆盖已修改的密码）
    // 放在 platform_demo_seeded 标记判断之前，确保既有库（如 10.0.0.12）升级后也能直接用演示密码登录
    ensurePlatformDemoPasswords(db);
    ensureCashierAccount(db);

    const marker = db.get<{ value: string }>("SELECT value FROM platform_settings WHERE key = 'platform_demo_seeded'");
    if (marker) return;
    // 演示数据默认写入；PLATFORM_DEMO_SEED=false 时仅执行迁移与角色/参数初始化（供既有回归测试保持原始基线）
    if (process.env.PLATFORM_DEMO_SEED === 'false') return;

    // ---------- 平台管理员 ----------
    const admins = [
      { id: 9001, username: 'platform_admin', role: 'super_admin', name: '平台超管', phone: '13700009001' },
      { id: 9002, username: 'platform_ops', role: 'ops', name: '平台运营小团', phone: '13700009002' },
      { id: 9003, username: 'platform_auditor', role: 'auditor', name: '商品审核员', phone: '13700009003' },
      { id: 9004, username: 'platform_finance', role: 'finance', name: '财务结算员', phone: '13700009004' },
      { id: 9005, username: 'platform_cs', role: 'cs', name: '履约客服', phone: '13700009005' },
    ];
    for (const a of admins) {
      const uid = ensureUser(db, a.id, `platform_admin_${a.username}`, 'admin', a.name, a.phone);
      const role = db.get<{ id: number }>('SELECT id FROM platform_roles WHERE code = ?', [a.role]);
      db.run('INSERT OR IGNORE INTO platform_admin_users (user_id, username, role_id) VALUES (?, ?, ?)', [
        uid,
        a.username,
        role?.id ?? 1,
      ]);
    }

    // ---------- 团长 ----------
    const supply = [
      { id: 9101, name: '鲜果优选供货团', phone: '13700009101', rep: 'gold', audit: 'approved' },
      { id: 9102, name: '源头好物供货团', phone: '13700009102', rep: 'silver', audit: 'approved' },
      { id: 9103, name: '母婴严选供货团', phone: '13700009103', rep: 'platinum', audit: 'pending' },
    ];
    const supplyIds: number[] = [];
    for (const s of supply) {
      const uid = ensureUser(db, s.id, `supply_captain_${s.id}`, 'captain', s.name, s.phone, s.name);
      supplyIds.push(uid);
      db.run(
        `INSERT OR IGNORE INTO captain_profiles
          (user_id, is_supply_captain, is_resell_captain, audit_status, reputation_level, enable_cost_price_visible, enable_shop_resell, wechat_id, ship_72h_rate, aftersale_rate, opened_at)
         VALUES (?, 1, 0, ?, ?, 1, 1, ?, ?, ?, ?)`,
        [uid, s.audit, s.rep, `wx_${s.id}`, 92.5, 2.3, daysAgo(60)],
      );
      db.run(
        'INSERT OR IGNORE INTO supply_captain_settings (supply_captain_id, require_audit, referral_enabled, referral_rate_bp) VALUES (?, ?, ?, ?)',
        [uid, s.id === 9102 ? 1 : 0, 1, 100],
      );
    }
    // 既有默认团长 1 也作为供货团长
    if (db.get('SELECT id FROM users WHERE id = 1')) {
      db.run(
        `INSERT OR IGNORE INTO captain_profiles (user_id, is_supply_captain, audit_status, reputation_level, wechat_id)
         VALUES (1, 1, 'approved', 'silver', 'wx_captain_001')`,
      );
    }

    const resellers = [
      { id: 9201, name: '帮卖团长·阿芳', phone: '13700009201', seg: 'core_top30', biz: 'active' },
      { id: 9202, name: '帮卖团长·大刘', phone: '13700009202', seg: 'middle_30_70', biz: 'closed_temp' },
      { id: 9203, name: '帮卖团长·小美', phone: '13700009203', seg: 'rising_star', biz: 'active' },
      { id: 9204, name: '帮卖团长·老周', phone: '13700009204', seg: 'tail_70_100', biz: 'risk_frozen' },
      { id: 9205, name: '帮卖团长·待审小陈', phone: '13700009205', seg: '', biz: 'pending_audit' },
    ];
    const resellIds: number[] = [];
    for (const r of resellers) {
      const uid = ensureUser(db, r.id, `resell_captain_${r.id}`, 'captain', r.name, r.phone, r.name);
      resellIds.push(uid);
      db.run(
        `INSERT OR IGNORE INTO captain_profiles (user_id, is_supply_captain, is_resell_captain, audit_status, business_status, ops_segment, wechat_id)
         VALUES (?, 0, 1, 'approved', ?, ?, ?)`,
        [uid, r.biz, r.seg, `wx_${r.id}`],
      );
    }

    // 关闭赋能的团长（用于演示第二层拦截）
    const disabledCaptain = ensureUser(db, 9210, 'resell_captain_disabled_9210', 'captain', '帮卖资格已关闭团长', '13700009210');
    db.run(
      `INSERT OR IGNORE INTO captain_profiles (user_id, is_resell_captain, enable_pc_admin, enable_self_goods, audit_status)
       VALUES (?, 0, 0, 0, 'approved')`,
      [disabledCaptain],
    );

    // ---------- 团员 ----------
    const memberIds: number[] = [];
    const memberNames = ['王小虎', '李梅', '张伟', '陈静', '刘洋', '赵敏', '孙浩', '周婷'];
    memberNames.forEach((n, i) => {
      const id = 9301 + i;
      memberIds.push(ensureUser(db, id, `platform_member_${id}`, 'member', n, `1370000${id}`));
    });
    for (const m of memberIds) {
      db.run('INSERT OR IGNORE INTO captain_follows (follower_id, captain_id, visit_count) VALUES (?, ?, ?)', [
        m,
        supplyIds[0],
        3,
      ]);
    }

    // ---------- 供货商 ----------
    const sup1 = ensureUser(db, 9401, 'supplier_seed_9401', 'supplier', '云南高原果园供货商', '13700009401', '云南高原果园');
    const sup2 = ensureUser(db, 9402, 'supplier_seed_9402', 'supplier', '江南粮油供货商', '13700009402', '江南粮油');
    db.run(
      "INSERT OR IGNORE INTO supplier_captain_bindings (supplier_id, captain_id, settlement_mode, auto_push_enabled) VALUES (?, ?, 'pay_before_ship', 1)",
      [sup1, supplyIds[0]],
    );
    db.run(
      "INSERT OR IGNORE INTO supplier_captain_bindings (supplier_id, captain_id, settlement_mode, auto_push_enabled) VALUES (?, ?, 'ship_before_pay', 0)",
      [sup2, supplyIds[1]],
    );

    // ---------- 团长管理员 ----------
    const adminRows = [
      { captain: supplyIds[0], user: memberIds[0], status: 'active', invite: 'member_select', p: [1, 1, 1, 1, 1, 1] },
      { captain: supplyIds[0], user: memberIds[1], status: 'active', invite: 'wechat_card', p: [1, 0, 1, 0, 0, 0] },
      { captain: supplyIds[1], user: memberIds[2], status: 'invited', invite: 'wechat_card', p: [0, 0, 1, 0, 1, 0] },
      { captain: supplyIds[1], user: memberIds[3], status: 'revoked', invite: 'member_select', p: [1, 1, 0, 0, 0, 1] },
      { captain: resellIds[0], user: memberIds[4], status: 'active', invite: 'member_select', p: [0, 1, 1, 1, 0, 1] },
    ];
    for (const a of adminRows) {
      db.run(
        `INSERT OR IGNORE INTO captain_admins
          (captain_id, admin_user_id, status, invite_type, invite_code, perm_home_manage, perm_biz_data, perm_order_manage, perm_activity_manage, perm_resell_data, perm_group_manage)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [a.captain, a.user, a.status, a.invite, `INV${a.captain}${a.user}`, ...a.p],
      );
      db.run(
        "INSERT INTO captain_admin_audit_logs (captain_id, actor_user_id, action, detail_json) VALUES (?, ?, 'invite', ?)",
        [a.captain, a.captain, JSON.stringify({ admin_user_id: a.user, invite_type: a.invite })],
      );
    }

    // ---------- 帮卖分组与关系 ----------
    const groupIds: number[] = [];
    for (const [sc, name] of [
      [supplyIds[0], '核心帮卖团'],
      [supplyIds[0], '新晋帮卖团'],
      [supplyIds[1], '华东分组'],
    ] as Array<[number, string]>) {
      db.run('INSERT OR IGNORE INTO resell_groups (supply_captain_id, name) VALUES (?, ?)', [sc, name]);
      groupIds.push(
        Number(db.get<{ id: number }>('SELECT id FROM resell_groups WHERE supply_captain_id = ? AND name = ?', [sc, name])?.id),
      );
    }
    const rels = [
      { s: supplyIds[0], r: resellIds[0], g: groupIds[0], st: 'approved', bp: 200, ref: 0, seg: 'core_top30' },
      { s: supplyIds[0], r: resellIds[1], g: groupIds[0], st: 'approved', bp: 100, ref: resellIds[0], seg: 'middle_30_70' },
      { s: supplyIds[0], r: resellIds[2], g: groupIds[1], st: 'approved', bp: 0, ref: resellIds[0], seg: 'rising_star' },
      { s: supplyIds[0], r: resellIds[3], g: groupIds[1], st: 'approved', bp: 0, ref: 0, seg: 'tail_70_100' },
      { s: supplyIds[0], r: resellIds[4], g: 0, st: 'pending', bp: 0, ref: 0, seg: '' },
      { s: supplyIds[1], r: resellIds[1], g: groupIds[2], st: 'approved', bp: 150, ref: 0, seg: 'middle_30_70' },
      { s: supplyIds[1], r: resellIds[2], g: groupIds[2], st: 'rejected', bp: 0, ref: 0, seg: '' },
      { s: supplyIds[1], r: resellIds[3], g: 0, st: 'blocked', bp: 0, ref: 0, seg: '' },
    ];
    for (const r of rels) {
      db.run(
        `INSERT OR IGNORE INTO resell_relations
          (supply_captain_id, resell_captain_id, group_id, referrer_captain_id, audit_status, exclusive_commission_rate_bp, ops_segment, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [r.s, r.r, r.g, r.ref, r.st, r.bp, r.seg, daysAgo(30)],
      );
    }

    // ---------- 商品（三轨） ----------
    const goodsSeed = [
      { id: 8101, cap: 0, src: 'platform_supply', sup: 0, title: '总部货盘·智利车厘子 JJ 级 5斤', price: 19900, cost: 12000, min: 16900, audit: 'approved', status: 1, stock: 500 },
      { id: 8102, cap: 0, src: 'platform_supply', sup: 0, title: '总部货盘·五常大米 10kg', price: 8900, cost: 5600, min: 7900, audit: 'approved', status: 1, stock: 300 },
      { id: 8103, cap: 0, src: 'platform_supply', sup: 0, title: '总部货盘·云南高原蓝莓 125g*6', price: 6900, cost: 3800, min: 5900, audit: 'approved', status: 2, stock: 8 },
      { id: 8111, cap: supplyIds[0], src: 'captain_self', sup: 0, title: '团长自建·丹东草莓礼盒', price: 5990, cost: 3200, min: 4990, audit: 'approved', status: 1, stock: 120 },
      { id: 8112, cap: supplyIds[0], src: 'captain_self', sup: 0, title: '团长自建·赣南脐橙 9斤', price: 4990, cost: 2600, min: 3990, audit: 'pending', status: 1, stock: 200 },
      { id: 8113, cap: supplyIds[1], src: 'captain_self', sup: 0, title: '团长自建·手作牛肉酱 2瓶', price: 3990, cost: 1800, min: 0, audit: 'rejected', status: 2, stock: 60 },
      { id: 8114, cap: supplyIds[1], src: 'captain_self', sup: 0, title: '团长自建·婴儿手口湿巾 10包', price: 2990, cost: 1200, min: 0, audit: 'pending', status: 1, stock: 400 },
      { id: 8121, cap: sup1, src: 'supplier', sup: sup1, title: '供货商·高原红富士苹果 10斤', price: 4590, cost: 2800, min: 3990, audit: 'approved', status: 1, stock: 260 },
      { id: 8122, cap: sup2, src: 'supplier', sup: sup2, title: '供货商·压榨花生油 5L', price: 12900, cost: 9000, min: 11900, audit: 'pending', status: 1, stock: 90 },
    ];
    for (const g of goodsSeed) {
      if (db.get('SELECT id FROM goods WHERE id = ?', [g.id])) continue;
      db.run(
        `INSERT INTO goods (id, captain_id, title, price_fen, original_price_fen, stock, status, source_type, supplier_id, audit_status, cost_price_fen, min_price_fen, low_stock_threshold, purchase_rule_type, purchase_rule_qty, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 10, ?, ?, ?)`,
        [
          g.id,
          g.cap || 1,
          g.title,
          g.price,
          Math.round(g.price * 1.2),
          g.stock,
          g.status,
          g.src,
          g.sup,
          g.audit,
          g.cost,
          g.min,
          g.id === 8102 ? 'max_qty' : g.id === 8111 ? 'min_qty' : 'unlimited',
          g.id === 8102 ? 3 : g.id === 8111 ? 2 : 0,
          daysAgo(20),
        ],
      );
    }
    db.run("UPDATE goods SET source_type = 'captain_self' WHERE id IN (1, 2)");
    db.run('UPDATE goods SET cost_price_fen = 7000, min_price_fen = 9900 WHERE id = 1 AND cost_price_fen = 0');
    db.run('UPDATE goods SET cost_price_fen = 3000 WHERE id = 2 AND cost_price_fen = 0');

    db.run(
      'INSERT INTO goods_tier_prices (activity_id, goods_id, min_total_qty, tier_price_fen) VALUES (8201, 8111, 50, 5490), (8201, 8111, 100, 4990)',
    );

    // ---------- 团购 ----------
    type Act = {
      id: number;
      cap: number;
      title: string;
      type: string;
      mode: string;
      supply: number;
      parent: number;
      source: number;
      status: number;
      days: number;
    };
    const acts: Act[] = [
      { id: 8201, cap: supplyIds[0], title: '鲜果优选·草莓季供货大团', type: 'normal', mode: 'none', supply: supplyIds[0], parent: 0, source: 1, status: 1, days: 3 },
      { id: 8202, cap: supplyIds[0], title: '鲜果优选·智利车厘子预售团', type: 'presale', mode: 'none', supply: supplyIds[0], parent: 0, source: 1, status: 1, days: 20 },
      { id: 8203, cap: resellIds[0], title: '阿芳复制帮卖·草莓季', type: 'normal', mode: 'copy', supply: supplyIds[0], parent: 8201, source: 0, status: 1, days: 3 },
      { id: 8204, cap: resellIds[1], title: '大刘分享帮卖·草莓季', type: 'normal', mode: 'share', supply: supplyIds[0], parent: 8201, source: 0, status: 1, days: 3 },
      { id: 8205, cap: supplyIds[0], title: '鲜果优选·新品测评团（隐藏）', type: 'evaluation', mode: 'none', supply: supplyIds[0], parent: 0, source: 1, status: 1, days: 2 },
      { id: 8206, cap: supplyIds[1], title: '源头好物·落地配自提团', type: 'pickup', mode: 'none', supply: supplyIds[1], parent: 0, source: 1, status: 1, days: 2 },
      { id: 8207, cap: resellIds[2], title: '小美复制帮卖·自由定价专场', type: 'normal', mode: 'copy', supply: supplyIds[0], parent: 8201, source: 0, status: 1, days: 3 },
      { id: 8208, cap: supplyIds[1], title: '源头好物·上月已截团团购', type: 'normal', mode: 'none', supply: supplyIds[1], parent: 0, source: 0, status: 2, days: 3 },
      { id: 8209, cap: supplyIds[2], title: '母婴严选·待审核团购', type: 'normal', mode: 'none', supply: supplyIds[2], parent: 0, source: 0, status: 1, days: 3 },
    ];
    for (const a of acts) {
      if (db.get('SELECT id FROM activities WHERE id = ?', [a.id])) continue;
      db.run(
        `INSERT INTO activities (id, captain_id, title, description, status, start_time, end_time, activity_type, delivery_days, parent_activity_id, supply_captain_id, resell_mode, is_supply_source, audit_status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          a.id,
          a.cap,
          a.title,
          `${a.title} 演示团购`,
          a.status,
          daysAgo(10),
          a.status === 2 ? daysAgo(2) : daysLater(7),
          a.type,
          a.days,
          a.parent,
          a.supply,
          a.mode,
          a.source,
          a.id === 8209 ? 'pending' : 'approved',
          daysAgo(10),
        ],
      );
    }
    const agPairs: Array<[number, number, number]> = [
      [8201, 8111, 5990],
      [8201, 8101, 19900],
      [8202, 8101, 18900],
      [8203, 8111, 5990],
      [8204, 8111, 5990],
      [8205, 8103, 6900],
      [8206, 8121, 4590],
      [8207, 8111, 6990],
      [8208, 8122, 12900],
    ];
    for (const [aid, gid, price] of agPairs) {
      if (!db.get('SELECT id FROM activity_goods WHERE activity_id = ? AND goods_id = ?', [aid, gid])) {
        db.run('INSERT INTO activity_goods (activity_id, goods_id, price_fen, stock) VALUES (?, ?, ?, 200)', [aid, gid, price]);
      }
    }
    const cfgs: Array<[number, string, string, number, number, number, string]> = [
      [8201, 'copy', 'fixed', 1000, 0, 4990, 'realtime'],
      [8202, 'share', 'fixed', 800, 0, 0, 'manual'],
      [8206, 'copy', 'free_pricing', 0, 2800, 3990, 'realtime'],
    ];
    for (const [aid, mode, ctype, bp, cost, min, payout] of cfgs) {
      db.run(
        `INSERT OR IGNORE INTO activity_resell_configs
          (activity_id, resell_mode, commission_type, commission_rate_bp, supply_cost_fen, min_price_fen, payout_mode, show_leaderboard, full_reduction_tiers_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [aid, mode, ctype, bp, cost, min, payout, mode === 'copy' ? 1 : 0, aid === 8201 ? JSON.stringify([{ threshold_fen: 10000, reduce_fen: 1000 }]) : '[]'],
      );
    }
    db.run('INSERT OR IGNORE INTO resell_activity_goods (activity_id, goods_id, resell_price_fen, supply_cost_fen) VALUES (8207, 8111, 6990, 4990)');

    // ---------- 订单 ----------
    type Ord = {
      sn: string;
      act: number;
      cap: number;
      buyer: number;
      supply: number;
      resell: number;
      ref: number;
      mode: string;
      total: number;
      coupon: number;
      full: number;
      memberBp: number;
      refund: number;
      status: number;
      cost: number;
      daysAgo: number;
      shipped: boolean;
      confirmed: boolean;
      goods: number;
      title: string;
      qty: number;
    };
    const orders: Ord[] = [
      { sn: 'PV1SELF0001', act: 8201, cap: supplyIds[0], buyer: memberIds[0], supply: supplyIds[0], resell: 0, ref: 0, mode: 'none', total: 11980, coupon: 0, full: 1000, memberBp: 10000, refund: 0, status: 40, cost: 6400, daysAgo: 0, shipped: true, confirmed: true, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 2 },
      { sn: 'PV1COPY0001', act: 8203, cap: resellIds[0], buyer: memberIds[1], supply: supplyIds[0], resell: resellIds[0], ref: 0, mode: 'copy', total: 11980, coupon: 0, full: 1000, memberBp: 10000, refund: 0, status: 30, cost: 6400, daysAgo: 0, shipped: true, confirmed: false, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 2 },
      { sn: 'PV1COPY0002', act: 8203, cap: resellIds[0], buyer: memberIds[2], supply: supplyIds[0], resell: resellIds[0], ref: 0, mode: 'copy', total: 5990, coupon: 500, full: 0, memberBp: 9500, refund: 0, status: 20, cost: 3200, daysAgo: 1, shipped: false, confirmed: false, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 1 },
      { sn: 'PV1SHARE001', act: 8204, cap: supplyIds[0], buyer: memberIds[3], supply: supplyIds[0], resell: resellIds[1], ref: resellIds[0], mode: 'share', total: 17970, coupon: 0, full: 0, memberBp: 10000, refund: 0, status: 40, cost: 9600, daysAgo: 2, shipped: true, confirmed: true, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 3 },
      { sn: 'PV1COPY0003', act: 8203, cap: resellIds[0], buyer: memberIds[4], supply: supplyIds[0], resell: resellIds[0], ref: 0, mode: 'copy', total: 5990, coupon: 0, full: 0, memberBp: 10000, refund: 5990, status: 60, cost: 3200, daysAgo: 3, shipped: false, confirmed: false, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 1 },
      { sn: 'PV1FREE0001', act: 8207, cap: resellIds[2], buyer: memberIds[5], supply: supplyIds[0], resell: resellIds[2], ref: resellIds[0], mode: 'copy', total: 13980, coupon: 0, full: 0, memberBp: 10000, refund: 0, status: 30, cost: 9980, daysAgo: 4, shipped: true, confirmed: false, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 2 },
      { sn: 'PV1PRES0001', act: 8202, cap: supplyIds[0], buyer: memberIds[6], supply: supplyIds[0], resell: 0, ref: 0, mode: 'none', total: 18900, coupon: 0, full: 0, memberBp: 10000, refund: 0, status: 30, cost: 12000, daysAgo: 5, shipped: true, confirmed: true, goods: 8101, title: '总部货盘·智利车厘子 JJ 级 5斤', qty: 1 },
      { sn: 'PV1PICK0001', act: 8206, cap: supplyIds[1], buyer: memberIds[7], supply: supplyIds[1], resell: 0, ref: 0, mode: 'none', total: 9180, coupon: 0, full: 0, memberBp: 10000, refund: 1000, status: 40, cost: 5600, daysAgo: 6, shipped: true, confirmed: false, goods: 8121, title: '供货商·高原红富士苹果 10斤', qty: 2 },
      { sn: 'PV1SELF0002', act: 8201, cap: supplyIds[0], buyer: memberIds[2], supply: supplyIds[0], resell: 0, ref: 0, mode: 'none', total: 19900, coupon: 1000, full: 0, memberBp: 10000, refund: 0, status: 20, cost: 12000, daysAgo: 8, shipped: false, confirmed: false, goods: 8101, title: '总部货盘·智利车厘子 JJ 级 5斤', qty: 1 },
      { sn: 'PV1COPY0004', act: 8203, cap: resellIds[0], buyer: memberIds[3], supply: supplyIds[0], resell: resellIds[0], ref: 0, mode: 'copy', total: 23960, coupon: 0, full: 2000, memberBp: 10000, refund: 0, status: 40, cost: 12800, daysAgo: 9, shipped: true, confirmed: true, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 4 },
      { sn: 'PV1SHARE002', act: 8204, cap: supplyIds[0], buyer: memberIds[5], supply: supplyIds[0], resell: resellIds[1], ref: resellIds[0], mode: 'share', total: 5990, coupon: 0, full: 0, memberBp: 10000, refund: 2000, status: 40, cost: 3200, daysAgo: 12, shipped: true, confirmed: true, goods: 8111, title: '团长自建·丹东草莓礼盒', qty: 1 },
      { sn: 'PV1OLD00001', act: 8208, cap: supplyIds[1], buyer: memberIds[1], supply: supplyIds[1], resell: 0, ref: 0, mode: 'none', total: 12900, coupon: 0, full: 0, memberBp: 10000, refund: 0, status: 40, cost: 9000, daysAgo: 20, shipped: true, confirmed: true, goods: 8122, title: '供货商·压榨花生油 5L', qty: 1 },
    ];
    const orderIdBySn: Record<string, number> = {};
    for (const o of orders) {
      if (db.get('SELECT id FROM orders WHERE order_sn = ?', [o.sn])) continue;
      const paid = Math.round(((o.total - o.coupon - o.full) * o.memberBp) / 10000);
      const created = daysAgo(o.daysAgo, 9);
      const fee = Math.round((paid * 60) / 10000);
      const res = db.run(
        `INSERT INTO orders (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, buyer_phone, receiver_name, receiver_phone, receiver_address,
           total_amount_fen, paid_amount_fen, refund_amount_fen, status, shipped_at, created_at, paid_at,
           supply_captain_id, resell_captain_id, referrer_captain_id, resell_mode, coupon_amount_fen, full_reduction_fen, member_discount_bp,
           cost_amount_fen, pay_channel, channel_fee_fen, confirm_receipt_at)
         VALUES (?, ?, ?, ?, (SELECT nickname FROM users WHERE id = ?), (SELECT phone FROM users WHERE id = ?), '演示收货人', '13700000000', '上海市浦东新区演示路 1 号',
           ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'wechat', ?, ?)`,
        [
          o.sn,
          o.act,
          o.cap,
          o.buyer,
          o.buyer,
          o.buyer,
          o.total,
          paid,
          o.refund,
          o.status,
          o.shipped ? daysAgo(Math.max(0, o.daysAgo - 1), 12) : '',
          created,
          created,
          o.supply,
          o.resell,
          o.ref,
          o.mode,
          o.coupon,
          o.full,
          o.memberBp,
          o.cost,
          fee,
          o.confirmed ? daysAgo(Math.max(0, o.daysAgo - 2), 15) : '',
        ],
      );
      orderIdBySn[o.sn] = res.lastInsertRowid;
      db.run(
        'INSERT INTO order_items (order_id, goods_id, goods_title, price_fen, quantity, subtotal_fen) VALUES (?, ?, ?, ?, ?, ?)',
        [res.lastInsertRowid, o.goods, o.title, Math.round(o.total / o.qty), o.qty, o.total],
      );
    }

    // ---------- 佣金流水 ----------
    const commissions: Array<[string, number, number, string, number, number, number, string, string]> = [
      // sn, beneficiary, supply, kind, gross, share, amount, payout, status
      ['PV1COPY0001', resellIds[0], supplyIds[0], 'base_fixed', 1198, 100, 1098, 'realtime', 'settled'],
      ['PV1COPY0001', resellIds[0], supplyIds[0], 'exclusive_bonus', 240, 0, 240, 'realtime', 'settled'],
      ['PV1COPY0002', resellIds[0], supplyIds[0], 'base_fixed', 599, 0, 599, 'realtime', 'frozen'],
      ['PV1SHARE001', resellIds[1], supplyIds[0], 'base_fixed', 1797, 0, 1797, 'realtime', 'settled'],
      ['PV1SHARE001', resellIds[1], supplyIds[0], 'exclusive_bonus', 180, 0, 180, 'realtime', 'settled'],
      ['PV1SHARE001', resellIds[0], supplyIds[0], 'referral_bonus', 180, 0, 180, 'realtime', 'settled'],
      ['PV1COPY0003', resellIds[0], supplyIds[0], 'base_fixed', 599, 0, 599, 'realtime', 'reversed'],
      ['PV1FREE0001', resellIds[2], supplyIds[0], 'free_pricing_diff', 4000, 0, 4000, 'manual', 'pending_manual'],
      ['PV1FREE0001', resellIds[0], supplyIds[0], 'referral_bonus', 140, 0, 140, 'realtime', 'frozen'],
      ['PV1COPY0004', resellIds[0], supplyIds[0], 'base_fixed', 2396, 200, 2196, 'realtime', 'settled'],
      ['PV1SHARE002', resellIds[1], supplyIds[0], 'base_fixed', 599, 0, 599, 'realtime', 'settled'],
    ];
    for (const [sn, benef, sup, kind, gross, share, amount, payout, status] of commissions) {
      const oid = orderIdBySn[sn];
      if (!oid) continue;
      const act = orders.find((o) => o.sn === sn)?.act ?? 0;
      db.run(
        `INSERT INTO resell_commission_records
          (order_id, activity_id, supply_captain_id, beneficiary_user_id, commission_kind, gross_amount_fen, full_reduction_share_fen, amount_fen, reversed_amount_fen, payout_mode, status, settled_at, reversed_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          oid,
          act,
          sup,
          benef,
          kind,
          gross,
          share,
          amount,
          status === 'reversed' ? amount : 0,
          payout,
          status,
          status === 'settled' ? daysAgo(1) : '',
          status === 'reversed' ? daysAgo(2) : '',
          daysAgo(3),
        ],
      );
    }

    // ---------- 钱包流水（含 fee_refund） ----------
    const ledgerRows: Array<[number, string, string, number, string]> = [
      [supplyIds[0], 'order_income', 'PV1SELF0001', 10980, '自卖订单收入'],
      [supplyIds[0], 'tech_service_fee', 'PV1SELF0001', -66, '通道手续费 0.6%'],
      [supplyIds[0], 'resell_income', 'PV1COPY0001', 9882, '帮卖订单供货收入'],
      [resellIds[0], 'commission_income', 'PV1COPY0001', 1338, '帮卖佣金（含专属佣金，已扣团满减共担）'],
      [resellIds[1], 'commission_income', 'PV1SHARE001', 1977, '分享帮卖佣金'],
      [resellIds[0], 'referral_bonus', 'PV1SHARE001', 180, '推荐团长奖励'],
      [resellIds[0], 'commission_clawback', 'PV1COPY0003', -599, '退款佣金回退'],
      [supplyIds[0], 'refund_deduct', 'PV1COPY0003', -5990, '团员退款'],
      [supplyIds[0], 'fee_refund', 'PV1COPY0003', 36, '退款手续费实时返还'],
      [supplyIds[1], 'order_income', 'PV1PICK0001', 9180, '自提团订单收入'],
      [supplyIds[1], 'refund_deduct', 'PV1PICK0001', -1000, '部分退款'],
    ];
    for (const [uid, biz, bizId, amt, remark] of ledgerRows) {
      if (db.get('SELECT id FROM wallet_ledgers WHERE user_id = ? AND biz_type = ? AND biz_id = ?', [uid, biz, bizId])) continue;
      const bal = Number(
        db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = ?', [uid])?.b ?? 0,
      );
      db.run(
        'INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [uid, biz, bizId, amt, bal + amt, remark, daysAgo(2)],
      );
    }
    // 帮卖团长余额：9204 余额为 0 用于余额不足拦截演示；其余给足余额
    for (const rid of resellIds) {
      const bal = Number(
        db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = ?', [rid])?.b ?? 0,
      );
      if (bal <= 0 && rid !== resellIds[3]) {
        db.run(
          "INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark) VALUES (?, 'commission_income', 'SEED_BALANCE', 50000, 50000, '演示可用余额')",
          [rid],
        );
      }
    }

    // ---------- 售后 ----------
    if (orderIdBySn['PV1COPY0003'] && !db.get("SELECT id FROM after_sales WHERE after_sale_sn = 'PV1AS0001'")) {
      db.run(
        `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, refund_mode, supply_audit_status, resell_audit_status, commission_clawback_status, stock_restored)
         VALUES ('PV1AS0001', ?, ?, 2, '不想要了', 5990, 4, 'cancel_and_refund', 'approved', 'approved', 'deducted', 1)`,
        [orderIdBySn['PV1COPY0003'], memberIds[4]],
      );
    }
    if (orderIdBySn['PV1PICK0001'] && !db.get("SELECT id FROM after_sales WHERE after_sale_sn = 'PV1AS0002'")) {
      db.run(
        `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, refund_mode, supply_audit_status, resell_audit_status)
         VALUES ('PV1AS0002', ?, ?, 1, '部分商品瑕疵', 1000, 4, 'refund_only', 'approved', 'na')`,
        [orderIdBySn['PV1PICK0001'], memberIds[7]],
      );
    }
    if (orderIdBySn['PV1SHARE002'] && !db.get("SELECT id FROM after_sales WHERE after_sale_sn = 'PV1AS0003'")) {
      db.run(
        `INSERT INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status, refund_mode)
         VALUES ('PV1AS0003', ?, ?, 1, '少件', 2000, 1, 'refund_only')`,
        [orderIdBySn['PV1SHARE002'], memberIds[5]],
      );
    }

    // ---------- 核销（分次核销 / 反向核销） ----------
    const verifs: Array<[string, string, number, number, number, number, number, number]> = [
      // code, sn, captain, required, verified, status, reverse, point
      ['PV1VC0001', 'PV1PICK0001', supplyIds[1], 3, 1, 0, 0, 1],
      ['PV1VC0002', 'PV1SELF0001', supplyIds[0], 2, 2, 1, 0, 1],
      ['PV1VC0003', 'PV1SHARE001', supplyIds[0], 1, 1, 1, 0, 1],
      ['PV1VC0004', 'PV1COPY0003', supplyIds[0], 1, 1, 2, 1, 1],
      ['PV1VC0005', 'PV1OLD00001', supplyIds[1], 1, 0, 0, 0, 1],
      ['PV1VC0006', 'PV1SHARE002', supplyIds[0], 2, 2, 1, 0, 1],
    ];
    for (const [code, sn, cap, req, ver, st, rev, pt] of verifs) {
      const oid = orderIdBySn[sn];
      if (!oid || db.get('SELECT id FROM order_verifications WHERE verify_code = ?', [code])) continue;
      db.run(
        `INSERT INTO order_verifications (verify_code, order_id, order_sn, captain_id, pickup_point_id, pickup_point_name, buyer_nickname, status, operator_name, verified_at, required_times, verified_times, reverse_status, reversed_at, goods_title, code_type, created_at)
         VALUES (?, ?, ?, ?, ?, '演示自提点·阳光花园站', (SELECT buyer_nickname FROM orders WHERE id = ?), ?, ?, ?, ?, ?, ?, ?, (SELECT goods_title FROM order_items WHERE order_id = ? LIMIT 1), 'pickup_point', ?)`,
        [code, oid, sn, cap, pt, oid, st, ver > 0 ? '核销员小王' : '', ver > 0 ? daysAgo(1) : '', req, ver, rev, rev ? daysAgo(1) : '', oid, daysAgo(5)],
      );
    }

    // ---------- 供货商结算单 3 态 + 异常冻结 ----------
    const settlements: Array<[string, number, number, number, number, string, string, string, number, number]> = [
      ['PV1ST0001', sup1, supplyIds[0], 12, 186000, 'pending', 'pay_before_ship', '', 0, 0],
      ['PV1ST0002', sup1, supplyIds[0], 8, 96000, 'pending', 'pay_before_ship', '', 0, 0],
      ['PV1ST0003', sup2, supplyIds[1], 5, 64500, 'settled', 'ship_before_pay', 'wechat', 387, 0],
      ['PV1ST0004', sup1, supplyIds[1], 6, 72000, 'settled', 'pay_before_ship', 'balance', 0, 432],
      ['PV1ST0005', sup2, supplyIds[0], 3, 38700, 'frozen', 'ship_before_pay', '', 0, 0],
    ];
    for (const [sn, sid, cid, cnt, amt, st, mode, ch, fee, subsidy] of settlements) {
      db.run(
        `INSERT OR IGNORE INTO supplier_settlements
          (settlement_sn, supplier_id, captain_id, period_start, period_end, order_count, purchase_order_count, amount_fen, status, settle_status, settlement_mode, pay_channel, fee_fen, platform_subsidy_fen, freeze_reason, paid_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          sn,
          sid,
          cid,
          daysAgo(30).slice(0, 10),
          daysAgo(1).slice(0, 10),
          cnt,
          cnt,
          amt,
          st === 'settled' ? 2 : 1,
          st,
          mode,
          ch,
          fee,
          subsidy,
          st === 'frozen' ? '关联订单存在售后争议，异常冻结' : '',
          st === 'settled' ? daysAgo(2) : '',
          daysAgo(4),
        ],
      );
    }

    // ---------- 龙虎榜 ----------
    const lbs: Array<[number, string, string, number, number, string]> = [
      [supplyIds[0], '鲜果优选·12月帮卖龙虎榜', 'active', 10, 20, 'wx_reward_9101'],
      [supplyIds[0], '鲜果优选·11月帮卖龙虎榜', 'ended', 30, 11, 'wx_reward_9101'],
      [supplyIds[1], '源头好物·冬季冲榜赛', 'active', 5, 15, 'wx_reward_9102'],
      [supplyIds[2], '母婴严选·新春预热榜（未开始）', 'draft', -3, -20, 'wx_reward_9103'],
    ];
    const lbIds: number[] = [];
    for (const [sc, title, st, startAgo, endAgo, wx] of lbs) {
      db.run(
        `INSERT INTO resell_leaderboards (supply_captain_id, title, start_time, end_time, reward_wechat_id, payout_type, status, drawn_at, created_at)
         VALUES (?, ?, ?, ?, ?, 'offline_wechat', ?, ?, ?)`,
        [sc, title, daysAgo(startAgo), st === 'ended' ? daysAgo(endAgo) : daysLater(Math.abs(endAgo)), wx, st, st === 'ended' ? daysAgo(endAgo) : '', daysAgo(startAgo + 1)],
      );
      lbIds.push(Number(db.get<{ id: number }>('SELECT last_insert_rowid() AS id')?.id));
    }
    const tierDefs = [
      [1, 500000, '黑金礼盒 + 现金奖励', 50000],
      [2, 300000, '黄金礼盒', 30000],
      [3, 100000, '白银礼包', 10000],
      [4, 50000, '优选周边', 5000],
      [5, 10000, '帮卖加油券', 1000],
    ];
    lbIds.forEach((lb, idx) => {
      const tiers = idx === 1 ? tierDefs.slice(0, 3) : tierDefs;
      for (const [no, th, desc, amt] of tiers) {
        db.run(
          'INSERT OR IGNORE INTO resell_leaderboard_tiers (leaderboard_id, tier_no, threshold_amount_fen, reward_desc, reward_amount_fen) VALUES (?, ?, ?, ?, ?)',
          [lb, no, th, desc, amt],
        );
      }
    });

    // ---------- 口碑快照与评分 ----------
    for (const [i, sc] of supplyIds.entries()) {
      db.run(
        `INSERT OR IGNORE INTO captain_reputation_snapshots
          (supply_captain_id, snapshot_date, reputation_level, resell_total_fen, resell_captain_count, ship_72h_rate, aftersale_rate, comment_count, bad_comment_rate, order_protection_enabled)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
        [sc, daysAgo(1).slice(0, 10), supply[i].rep, 12000000 - i * 3000000, 120 - i * 30, 93 - i * 4, 2 + i, 36 - i * 5, 1.5 + i],
      );
    }
    db.run(
      "INSERT OR IGNORE INTO resell_captain_scores (activity_id, supply_captain_id, resell_captain_id, score, comment) VALUES (8203, ?, ?, 5, '供货稳定，发货快')",
      [supplyIds[0], resellIds[0]],
    );
    db.run(
      "INSERT OR IGNORE INTO resell_captain_scores (activity_id, supply_captain_id, resell_captain_id, score, comment) VALUES (8204, ?, ?, 4, '售后响应及时')",
      [supplyIds[0], resellIds[1]],
    );

    // ---------- 保证金 ----------
    db.run(
      'INSERT OR IGNORE INTO captain_deposit_accounts (captain_id, required_deposit_fen, paid_deposit_fen, frozen_deposit_fen) VALUES (?, 200000, 200000, 50000)',
      [supplyIds[0]],
    );

    // ---------- 合规风控 ----------
    const comp: Array<[string, string, string, string, number, number, string, string, string, string]> = [
      ['PV1CR0001', 'fulfillment_risk', 'late_shipment', 'activity', 8202, supplyIds[0], '预售团超承诺时间未发货', '预售承诺 20 天内发货，已有订单超时', 'high', 'pending'],
      ['PV1CR0002', 'fulfillment_risk', 'pickup_unconfirmed', 'activity', 8206, supplyIds[1], '自提团高核销低确认', '核销率 90%，确认收货率 35%', 'medium', 'processing'],
      ['PV1CR0003', 'prohibited_goods', 'extreme_words', 'goods', 8112, supplyIds[0], '商品标题含广告法极限词', '疑似「最」「第一」等极限词', 'medium', 'pending'],
      ['PV1CR0004', 'prohibited_goods', 'food_claim', 'goods', 8114, supplyIds[1], '预包装食品敏感宣称', '宣称「零添加」', 'low', 'pending'],
      ['PV1CR0005', 'ip_complaint', 'trademark', 'goods', 8113, supplyIds[1], '商标侵权投诉', '权利人投诉商品图使用其商标', 'high', 'resolved'],
      ['PV1CR0006', 'sensitive_export', 'history_orders', 'captain', supplyIds[0], supplyIds[0], '3 个月前历史订单导出审批', '团长申请导出 9 月订单', 'low', 'pending'],
      ['PV1CR0007', 'package_abnormal', 'no_pickup_24h', 'order', 0, supplyIds[0], '包裹 24h 未揽收', '物流单号 3 单超 24h 未揽收', 'low', 'dismissed'],
      ['PV1CR0008', 'fulfillment_risk', 'aftersale_ignored', 'captain', supplyIds[2], supplyIds[2], '售后超时未处理', '售后单超 48h 未处理', 'medium', 'pending'],
    ];
    for (const [sn, cat, rt, tt, tid, cid, title, detail, sev, st] of comp) {
      db.run(
        `INSERT OR IGNORE INTO compliance_records (record_sn, category, risk_type, target_type, target_id, captain_id, title, detail, severity, status, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [sn, cat, rt, tt, tid, cid, title, detail, sev, st, daysAgo(3)],
      );
    }

    db.run(
      "INSERT OR IGNORE INTO platform_settings (key, value, value_type, description) VALUES ('platform_demo_seeded', '1', 'bool', '平台端 v1 演示数据已写入（内部标记）')",
    );

    // 新建库：种子管理员插入后再补一次演示密码哈希
    ensurePlatformDemoPasswords(db);
  });
}

export const PLATFORM_SEED_ADMIN_USERNAMES = [
  'platform_admin',
  'platform_ops',
  'platform_auditor',
  'platform_finance',
  'platform_cs',
  'platform_cashier',
];

/**
 * 出纳种子账号 platform_cashier（角色 cashier，仅 finance:read + finance:payout）。
 * 幂等：既有库升级时也会补齐；PLATFORM_DEMO_SEED=false 的原始基线不写入。
 */
export function ensureCashierAccount(db: DatabaseClient): void {
  if (process.env.PLATFORM_DEMO_SEED === 'false') return;
  db.run('INSERT OR IGNORE INTO platform_roles (code, name, permissions_json) VALUES (?, ?, ?)', [
    'cashier',
    '出纳',
    JSON.stringify(['finance:read', 'finance:payout']),
  ]);
  // 既有 finance 角色补齐 finance:review / finance:payout（INSERT OR IGNORE 不会更新已存在角色）
  const fin = db.get<{ id: number; permissions_json: string }>("SELECT id, permissions_json FROM platform_roles WHERE code = 'finance'");
  if (fin) {
    let perms: string[] = [];
    try {
      perms = JSON.parse(fin.permissions_json || '[]');
    } catch {
      perms = [];
    }
    let changed = false;
    for (const p of ['finance:review', 'finance:payout']) {
      if (!perms.includes(p)) {
        perms.push(p);
        changed = true;
      }
    }
    if (changed) db.run('UPDATE platform_roles SET permissions_json = ? WHERE id = ?', [JSON.stringify(perms), fin.id]);
  }
  const uid = ensureUser(db, 9006, 'platform_admin_platform_cashier', 'admin', '平台出纳', '13700009006');
  const role = db.get<{ id: number }>("SELECT id FROM platform_roles WHERE code = 'cashier'");
  db.run('INSERT OR IGNORE INTO platform_admin_users (user_id, username, role_id) VALUES (?, ?, ?)', [uid, 'platform_cashier', role?.id ?? 1]);
  ensurePlatformDemoPasswords(db);
}

/** 幂等：为种子平台管理员中 password_hash 为空的行写入演示密码哈希，返回补全行数 */
export function ensurePlatformDemoPasswords(db: DatabaseClient): number {
  const cols = db.all<{ name: string }>('PRAGMA table_info(platform_admin_users)');
  if (!cols.some((c) => c.name === 'password_hash')) return 0;
  const placeholders = PLATFORM_SEED_ADMIN_USERNAMES.map(() => '?').join(', ');
  const rows = db.all<{ id: number }>(
    "SELECT id FROM platform_admin_users WHERE username IN (" + placeholders + ") AND (password_hash IS NULL OR password_hash = '')",
    PLATFORM_SEED_ADMIN_USERNAMES,
  );
  if (!rows.length) return 0;
  const demo = platformDemoPassword();
  for (const r of rows) {
    db.run("UPDATE platform_admin_users SET password_hash = ?, updated_at = datetime('now') WHERE id = ?", [
      hashPlatformPassword(demo),
      r.id,
    ]);
  }
  return rows.length;
}
