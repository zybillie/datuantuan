/**
 * 清理对抗测试脏数据（如「越权改店名」等）并幂等创建多角色真实闭环业务数据与本地 PNG 头像/封面图。
 * 用法：cd datuantuan_server && npx tsx scripts/seed-demo-closed-loop.ts
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { config } from '../src/config.js';
import { DatabaseClient } from '../src/db/database.js';
import { migrateLaunchHardening, migratePlatformSchema } from '../src/db/platform-migrate.js';

const PUBLIC_BASE = (process.env.PUBLIC_BASE_URL || 'https://pf.ntmanong.cn').replace(/\/+$/, '');

// 极简纯 Node PNG 生成器（渐变背景 + 几何高光，零外部依赖，确保微信/浏览器 100% 可渲染）
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function generateGradientPng(
  width: number,
  height: number,
  c1: [number, number, number],
  c2: [number, number, number],
  accent: [number, number, number],
): Buffer {
  const raw = Buffer.alloc((width * 3 + 1) * height);
  const cx = width * 0.72;
  const cy = height * 0.32;
  const rOuter = Math.min(width, height) * 0.34;
  const rInner = Math.min(width, height) * 0.16;

  for (let y = 0; y < height; y++) {
    const rowStart = y * (width * 3 + 1);
    raw[rowStart] = 0;
    const ty = y / Math.max(1, height - 1);
    for (let x = 0; x < width; x++) {
      const tx = x / Math.max(1, width - 1);
      const t = tx * 0.55 + ty * 0.45;
      let r = Math.round(c1[0] * (1 - t) + c2[0] * t);
      let g = Math.round(c1[1] * (1 - t) + c2[1] * t);
      let b = Math.round(c1[2] * (1 - t) + c2[2] * t);

      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < rOuter) {
        const blend = dist < rInner ? 0.32 : 0.16;
        r = Math.round(r * (1 - blend) + accent[0] * blend);
        g = Math.round(g * (1 - blend) + accent[1] * blend);
        b = Math.round(b * (1 - blend) + accent[2] * blend);
      }

      const idx = rowStart + 1 + x * 3;
      raw[idx] = r;
      raw[idx + 1] = g;
      raw[idx + 2] = b;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // RGB
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const idat = zlib.deflateSync(raw, { level: 6 });
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', idat),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function ensureDemoImages(uploadsDir: string): Record<string, string> {
  fs.mkdirSync(uploadsDir, { recursive: true });
  const specs: Array<{
    key: string;
    file: string;
    w: number;
    h: number;
    c1: [number, number, number];
    c2: [number, number, number];
    accent: [number, number, number];
  }> = [
    { key: 'avatar_dtt', file: 'demo_avatar_dtt.png', w: 200, h: 200, c1: [255, 87, 51], c2: [255, 148, 77], accent: [255, 240, 220] },
    { key: 'avatar_fruit', file: 'demo_avatar_fruit.png', w: 200, h: 200, c1: [34, 197, 94], c2: [16, 185, 129], accent: [220, 252, 231] },
    { key: 'avatar_baby', file: 'demo_avatar_baby.png', w: 200, h: 200, c1: [244, 114, 182], c2: [251, 146, 60], accent: [255, 241, 242] },
    { key: 'avatar_source', file: 'demo_avatar_source.png', w: 200, h: 200, c1: [59, 130, 246], c2: [37, 99, 235], accent: [219, 234, 254] },
    { key: 'avatar_xiaomei', file: 'demo_avatar_xiaomei.png', w: 200, h: 200, c1: [168, 85, 247], c2: [236, 72, 153], accent: [243, 232, 255] },
    { key: 'avatar_buyer', file: 'demo_avatar_buyer.png', w: 200, h: 200, c1: [14, 165, 233], c2: [56, 189, 248], accent: [224, 242, 254] },
    { key: 'cover_strawberry', file: 'demo_cover_strawberry.png', w: 600, h: 400, c1: [225, 29, 72], c2: [251, 113, 133], accent: [255, 228, 230] },
    { key: 'cover_cherry', file: 'demo_cover_cherry.png', w: 600, h: 400, c1: [159, 18, 57], c2: [225, 29, 72], accent: [254, 205, 211] },
    { key: 'cover_baby', file: 'demo_cover_baby.png', w: 600, h: 400, c1: [249, 115, 22], c2: [251, 191, 36], accent: [254, 243, 199] },
    { key: 'cover_snack', file: 'demo_cover_snack.png', w: 600, h: 400, c1: [234, 88, 12], c2: [245, 158, 11], accent: [255, 237, 213] },
    { key: 'cover_fresh', file: 'demo_cover_fresh.png', w: 600, h: 400, c1: [22, 163, 74], c2: [74, 222, 128], accent: [220, 252, 231] },
    { key: 'cover_home', file: 'demo_cover_home.png', w: 600, h: 400, c1: [37, 99, 235], c2: [96, 165, 250], accent: [219, 234, 254] },
  ];

  const urls: Record<string, string> = {};
  for (const sp of specs) {
    const target = path.join(uploadsDir, sp.file);
    if (!fs.existsSync(target) || fs.statSync(target).size < 200) {
      fs.writeFileSync(target, generateGradientPng(sp.w, sp.h, sp.c1, sp.c2, sp.accent));
    }
    urls[sp.key] = `${PUBLIC_BASE}/uploads/${sp.file}`;
  }
  return urls;
}

async function main(): Promise<void> {
  const db = await DatabaseClient.open(config.dbPath);
  migratePlatformSchema(db);
  migrateLaunchHardening(db);
  const uploadsDir = config.uploadsDir;
  const imgs = ensureDemoImages(uploadsDir);

  db.transaction(() => {
    // 1. 清理对抗测试脏数据（如「越权改店名」「越权」「Smoke」等）
    db.run(
      `UPDATE users
       SET shop_name = CASE
             WHEN id = 1 THEN '大团团精选店'
             WHEN id = 9101 THEN '鲜果优选团'
             WHEN id = 9102 THEN '源头好物仓'
             WHEN id = 9103 THEN '母婴严选团'
             WHEN id = 9203 THEN '帮卖团长·小美'
             ELSE '大团团优选团'
           END,
           nickname = CASE
             WHEN nickname LIKE '%越权%' THEN '大团团团长'
             ELSE nickname
           END,
           updated_at = datetime('now')
       WHERE shop_name LIKE '%越权%' OR nickname LIKE '%越权%'`,
    );
    db.run("UPDATE activities SET status = 3 WHERE id NOT IN (8801, 8802, 8803, 8804, 8805, 8806) AND (title LIKE '%越权%' OR title LIKE '%Smoke%' OR title LIKE '%QA%' OR title LIKE '%E2E%' OR title LIKE '%qa_%' OR title LIKE '%e2e_%')");
    db.run("DELETE FROM order_items WHERE order_id IN (SELECT id FROM orders WHERE total_amount_fen <= 0 OR activity_id IN (SELECT id FROM activities WHERE status = 3))");
    db.run("DELETE FROM orders WHERE total_amount_fen <= 0 OR activity_id IN (SELECT id FROM activities WHERE status = 3)");
    db.run("UPDATE goods SET status = 0 WHERE title LIKE '%越权%' OR title LIKE '%Smoke%'");

    // 2. 补齐并规范 5 位独立团长 + 4 位独立买家 + 1 位供应商账号（含可访问头像）
    const captains = [
      { id: 1, openid: 'dtt_captain_main_001', nickname: '大团团官方精选', shop: '大团团精选店', phone: '13800138001', avatar: imgs.avatar_dtt },
      { id: 9101, openid: 'dtt_captain_fruit_9101', nickname: '鲜果优选团长', shop: '鲜果优选团', phone: '13800139101', avatar: imgs.avatar_fruit },
      { id: 9102, openid: 'dtt_captain_source_9102', nickname: '源头好物团长', shop: '源头好物仓', phone: '13800139102', avatar: imgs.avatar_source },
      { id: 9103, openid: 'dtt_captain_baby_9103', nickname: '母婴严选团长', shop: '母婴严选团', phone: '13800139103', avatar: imgs.avatar_baby },
      { id: 9203, openid: 'dtt_captain_xiaomei_9203', nickname: '帮卖团长·小美', shop: '帮卖团长·小美', phone: '13800139203', avatar: imgs.avatar_xiaomei },
    ];
    for (const c of captains) {
      const hit = db.get<{ id: number }>('SELECT id FROM users WHERE id = ?', [c.id]);
      if (hit) {
        db.run(
          `UPDATE users
           SET role = 'captain', status = 1,
               nickname = CASE WHEN nickname = '' OR nickname LIKE '%越权%' THEN ? ELSE nickname END,
               shop_name = CASE WHEN shop_name = '' OR shop_name LIKE '%越权%' THEN ? ELSE shop_name END,
               avatar_url = CASE WHEN avatar_url = '' OR avatar_url NOT LIKE 'http%' THEN ? ELSE avatar_url END,
               updated_at = datetime('now')
           WHERE id = ?`,
          [c.nickname, c.shop, c.avatar, c.id],
        );
      } else {
        db.run(
          `INSERT INTO users (id, openid, role, nickname, shop_name, phone, avatar_url, status)
           VALUES (?, ?, 'captain', ?, ?, ?, ?, 1)`,
          [c.id, c.openid, c.nickname, c.shop, c.phone, c.avatar],
        );
      }
    }

    // 所有没有头像的团长统一补上可用头像，杜绝灰块
    db.run("UPDATE users SET avatar_url = ? WHERE role = 'captain' AND (avatar_url IS NULL OR avatar_url = '' OR avatar_url NOT LIKE 'http%')", [
      imgs.avatar_dtt,
    ]);

    const buyers = [
      { id: 2, openid: 'dtt_buyer_xiaoya_002', nickname: '团员小雅', phone: '13900138002' },
      { id: 9401, openid: 'dtt_buyer_ajie_9401', nickname: '团员阿杰', phone: '13900139401' },
      { id: 9402, openid: 'dtt_buyer_linlin_9402', nickname: '团员林琳', phone: '13900139402' },
      { id: 9403, openid: 'dtt_buyer_chenchen_9403', nickname: '团员陈晨', phone: '13900139403' },
    ];
    for (const b of buyers) {
      db.run(
        `INSERT OR IGNORE INTO users (id, openid, role, nickname, phone, avatar_url, status)
         VALUES (?, ?, 'member', ?, ?, ?, 1)`,
        [b.id, b.openid, b.nickname, b.phone, imgs.avatar_buyer],
      );
      db.run("UPDATE users SET avatar_url = ? WHERE id = ? AND (avatar_url IS NULL OR avatar_url = '')", [imgs.avatar_buyer, b.id]);
    }

    // 3. 补齐已有活动与商品的封面图（杜绝空 cover_url）
    db.run("UPDATE activities SET cover_url = ? WHERE cover_url IS NULL OR cover_url = '' OR cover_url NOT LIKE 'http%'", [imgs.cover_fresh]);
    db.run("UPDATE goods SET cover_url = ? WHERE cover_url IS NULL OR cover_url = '' OR cover_url NOT LIKE 'http%'", [imgs.cover_strawberry]);

    // 4. 幂等写入 5 场高质量在售多 SKU 团购活动（覆盖 5 位团长）
    const demoCatalog = [
      {
        actId: 8801,
        captainId: 1,
        title: '【大团团精选】丹东99红颜草莓头茬现摘礼盒',
        desc: '产地直发冷链包邮，坏果包赔，大果单果 25g+，团员下单即享满减。',
        cover: imgs.cover_strawberry,
        goods: [
          { id: 88011, title: '丹东红颜草莓 3斤家庭装', priceFen: 6990, origFen: 8990, stock: 180, sold: 46, cover: imgs.cover_strawberry },
          { id: 88012, title: '丹东红颜草莓 5斤礼盒装', priceFen: 10900, origFen: 13900, stock: 120, sold: 29, cover: imgs.cover_strawberry },
        ],
      },
      {
        actId: 8802,
        captainId: 9101,
        title: '【鲜果优选】智利空运JJJ级车厘子 2.5kg 原箱团',
        desc: '冷链新鲜直达，果径 30-32mm 脆甜多汁，社区自提/快递任选。',
        cover: imgs.cover_cherry,
        goods: [
          { id: 88021, title: 'JJ级车厘子 2斤尝鲜装', priceFen: 7900, origFen: 9900, stock: 150, sold: 62, cover: imgs.cover_cherry },
          { id: 88022, title: 'JJJ级车厘子 5斤原箱礼盒', priceFen: 18800, origFen: 23800, stock: 90, sold: 35, cover: imgs.cover_cherry },
        ],
      },
      {
        actId: 8803,
        captainId: 9103,
        title: '【母婴严选】有机核桃油+宝宝零辅食安心囤货团',
        desc: '欧盟有机认证，无添加糖盐，宝妈复购率 96%，下单赠辅食勺。',
        cover: imgs.cover_baby,
        goods: [
          { id: 88031, title: '冷榨有机核桃油 250ml×2瓶', priceFen: 8900, origFen: 11800, stock: 200, sold: 54, cover: imgs.cover_baby },
          { id: 88032, title: '宝宝原味溶豆+冻干奶酪组合', priceFen: 4990, origFen: 6800, stock: 260, sold: 81, cover: imgs.cover_baby },
        ],
      },
      {
        actId: 8804,
        captainId: 9102,
        title: '【源头好物】山姆同源坚果礼盒+手工肉松饼团',
        desc: '工厂源头直供，新日期现烤直发，年货伴手礼高性价比首选。',
        cover: imgs.cover_snack,
        goods: [
          { id: 88041, title: '每日混合坚果 1.1kg 罐装', priceFen: 7800, origFen: 9900, stock: 300, sold: 112, cover: imgs.cover_snack },
          { id: 88042, title: '现烤海苔肉松饼 1kg 整箱', priceFen: 3590, origFen: 4990, stock: 400, sold: 145, cover: imgs.cover_snack },
        ],
      },
      {
        actId: 8805,
        captainId: 9203,
        title: '【小美帮卖专场】北欧纯棉四件套+乳胶枕清仓团',
        desc: '60支新疆长绒棉亲肤透气，源头工厂帮卖直降，支持7天无理由退换。',
        cover: imgs.cover_home,
        goods: [
          { id: 88051, title: '60支纯棉四件套 1.8m床', priceFen: 19900, origFen: 29900, stock: 85, sold: 24, cover: imgs.cover_home },
          { id: 88052, title: '泰国93%天然乳胶护颈枕 一对装', priceFen: 12900, origFen: 18900, stock: 140, sold: 38, cover: imgs.cover_home },
        ],
      },
    ];

    for (const item of demoCatalog) {
      db.run(
        `INSERT OR IGNORE INTO activities
          (id, captain_id, title, description, cover_url, status, end_time, order_count, gmv_fen)
         VALUES (?, ?, ?, ?, ?, 1, '2027-06-30 23:59:59', 28, 368000)`,
        [item.actId, item.captainId, item.title, item.desc, item.cover],
      );
      db.run(
        `UPDATE activities
         SET status = 1, cover_url = ?, updated_at = datetime('now')
         WHERE id = ?`,
        [item.cover, item.actId],
      );

      for (const g of item.goods) {
        db.run(
          `INSERT OR IGNORE INTO goods (id, captain_id, title, cover_url, price_fen, original_price_fen, stock, sales_count, status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)`,
          [g.id, item.captainId, g.title, g.cover, g.priceFen, g.origFen, g.stock, g.sold],
        );
        db.run('UPDATE goods SET cover_url = ?, status = 1 WHERE id = ?', [g.cover, g.id]);

        const agHit = db.get<{ id: number }>('SELECT id FROM activity_goods WHERE activity_id = ? AND goods_id = ?', [item.actId, g.id]);
        if (!agHit) {
          db.run(
            `INSERT INTO activity_goods (activity_id, goods_id, price_fen, stock, sold_count)
             VALUES (?, ?, ?, ?, ?)`,
            [item.actId, g.id, g.priceFen, g.stock, g.sold],
          );
        }
      }
    }

    // 5. 买家关注团长关系（含默认买家 id=2 及多位买家）
    for (const b of buyers) {
      for (const c of captains) {
        db.run(
          `INSERT OR IGNORE INTO captain_follows (follower_id, captain_id, visit_count, last_visit_at)
           VALUES (?, ?, 3, datetime('now'))`,
          [b.id, c.id],
        );
      }
    }

    // 6. 自提点（每位团长至少 1 个启用自提点）
    for (const c of captains) {
      const pp = db.get<{ id: number }>('SELECT id FROM pickup_points WHERE captain_id = ? LIMIT 1', [c.id]);
      if (!pp) {
        db.run(
          `INSERT INTO pickup_points (captain_id, name, contact_name, contact_phone, province, city, district, address, business_hours, status)
           VALUES (?, ?, ?, ?, '江苏省', '南通市', '崇川区', '工农南路 88 号大团团便民自提驿站', '09:00-21:00', 1)`,
          [c.id, `${c.shop}·崇川自提点`, c.nickname, c.phone],
        );
      }
    }

    // 7. 多状态真实订单闭环（10=待付款、20=待发货、30=待收货、40=已完成 + 1 笔售后单）
    const demoOrders = [
      { sn: 'DTT_DEMO_20261225_01', actId: 8801, capId: 1, buyerId: 2, buyerName: '团员小雅', phone: '13900138002', goodsId: 88011, goodsTitle: '丹东红颜草莓 3斤家庭装', priceFen: 6990, qty: 1, status: 10 },
      { sn: 'DTT_DEMO_20261225_02', actId: 8802, capId: 9101, buyerId: 9401, buyerName: '团员阿杰', phone: '13900139401', goodsId: 88021, goodsTitle: 'JJ级车厘子 2斤尝鲜装', priceFen: 7900, qty: 2, status: 20 },
      { sn: 'DTT_DEMO_20261225_03', actId: 8803, capId: 9103, buyerId: 9402, buyerName: '团员林琳', phone: '13900139402', goodsId: 88031, goodsTitle: '冷榨有机核桃油 250ml×2瓶', priceFen: 8900, qty: 1, status: 30 },
      { sn: 'DTT_DEMO_20261225_04', actId: 8804, capId: 9102, buyerId: 9403, buyerName: '团员陈晨', phone: '13900139403', goodsId: 88041, goodsTitle: '每日混合坚果 1.1kg 罐装', priceFen: 7800, qty: 2, status: 40 },
      { sn: 'DTT_DEMO_20261225_05', actId: 8805, capId: 9203, buyerId: 2, buyerName: '团员小雅', phone: '13900138002', goodsId: 88051, goodsTitle: '60支纯棉四件套 1.8m床', priceFen: 19900, qty: 1, status: 40 },
    ];

    for (const o of demoOrders) {
      const hit = db.get<{ id: number }>('SELECT id FROM orders WHERE order_sn = ?', [o.sn]);
      if (!hit) {
        const total = o.priceFen * o.qty;
        const paid = o.status >= 20 ? total : 0;
        const ins = db.run(
          `INSERT INTO orders
            (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, buyer_phone, receiver_name, receiver_phone, receiver_address,
             total_amount_fen, paid_amount_fen, status, express_company, express_no, paid_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, '江苏省南通市崇川区中南世纪城 12 栋 501', ?, ?, ?, ?, ?, CASE WHEN ? >= 20 THEN datetime('now') ELSE '' END)`,
          [
            o.sn,
            o.actId,
            o.capId,
            o.buyerId,
            o.buyerName,
            o.phone,
            o.buyerName,
            o.phone,
            total,
            paid,
            o.status,
            o.status >= 30 ? '顺丰速运' : '',
            o.status >= 30 ? `SF${o.sn.slice(-8)}` : '',
            o.status,
          ],
        );
        const orderId = Number(ins.lastInsertRowid);
        db.run(
          `INSERT INTO order_items (order_id, goods_id, goods_title, sku_name, price_fen, quantity, subtotal_fen)
           VALUES (?, ?, ?, '默认规格', ?, ?, ?)`,
          [orderId, o.goodsId, o.goodsTitle, o.priceFen, o.qty, total],
        );

        // 为已完成订单 04 建 1 笔待处理售后演示单
        if (o.sn === 'DTT_DEMO_20261225_04') {
          db.run(
            `INSERT OR IGNORE INTO after_sales (after_sale_sn, order_id, buyer_id, type, reason, amount_fen, status)
             VALUES ('AS_DEMO_20261225_01', ?, ?, 1, '罐体运输轻微磕碰申请部分补偿', 1500, 1)`,
            [orderId, o.buyerId],
          );
        }
      }
    }

    // 7.5 给当前微信测试号（用户 4）挂 2 笔真实订单（待发货 + 已发货），方便老板本机与测试进订单页直接看到有数据态
    const u4 = db.get<{ id: number; nickname: string; phone: string }>('SELECT id, nickname, phone FROM users WHERE id = 4');
    const u4Name = u4?.nickname || '微信团员';
    const u4Phone = u4?.phone || '13800138004';
    const u4Seeds = [
      {
        sn: 'DTT_DEMO_U4_01',
        activityId: 8801,
        captainId: 1,
        goodsId: 88011,
        goodsTitle: '丹东红颜草莓 3斤家庭装',
        skuName: '3斤礼盒装',
        priceFen: 6990,
        qty: 1,
        status: 20,
        expressCo: '',
        expressNo: '',
      },
      {
        sn: 'DTT_DEMO_U4_02',
        activityId: 8802,
        captainId: 9101,
        goodsId: 88021,
        goodsTitle: '智利进口 JJJ 车厘子 5斤原箱',
        skuName: 'JJJ级 5斤原箱',
        priceFen: 18800,
        qty: 1,
        status: 30,
        expressCo: '顺丰速运',
        expressNo: 'SF202612250042',
      },
    ];
    for (const o of u4Seeds) {
      const hit = db.get<{ id: number }>('SELECT id FROM orders WHERE order_sn = ?', [o.sn]);
      if (!hit) {
        const total = o.priceFen * o.qty;
        const ins = db.run(
          `INSERT INTO orders
            (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, buyer_phone, receiver_name, receiver_phone, receiver_address,
             total_amount_fen, paid_amount_fen, status, express_company, express_no, paid_at)
           VALUES (?, ?, ?, 4, ?, ?, ?, ?, '江苏省南通市崇川区中南世纪城 3 栋 1102', ?, ?, ?, ?, ?, datetime('now'))`,
          [o.sn, o.activityId, o.captainId, u4Name, u4Phone, u4Name, u4Phone, total, total, o.status, o.expressCo, o.expressNo],
        );
        db.run(
          `INSERT INTO order_items (order_id, goods_id, goods_title, sku_name, price_fen, quantity, subtotal_fen)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [Number(ins.lastInsertRowid), o.goodsId, o.goodsTitle, o.skuName, o.priceFen, o.qty, total],
        );
      }
    }

    // 8. 帮卖与分佣全链路闭环（供货设置 + 帮卖关系 + 活动帮卖与满减 + 帮卖子团 + 帮卖订单 + 双边分佣与钱包流水 + 核销记录）
    for (const scId of [1, 9101, 9102]) {
      db.run(
        `INSERT OR IGNORE INTO supply_captain_settings
          (supply_captain_id, require_audit, default_resell_mode, default_commission_type, default_payout_mode, referral_enabled, referral_rate_bp, shop_resell_enabled)
         VALUES (?, 0, 'copy', 'fixed', 'realtime', 1, 300, 1)`,
        [scId],
      );
      db.run('UPDATE supply_captain_settings SET shop_resell_enabled = 1, referral_enabled = 1 WHERE supply_captain_id = ?', [scId]);
    }

    const resellPairs: Array<[number, number, number]> = [
      [1, 9203, 1200],
      [9101, 9203, 1000],
      [9102, 9203, 1100],
      [9101, 1, 800],
      [9102, 9103, 900],
    ];
    for (const [supplyId, resellId, rateBp] of resellPairs) {
      db.run(
        `INSERT OR IGNORE INTO resell_relations
          (supply_captain_id, resell_captain_id, audit_status, exclusive_commission_rate_bp, ops_segment)
         VALUES (?, ?, 'approved', ?, 'core_partner')`,
        [supplyId, resellId, rateBp],
      );
      db.run(
        "UPDATE resell_relations SET audit_status = 'approved' WHERE supply_captain_id = ? AND resell_captain_id = ?",
        [supplyId, resellId],
      );
    }

    const fullReductionJson = JSON.stringify([
      { threshold_fen: 9900, reduce_fen: 1000 },
      { threshold_fen: 19900, reduce_fen: 2500 },
    ]);
    for (const [actId, rateBp, supplyCostFen] of [
      [8801, 1200, 5200],
      [8802, 1000, 6200],
      [8804, 1100, 5800],
    ] as const) {
      db.run(
        `INSERT OR IGNORE INTO activity_resell_configs
          (activity_id, resell_mode, commission_type, commission_rate_bp, supply_cost_fen, min_price_fen, payout_mode, allow_all_captains, show_leaderboard, full_reduction_tiers_json)
         VALUES (?, 'copy', 'fixed', ?, ?, ?, 'realtime', 1, 1, ?)`,
        [actId, rateBp, supplyCostFen, supplyCostFen + 800, fullReductionJson],
      );
      db.run('UPDATE activities SET is_supply_source = 1, supply_captain_id = captain_id WHERE id = ?', [actId]);
    }

    // 帮卖子团（小美帮卖 8801 草莓团）与帮卖成交订单 + 双边分佣流水 + 钱包流水 + 核销记录
    db.run(
      `INSERT OR IGNORE INTO activities
        (id, captain_id, title, description, cover_url, status, end_time, order_count, gmv_fen, parent_activity_id, supply_captain_id, resell_mode)
       VALUES (8806, 9203, '【小美帮卖】丹东99红颜草莓头茬礼盒团', '跟团大团团精选店产地直发，坏果包赔。', ?, 1, '2027-06-30 23:59:59', 16, 158000, 8801, 1, 'copy')`,
      [imgs.cover_strawberry],
    );
    const ag8806 = db.get<{ id: number }>('SELECT id FROM activity_goods WHERE activity_id = 8806 AND goods_id = 88011');
    if (!ag8806) {
      db.run('INSERT INTO activity_goods (activity_id, goods_id, price_fen, stock, sold_count) VALUES (8806, 88011, 6990, 100, 16)');
    }

    const resellOrderHit = db.get<{ id: number }>('SELECT id FROM orders WHERE order_sn = ?', ['DTT_DEMO_RESELL_01']);
    if (!resellOrderHit) {
      const ro = db.run(
        `INSERT INTO orders
          (order_sn, activity_id, captain_id, buyer_id, buyer_nickname, buyer_phone, receiver_name, receiver_phone, receiver_address,
           total_amount_fen, paid_amount_fen, status, express_company, express_no, paid_at)
         VALUES ('DTT_DEMO_RESELL_01', 8806, 9203, 9401, '团员阿杰', '13900139401', '团员阿杰', '13900139401',
                 '江苏省南通市崇川区中南世纪城 8 栋 302', 13980, 13980, 40, '顺丰速运', 'SF2026122599', datetime('now'))`,
      );
      const roId = Number(ro.lastInsertRowid);
      db.run(
        `INSERT INTO order_items (order_id, goods_id, goods_title, sku_name, price_fen, quantity, subtotal_fen)
         VALUES (?, 88011, '丹东红颜草莓 3斤家庭装', '3斤礼盒装', 6990, 2, 13980)`,
        [roId],
      );
      // 帮卖团长分佣 1678 分，供货团长货款 12218 分
      db.run(
        `INSERT INTO resell_commission_records
          (order_id, activity_id, supply_captain_id, beneficiary_user_id, commission_kind, gross_amount_fen, amount_fen, payout_mode, status, settled_at)
         VALUES (?, 8806, 1, 9203, 'base_fixed', 1678, 1678, 'realtime', 'settled', datetime('now'))`,
        [roId],
      );
      const cap1Bal = Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = 1')?.b ?? 0);
      db.run(
        `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
         VALUES (1, 'order_income', ?, 12218, ?, '帮卖订单供货货款入账（DTT_DEMO_RESELL_01）')`,
        [String(roId), cap1Bal + 12218],
      );
      const cap9203Bal = Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = 9203')?.b ?? 0);
      db.run(
        `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
         VALUES (9203, 'resell_commission', ?, 1678, ?, '帮卖分佣入账（DTT_DEMO_RESELL_01）')`,
        [String(roId), cap9203Bal + 1678],
      );
      db.run(
        `INSERT OR IGNORE INTO order_verifications
          (verify_code, order_id, order_sn, captain_id, pickup_point_name, buyer_nickname, buyer_phone, status, operator_name, verified_at)
         VALUES ('VFY_DEMO_20261225', ?, 'DTT_DEMO_RESELL_01', 9203, '帮卖团长·小美·崇川自提点', '团员阿杰', '13900139401', 1, '帮卖团长·小美', datetime('now'))`,
        [roId],
      );
    }

    // 9. 供应商角色全链路闭环（供应商账号 + 渠道商品 + 绑定团长 + 退货地址 + 结算单 + 供应商钱包流水）
    const suppliers = [
      { id: 9501, openid: 'dtt_supplier_fresh_9501', nickname: '南通源头生鲜供应链', shop: '南通源头生鲜供应链', phone: '13700139501', avatar: imgs.avatar_source },
      { id: 9502, openid: 'dtt_supplier_baby_9502', nickname: '杭州母婴严选供应链', shop: '杭州母婴严选供应链', phone: '13700139502', avatar: imgs.avatar_baby },
    ];
    for (const sp of suppliers) {
      db.run(
        `INSERT OR IGNORE INTO users (id, openid, role, nickname, shop_name, phone, avatar_url, status)
         VALUES (?, ?, 'supplier', ?, ?, ?, ?, 1)`,
        [sp.id, sp.openid, sp.nickname, sp.shop, sp.phone, sp.avatar],
      );
      const retHit = db.get<{ id: number }>('SELECT id FROM supplier_return_addresses WHERE supplier_id = ? LIMIT 1', [sp.id]);
      if (!retHit) {
        db.run(
          `INSERT INTO supplier_return_addresses (supplier_id, receiver_name, receiver_phone, province, city, district, detail_address, is_default)
           VALUES (?, ?, ?, '江苏省', '南通市', '崇川区', '智慧物流园 B 区 3 号仓', 1)`,
          [sp.id, sp.nickname, sp.phone],
        );
      }
    }

    const sgSeeds = [
      { id: 95011, supplierId: 9501, title: '【源头直供】丹东99草莓冷链件装', cover: imgs.cover_strawberry, supplyFen: 4800, retailFen: 6990, stock: 500, audit: 2 },
      { id: 95012, supplierId: 9501, title: '【源头直供】智利JJJ车厘子原箱', cover: imgs.cover_cherry, supplyFen: 14500, retailFen: 18800, stock: 300, audit: 2 },
      { id: 95021, supplierId: 9502, title: '【母婴渠道】有机冷榨核桃油礼盒', cover: imgs.cover_baby, supplyFen: 5900, retailFen: 8900, stock: 420, audit: 2 },
      { id: 95022, supplierId: 9502, title: '【母婴渠道】宝宝冻干奶酪块（待审核）', cover: imgs.cover_snack, supplyFen: 3200, retailFen: 4990, stock: 260, audit: 1 },
    ];
    for (const sg of sgSeeds) {
      db.run(
        `INSERT OR IGNORE INTO supplier_goods (id, supplier_id, title, cover_url, supply_price_fen, retail_price_fen, stock, audit_status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [sg.id, sg.supplierId, sg.title, sg.cover, sg.supplyFen, sg.retailFen, sg.stock, sg.audit],
      );
      db.run('UPDATE supplier_goods SET cover_url = ? WHERE id = ?', [sg.cover, sg.id]);
    }

    for (const [supId, capId, mode] of [
      [9501, 1, 'pay_before_ship'],
      [9501, 9101, 'ship_before_pay'],
      [9502, 9103, 'pay_before_ship'],
      [9502, 9102, 'ship_before_pay'],
    ] as const) {
      db.run(
        `INSERT OR IGNORE INTO supplier_captain_bindings (supplier_id, captain_id, settlement_mode, auto_push_enabled, status)
         VALUES (?, ?, ?, 1, 'active')`,
        [supId, capId, mode],
      );
    }

    db.run(
      `INSERT OR IGNORE INTO supplier_settlements (settlement_sn, supplier_id, period_start, period_end, order_count, amount_fen, status)
       VALUES ('SET_DEMO_SUP_9501_01', 9501, '2026-12-01', '2026-12-15', 18, 256800, 2)`,
    );
    db.run(
      `INSERT OR IGNORE INTO supplier_settlements (settlement_sn, supplier_id, period_start, period_end, order_count, amount_fen, status)
       VALUES ('SET_DEMO_SUP_9502_01', 9502, '2026-12-16', '2026-12-25', 9, 98400, 1)`,
    );
    const supBal = Number(db.get<{ b: number }>('SELECT COALESCE(SUM(amount_fen), 0) AS b FROM wallet_ledgers WHERE user_id = 9501')?.b ?? 0);
    if (supBal === 0) {
      db.run(
        `INSERT INTO wallet_ledgers (user_id, biz_type, biz_id, amount_fen, balance_after_fen, remark)
         VALUES (9501, 'order_income', 'SET_DEMO_SUP_9501_01', 256800, 256800, '供应商周期货款结算入账')`,
      );
    }

    // 10. 营销玩法闭环（Wave 1 帮卖龙虎榜 + 自动检测 Wave 2 新表并补齐会员/积分/红包/推广/渠道码/绑新/卡券/流量神器数据）
    const lbHit = db.get<{ id: number }>("SELECT id FROM resell_leaderboards WHERE supply_captain_id = 1 AND status = 'active' LIMIT 1");
    if (!lbHit) {
      const lbIns = db.run(
        `INSERT INTO resell_leaderboards (supply_captain_id, title, start_time, end_time, status)
         VALUES (1, '12月年终帮卖冲刺龙虎榜', '2026-12-01 00:00:00', '2027-01-31 23:59:59', 'active')`,
      );
      const lbId = Number(lbIns.lastInsertRowid);
      db.run(
        `INSERT OR IGNORE INTO resell_leaderboard_tiers (leaderboard_id, tier_no, threshold_amount_fen, threshold_order_count, reward_desc, reward_amount_fen)
         VALUES (?, 1, 100000, 10, '达成1000元返50元奖励', 5000), (?, 2, 300000, 30, '达成3000元返180元奖励', 18000)`,
        [lbId, lbId],
      );
      db.run(
        `INSERT OR IGNORE INTO resell_leaderboard_entries (leaderboard_id, resell_captain_id, gross_resell_gmv_fen, net_resell_gmv_fen, order_count, rank_no, matched_tier, reward_status)
         VALUES (?, 9203, 158000, 158000, 16, 1, 1, 'pending')`,
        [lbId],
      );
    }

    const hasTable = (name: string): boolean =>
      Boolean(db.get<{ name: string }>("SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?", [name]));

    if (hasTable('member_levels') && hasTable('member_accounts')) {
      db.run(
        `INSERT OR IGNORE INTO member_levels (captain_id, level_no, name, min_growth, points_rate, discount_rate, benefits_desc)
         VALUES (1, 1, '银卡团员', 0, 1.0, 1.0, '下单立返积分'),
                (1, 2, '金卡团员', 5000, 1.5, 0.98, '98折专享价 + 1.5倍积分'),
                (1, 3, '黑钻团员', 20000, 2.0, 0.95, '95折专享价 + 双倍积分 + 优先发货')`,
      );
      db.run(
        `INSERT OR IGNORE INTO member_accounts (captain_id, user_id, level_name, growth_value, points_balance, total_points_earned)
         VALUES (1, 2, '金卡团员', 8600, 1280, 1580), (1, 9401, '黑钻团员', 22000, 3200, 3600)`,
      );
      if (db.get<{ id: number }>('SELECT id FROM users WHERE id = 4')) {
        db.run(
          `INSERT OR IGNORE INTO member_accounts (captain_id, user_id, level_name, growth_value, points_balance, total_points_earned)
           VALUES (1, 4, '金卡团员', 6200, 1200, 1500)`,
        );
      }
    }

    if (hasTable('points_goods')) {
      const pgCnt = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM points_goods WHERE captain_id = 1')?.c ?? 0);
      if (pgCnt === 0) {
        db.run(
          `INSERT INTO points_goods (captain_id, title, cover_url, description, points_price, market_price_fen, stock, redeemed_count, limit_per_user, fulfill_type, status)
           VALUES (1, '10元无门槛团购代金券', ?, '全场团购通用代金券', 500, 1000, 200, 18, 5, 'verify', 1),
                  (1, '定制保温保冷手提袋', ?, '买菜生鲜保冷专用袋', 800, 2900, 100, 9, 2, 'express', 1)`,
          [imgs.cover_snack, imgs.cover_home],
        );
      }
    }

    if (hasTable('red_packet_campaigns') && hasTable('user_red_packets')) {
      const rpHit = db.get<{ id: number }>("SELECT id FROM red_packet_campaigns WHERE captain_id = 1 AND title = '年终满50减8专享红包' LIMIT 1");
      if (!rpHit) {
        const rpIns = db.run(
          `INSERT INTO red_packet_campaigns
            (captain_id, title, packet_type, amount_fen, min_order_fen, total_quantity, remaining_quantity, per_user_limit, expires_at, status)
           VALUES (1, '年终满50减8专享红包', 'full_reduction', 800, 5000, 200, 198, 2, '2027-06-30 23:59:59', 'active')`,
        );
        const rpCampId = Number(rpIns.lastInsertRowid);
        db.run(
          `INSERT OR IGNORE INTO user_red_packets
            (campaign_id, captain_id, user_id, code, title, packet_type, amount_fen, min_order_fen, status, expires_at)
           VALUES (?, 1, 2, 'RPDEMO20261225A', '年终满50减8专享红包', 'full_reduction', 800, 5000, 'unused', '2027-06-30 23:59:59')`,
          [rpCampId],
        );
      }
    }

    if (hasTable('promo_links')) {
      db.run(
        `INSERT OR IGNORE INTO promo_links (captain_id, code, target_type, target_id, title, mini_path, share_url, click_count)
         VALUES (1, 'PLDEMO01', 'activity', 8801, '丹东草莓礼盒推广链接', '/pages/activity/detail?id=8801', 'https://pf.ntmanong.cn/p/PLDEMO01', 42)`,
      );
    }

    if (hasTable('channel_subscribe_codes')) {
      db.run(
        `INSERT OR IGNORE INTO channel_subscribe_codes (captain_id, code, name, channel_tag, mini_path, share_url, scan_count, subscribe_count)
         VALUES (1, 'CCDEMO01', '崇川门店易拉宝订阅码', 'offline_poster', '/pages/captain/home?id=1&channel=CCDEMO01', 'https://pf.ntmanong.cn/c/CCDEMO01', 36, 21)`,
      );
    }

    if (hasTable('voucher_codes')) {
      db.run(
        `INSERT OR IGNORE INTO voucher_codes (captain_id, user_id, code, title, voucher_type, face_value_fen, status, expires_at)
         VALUES (1, 2, 'VCHDEMO001', '到店免费领试吃草莓1盒', 'exchange', 1990, 'unused', '2027-06-30 23:59:59')`,
      );
    }

    if (hasTable('invite_relations')) {
      db.run(
        `INSERT OR IGNORE INTO invite_relations (inviter_id, invitee_id, invite_code, reward_rule_type, reward_fen, status)
         VALUES (1, 9403, 'INV000001', 'first_order', 500, 'settled')`,
      );
    }

    if (hasTable('traffic_events') && hasTable('traffic_tasks')) {
      const teCnt = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM traffic_events WHERE captain_id = 1')?.c ?? 0);
      if (teCnt === 0) {
        db.run(
          `INSERT INTO traffic_events (captain_id, activity_id, visitor_id, event_type, channel)
           VALUES (1, 8801, 2, 'view', 'wechat_group'), (1, 8801, 9401, 'share', 'poster'), (1, 8801, 9402, 'click', 'promo_link')`,
        );
      }
    }
  });

  db.persist();
  db.close();
  console.log('Demo closed-loop data seeded and dirty data cleaned successfully.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
