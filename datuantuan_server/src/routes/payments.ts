import crypto from 'node:crypto';
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { requirePlatformPermission } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';
import { withData } from './platform.js';
import {
  digest,
  ensureMerchantConfig,
  merchantConfigView,
  paymentMode,
  settlePaidOrder,
  wxpaySecrets,
} from '../services/payments.js';
import { nowStr } from '../services/commission.js';

type Row = Record<string, unknown>;
type Q = Record<string, unknown>;

const str = (v: unknown) => (v === undefined || v === null ? '' : String(v).trim());
const num = (v: unknown, d = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

function payableAmountFen(order: Row): number {
  const paid = num(order.paid_amount_fen);
  return paid > 0 ? paid : num(order.total_amount_fen);
}

const SECRET_KEYS = ['api_v3_key', 'private_key', 'mch_private_key', 'platform_cert', 'platform_public_key', 'secret', 'apiclient_key'];

function wxFail(reply: FastifyReply, http: number, code: number, msg: string) {
  return reply.code(http).send({ code: 'FAIL', message: msg, success: false, error_code: code, error_msg: msg, result: null });
}
function wxOk(reply: FastifyReply, extra: Row = {}) {
  return reply.code(200).send({ code: 'SUCCESS', message: '成功', success: true, error_code: 0, error_msg: '', result: extra });
}

function header(request: FastifyRequest, name: string): string {
  const v = request.headers[name];
  return typeof v === 'string' ? v.trim() : '';
}

function verifyLiveSignature(request: FastifyRequest, rawBody: string): boolean {
  const ts = header(request, 'wechatpay-timestamp');
  const nonce = header(request, 'wechatpay-nonce');
  const sig = header(request, 'wechatpay-signature');
  if (!ts || !nonce || !sig) return false;
  const t = Number(ts);
  if (!Number.isFinite(t) || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const cert = wxpaySecrets().platformCert;
  if (!cert) return false;
  try {
    const verifier = crypto.createVerify('RSA-SHA256');
    verifier.update(ts + '\n' + nonce + '\n' + rawBody + '\n');
    verifier.end();
    return verifier.verify(cert, sig, 'base64');
  } catch {
    return false;
  }
}

function decryptResource(resource: Row): Row | null {
  const key = wxpaySecrets().apiV3;
  if (!key || key.length !== 32) return null;
  try {
    const ciphertext = Buffer.from(String(resource.ciphertext || ''), 'base64');
    const nonce = Buffer.from(String(resource.nonce || ''), 'utf8');
    const aad = Buffer.from(String(resource.associated_data || ''), 'utf8');
    const data = ciphertext.subarray(0, ciphertext.length - 16);
    const tag = ciphertext.subarray(ciphertext.length - 16);
    const decipher = crypto.createDecipheriv('aes-256-gcm', Buffer.from(key, 'utf8'), nonce);
    decipher.setAuthTag(tag);
    if (aad.length) decipher.setAAD(aad);
    const plain = Buffer.concat([decipher.update(data), decipher.final()]).toString('utf8');
    return JSON.parse(plain) as Row;
  } catch {
    return null;
  }
}

interface NotifyInput {
  eventId: string;
  outTradeNo: string;
  outRefundNo: string;
  amountFen: number | null;
  transactionId: string;
  refundId: string;
  raw: string;
  type: 'transaction' | 'refund';
}

function applyTransaction(db: DatabaseClient, n: NotifyInput): { http: number; code: number; msg: string; duplicated?: boolean } {
  return db.transaction(() => {
    const exists = db.get('SELECT id FROM payment_notify_logs WHERE event_id = ?', [n.eventId]);
    if (exists) return { http: 200, code: 0, msg: '', duplicated: true };
    const po = db.get<Row>('SELECT * FROM payment_orders WHERE out_trade_no = ?', [n.outTradeNo]);
    if (!po) {
      db.run(
        "INSERT INTO payment_notify_logs (event_id, notify_type, out_trade_no, signature_ok, process_status, body_digest, processed_at) VALUES (?, ?, ?, 1, 'failed', ?, datetime('now'))",
        [n.eventId, n.type, n.outTradeNo, digest(n.raw)],
      );
      return { http: 404, code: 40404, msg: '支付单不存在' };
    }
    if (n.amountFen !== null && n.amountFen !== Number(po.amount_fen)) {
      db.run(
        "INSERT INTO payment_notify_logs (event_id, notify_type, out_trade_no, signature_ok, process_status, body_digest, processed_at) VALUES (?, ?, ?, 1, 'rejected', ?, datetime('now'))",
        [n.eventId, n.type, n.outTradeNo, digest(n.raw)],
      );
      return { http: 409, code: 40964, msg: '支付金额与订单金额不一致' };
    }
    db.run(
      "INSERT INTO payment_notify_logs (event_id, notify_type, out_trade_no, signature_ok, process_status, body_digest, processed_at) VALUES (?, ?, ?, 1, 'processed', ?, datetime('now'))",
      [n.eventId, n.type, n.outTradeNo, digest(n.raw)],
    );
    const st = String(po.status);
    if (st === 'created' || st === 'prepay') {
      db.run(
        "UPDATE payment_orders SET status = 'paid', transaction_id = ?, paid_at = ?, notify_raw_digest = ?, updated_at = datetime('now') WHERE id = ? AND status IN ('created','prepay')",
        [n.transactionId, nowStr(), digest(n.raw), Number(po.id)],
      );
      settlePaidOrder(db, Number(po.order_id));
    }
    return { http: 200, code: 0, msg: '' };
  });
}

function applyRefundNotify(db: DatabaseClient, n: NotifyInput): { http: number; code: number; msg: string; duplicated?: boolean } {
  return db.transaction(() => {
    const exists = db.get('SELECT id FROM payment_notify_logs WHERE event_id = ?', [n.eventId]);
    if (exists) return { http: 200, code: 0, msg: '', duplicated: true };
    db.run(
      "INSERT INTO payment_notify_logs (event_id, notify_type, out_trade_no, out_refund_no, signature_ok, process_status, body_digest, processed_at) VALUES (?, 'refund', ?, ?, 1, 'processed', ?, datetime('now'))",
      [n.eventId, n.outTradeNo, n.outRefundNo, digest(n.raw)],
    );
    if (n.outRefundNo) {
      db.run(
        "UPDATE payment_refunds SET status = 'success', refund_id = ?, success_at = ?, updated_at = datetime('now') WHERE out_refund_no = ? AND status IN ('created','processing')",
        [n.refundId, nowStr(), n.outRefundNo],
      );
    }
    return { http: 200, code: 0, msg: '' };
  });
}

function parseNotifyBody(body: Q, type: 'transaction' | 'refund'): NotifyInput {
  const resource = (body.resource && typeof body.resource === 'object' ? (body.resource as Row) : {}) as Row;
  const src = Object.keys(resource).length && resource.ciphertext === undefined ? resource : body;
  const amountObj = (src.amount && typeof src.amount === 'object' ? (src.amount as Row) : {}) as Row;
  const amountRaw = src.amount_fen ?? body.amount_fen ?? amountObj.total ?? amountObj.refund ?? amountObj.payer_total;
  return {
    eventId: str(body.id || body.event_id || src.event_id) || digest(JSON.stringify(body)),
    outTradeNo: str(src.out_trade_no || body.out_trade_no),
    outRefundNo: str(src.out_refund_no || body.out_refund_no),
    amountFen: amountRaw === undefined || amountRaw === null || amountRaw === '' ? null : Number(amountRaw),
    transactionId: str(src.transaction_id || body.transaction_id),
    refundId: str(src.refund_id || body.refund_id),
    raw: JSON.stringify(body),
    type,
  };
}

export function registerPaymentRoutes(app: FastifyInstance, db: DatabaseClient): void {
  const guard = (perm: string) => ({ preHandler: requirePlatformPermission(db, perm) });

  app.get('/api/platform/payments/config', guard('settings:read'), async () => withData(merchantConfigView(db)));

  app.put<{ Body: Q }>('/api/platform/payments/config', guard('settings:write'), async (request, reply) => {
    const actor = request.platformActor!;
    if (actor.roleCode !== 'super_admin' && !actor.permissions.includes('*')) {
      return reply.code(403).send(fail(40302, '仅超级管理员可修改支付配置'));
    }
    const b = request.body || {};
    for (const k of Object.keys(b)) {
      if (SECRET_KEYS.some((s) => k.toLowerCase().includes(s))) {
        return reply.code(400).send(fail(40001, '密钥类字段不得通过接口写入，请使用环境变量配置'));
      }
    }
    const c = ensureMerchantConfig(db);
    const mode = b.mode === undefined ? String(c.mode) : str(b.mode);
    if (!['mock', 'sandbox', 'live'].includes(mode)) return reply.code(400).send(fail(40001, 'mode 须为 mock / sandbox / live'));
    db.run(
      `UPDATE payment_merchant_configs SET mch_id = ?, appid = ?, serial_no = ?, platform_serial_no = ?, notify_url = ?, refund_notify_url = ?, mode = ?, enabled = ?, updated_by = ?, updated_at = datetime('now') WHERE id = ?`,
      [
        b.mch_id === undefined ? c.mch_id : str(b.mch_id),
        b.appid === undefined ? c.appid : str(b.appid),
        b.serial_no === undefined ? c.serial_no : str(b.serial_no),
        b.platform_serial_no === undefined ? c.platform_serial_no : str(b.platform_serial_no),
        b.notify_url === undefined ? c.notify_url : str(b.notify_url),
        b.refund_notify_url === undefined ? c.refund_notify_url : str(b.refund_notify_url),
        mode,
        b.enabled === undefined ? c.enabled : b.enabled ? 1 : 0,
        actor.userId,
        Number(c.id),
      ] as never,
    );
    return withData(merchantConfigView(db));
  });

  app.post<{ Body: Q }>('/api/payments/orders', { preHandler: requireAuth }, async (request, reply) => {
    const orderId = num((request.body || {}).order_id);
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    if (Number(order.buyer_id) !== Number(request.authUser!.userId)) return reply.code(403).send(fail(40303, '只能为自己的订单创建支付单'));
    const mode = paymentMode(db);
    let po = db.get<Row>('SELECT * FROM payment_orders WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);
    if (!po) {
      const outTradeNo = 'PT' + String(order.order_sn);
      db.run(
        'INSERT INTO payment_orders (out_trade_no, order_id, order_sn, amount_fen, status, mode, prepay_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [outTradeNo, orderId, String(order.order_sn), payableAmountFen(order), Number(order.status) === 10 ? 'prepay' : 'paid', mode, 'prepay_' + crypto.randomBytes(6).toString('hex')],
      );
      po = db.get<Row>('SELECT * FROM payment_orders WHERE out_trade_no = ?', [outTradeNo]);
    }
    return withData({
      out_trade_no: po!.out_trade_no,
      mode,
      status: po!.status,
      pay_params: {
        timeStamp: String(Math.floor(Date.now() / 1000)),
        nonceStr: crypto.randomBytes(8).toString('hex'),
        package: 'prepay_id=' + String(po!.prepay_id || 'mock_prepay'),
        signType: 'RSA',
        paySign: mode === 'mock' ? 'MOCK_SIGN' : '',
      },
    });
  });

  // 本地演示专用：显式模拟支付成功。MOCK_SIGN 只是占位签名，不能当作微信支付成功。
  app.post<{ Body: Q }>('/api/payments/mock/pay', { preHandler: requireAuth }, async (request, reply) => {
    if (process.env.NODE_ENV === 'production') return reply.code(409).send(fail(40963, '生产环境禁止 mock 支付'));
    if (paymentMode(db) !== 'mock') return reply.code(409).send(fail(40963, '当前支付模式不支持该操作'));
    const orderId = num((request.body || {}).order_id);
    const order = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
    if (!order) return reply.code(404).send(fail(40404, '订单不存在'));
    if (Number(order.buyer_id) !== Number(request.authUser!.userId)) return reply.code(403).send(fail(40303, '只能支付自己的订单'));
    if (Number(order.status) === 50) return reply.code(409).send(fail(40901, '订单已取消'));
    if (Number(order.status) !== 10) {
      const paidPo = db.get<Row>('SELECT * FROM payment_orders WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);
      return withData({ order_id: orderId, status: Number(order.status), payment_status: String(paidPo?.status || 'paid'), idempotent: true });
    }
    let po = db.get<Row>('SELECT * FROM payment_orders WHERE order_id = ? ORDER BY id DESC LIMIT 1', [orderId]);
    if (!po) {
      const outTradeNo = 'PT' + String(order.order_sn);
      db.run(
        'INSERT INTO payment_orders (out_trade_no, order_id, order_sn, amount_fen, status, mode, prepay_id) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [outTradeNo, orderId, String(order.order_sn), payableAmountFen(order), 'prepay', 'mock', 'prepay_' + crypto.randomBytes(6).toString('hex')],
      );
      po = db.get<Row>('SELECT * FROM payment_orders WHERE out_trade_no = ?', [outTradeNo]);
    }
    const r = applyTransaction(db, {
      eventId: 'mock-pay-' + orderId,
      outTradeNo: String(po!.out_trade_no),
      outRefundNo: '',
      amountFen: Number(po!.amount_fen),
      transactionId: 'MOCKPAY' + orderId,
      refundId: '',
      raw: JSON.stringify({ source: 'mock_pay', order_id: orderId }),
      type: 'transaction',
    });
    if (r.code !== 0) return reply.code(r.http).send(fail(r.code, r.msg));
    const settled = db.get<Row>('SELECT * FROM orders WHERE id = ?', [orderId]);
    return withData({
      order_id: orderId,
      status: Number(settled?.status),
      paid_amount_fen: Number(settled?.paid_amount_fen),
      paid_at: String(settled?.paid_at || ''),
      out_trade_no: po!.out_trade_no,
      payment_status: 'paid',
      duplicated: !!r.duplicated,
    });
  });

  app.get<{ Params: { out_trade_no: string } }>('/api/payments/orders/:out_trade_no', { preHandler: requireAuth }, async (request, reply) => {
    const po = db.get<Row>('SELECT * FROM payment_orders WHERE out_trade_no = ?', [request.params.out_trade_no]);
    if (!po) return reply.code(404).send(fail(40404, '支付单不存在'));
    const { settlement_json: _s, ...view } = po;
    return withData(view);
  });

  const handleNotify = (type: 'transaction' | 'refund') => async (request: FastifyRequest<{ Body: Q }>, reply: FastifyReply) => {
    const body = (request.body || {}) as Q;
    const mode = paymentMode(db);
    const raw = (request as unknown as { rawBody?: string }).rawBody ?? JSON.stringify(body);
    if (mode === 'mock') {
      if (process.env.NODE_ENV === 'production') return wxFail(reply, 409, 40963, '生产环境禁止 mock 支付回调');
      const secret = process.env.PAYMENT_MOCK_NOTIFY_SECRET || '';
      if (!secret || header(request, 'x-mock-notify-secret') !== secret) return wxFail(reply, 401, 40105, '支付回调验签失败或时间戳超出 5 分钟');
    } else {
      if (!verifyLiveSignature(request, raw)) return wxFail(reply, 401, 40105, '支付回调验签失败或时间戳超出 5 分钟');
      const resource = body.resource && typeof body.resource === 'object' ? (body.resource as Row) : null;
      if (resource && resource.ciphertext) {
        const plain = decryptResource(resource);
        if (!plain) return wxFail(reply, 401, 40105, '支付回调验签失败或时间戳超出 5 分钟');
        body.resource = plain;
      }
    }
    const n = parseNotifyBody(body, type);
    if (!n.outTradeNo && type === 'transaction') return wxFail(reply, 400, 40001, '缺少 out_trade_no');
    const r = type === 'transaction' ? applyTransaction(db, n) : applyRefundNotify(db, n);
    if (r.code !== 0) return wxFail(reply, r.http, r.code, r.msg);
    return wxOk(reply, { duplicated: !!r.duplicated });
  };

  app.post<{ Body: Q }>('/api/payments/wechat/notify', handleNotify('transaction'));
  app.post<{ Body: Q }>('/api/payments/wechat/refund-notify', handleNotify('refund'));

  app.post<{ Body: Q }>('/api/platform/payments/mock/notify', guard('finance:write'), async (request, reply) => {
    if (process.env.NODE_ENV === 'production') return reply.code(409).send(fail(40963, '生产环境禁止 mock 支付回调'));
    if (paymentMode(db) !== 'mock') return reply.code(409).send(fail(40963, '当前支付模式不支持该操作'));
    const body = (request.body || {}) as Q;
    const n = parseNotifyBody(body, str(body.notify_type) === 'refund' ? 'refund' : 'transaction');
    if (n.type === 'transaction' && !n.outTradeNo) return reply.code(400).send(fail(40001, '缺少 out_trade_no'));
    const r = n.type === 'refund' ? applyRefundNotify(db, n) : applyTransaction(db, n);
    if (r.code !== 0) return reply.code(r.http).send(fail(r.code, r.msg));
    return withData({ code: 'SUCCESS', duplicated: !!r.duplicated });
  });

  app.get<{ Querystring: Q }>('/api/platform/payments/orders', guard('finance:read'), async (request) => {
    const list = db.all<Row>('SELECT id, out_trade_no, order_id, order_sn, transaction_id, amount_fen, status, mode, paid_at, created_at FROM payment_orders ORDER BY id DESC LIMIT 200');
    return withData({ list, total: list.length });
  });
  app.get('/api/platform/payments/refunds', guard('finance:read'), async () => {
    const list = db.all<Row>('SELECT * FROM payment_refunds ORDER BY id DESC LIMIT 200');
    return withData({ list, total: list.length });
  });

  app.post<{ Body: Q }>('/api/platform/payments/reconcile/import', guard('finance:write'), async (request, reply) => {
    const b = request.body || {};
    let rows: Row[] = Array.isArray(b.rows) ? (b.rows as Row[]) : [];
    if (!rows.length && typeof b.csv === 'string') {
      const lines = String(b.csv).split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
      const headerLine = lines.shift() || '';
      const cols = headerLine.split(',').map((c) => c.trim());
      rows = lines.map((line) => {
        const cells = line.split(',');
        const o: Row = {};
        cols.forEach((c, i) => (o[c] = (cells[i] || '').trim()));
        return o;
      });
    }
    if (!rows.length) return reply.code(400).send(fail(40001, '对账数据不能为空'));
    const billDate = str(b.bill_date);
    const billType = str(b.bill_type) || 'all';
    const result = db.transaction(() => {
      const batch = db.run(
        "INSERT INTO payment_reconcile_batches (bill_date, bill_type, source, mode, status, created_by) VALUES (?, ?, 'import', ?, 'done', ?)",
        [billDate, billType, paymentMode(db), request.platformActor?.userId ?? 0],
      );
      const batchId = batch.lastInsertRowid;
      const seen = new Set<string>();
      let matched = 0;
      let diff = 0;
      const add = (item: Row) => {
        db.run(
          `INSERT INTO payment_reconcile_items (batch_id, out_trade_no, transaction_id, out_refund_no, channel_amount_fen, channel_refund_fen, platform_amount_fen, platform_refund_fen, diff_type)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [
            batchId,
            str(item.out_trade_no),
            str(item.transaction_id),
            str(item.out_refund_no),
            num(item.channel_amount_fen),
            num(item.channel_refund_fen),
            num(item.platform_amount_fen),
            num(item.platform_refund_fen),
            str(item.diff_type),
          ],
        );
        if (item.diff_type === 'matched') matched += 1;
        else diff += 1;
      };
      for (const row of rows) {
        const outTradeNo = str(row.out_trade_no);
        seen.add(outTradeNo);
        const po = db.get<Row>('SELECT * FROM payment_orders WHERE out_trade_no = ?', [outTradeNo]);
        const channelAmount = num(row.amount_fen ?? row.channel_amount_fen ?? row.total_fen);
        const channelRefund = num(row.refund_amount_fen ?? row.channel_refund_fen);
        if (!po) {
          add({ ...row, out_trade_no: outTradeNo, channel_amount_fen: channelAmount, channel_refund_fen: channelRefund, diff_type: 'channel_only' });
          continue;
        }
        const refunds = Number(
          db.get<{ s: number }>("SELECT COALESCE(SUM(refund_amount_fen),0) AS s FROM payment_refunds WHERE out_trade_no = ? AND status = 'success'", [outTradeNo])?.s ?? 0,
        );
        let diffType = 'matched';
        if (channelAmount !== Number(po.amount_fen)) diffType = 'amount_mismatch';
        else if (channelRefund !== refunds) diffType = 'refund_mismatch';
        else if (str(row.status) && str(row.status) !== String(po.status) && !(str(row.status) === 'SUCCESS' && String(po.status) === 'paid')) diffType = 'status_mismatch';
        add({
          out_trade_no: outTradeNo,
          transaction_id: str(row.transaction_id || po.transaction_id),
          out_refund_no: str(row.out_refund_no),
          channel_amount_fen: channelAmount,
          channel_refund_fen: channelRefund,
          platform_amount_fen: Number(po.amount_fen),
          platform_refund_fen: refunds,
          diff_type: diffType,
        });
      }
      const platformRows = db.all<Row>("SELECT * FROM payment_orders WHERE status IN ('paid','refunded','partial_refunded')");
      for (const po of platformRows) {
        if (seen.has(String(po.out_trade_no))) continue;
        if (billDate && !String(po.paid_at || po.created_at).startsWith(billDate)) continue;
        add({
          out_trade_no: po.out_trade_no,
          transaction_id: po.transaction_id,
          platform_amount_fen: po.amount_fen,
          diff_type: 'platform_only',
        });
      }
      db.run('UPDATE payment_reconcile_batches SET total_count = ?, matched_count = ?, diff_count = ? WHERE id = ?', [
        matched + diff,
        matched,
        diff,
        batchId,
      ]);
      return db.get<Row>('SELECT * FROM payment_reconcile_batches WHERE id = ?', [batchId]);
    });
    return withData(result);
  });

  app.post('/api/platform/payments/reconcile/sync', guard('finance:write'), async (_request, reply) => {
    if (paymentMode(db) === 'mock') return reply.code(409).send(fail(40963, '当前为 mock 模式，请使用导入'));
    return reply.code(409).send(fail(40963, '尚未配置微信账单拉取，请使用导入'));
  });

  app.get<{ Querystring: Q }>('/api/platform/payments/reconcile/batches', guard('finance:read'), async () => {
    const list = db.all<Row>('SELECT * FROM payment_reconcile_batches ORDER BY id DESC LIMIT 200');
    return withData({ list, total: list.length });
  });

  app.get<{ Params: { id: string }; Querystring: Q }>('/api/platform/payments/reconcile/batches/:id/diffs', guard('finance:read'), async (request) => {
    const diffType = str(request.query.diff_type);
    const params: Array<string | number> = [num(request.params.id)];
    let sql = 'SELECT * FROM payment_reconcile_items WHERE batch_id = ?';
    if (diffType) {
      sql += ' AND diff_type = ?';
      params.push(diffType);
    } else {
      sql += " AND diff_type != 'matched'";
    }
    const list = db.all<Row>(sql + ' ORDER BY id', params);
    return withData({ list, total: list.length });
  });

  app.post<{ Params: { id: string }; Body: Q }>('/api/platform/payments/reconcile/items/:id/handle', guard('finance:write'), async (request, reply) => {
    const id = num(request.params.id);
    if (!db.get('SELECT id FROM payment_reconcile_items WHERE id = ?', [id])) return reply.code(404).send(fail(40404, '对账差异不存在'));
    db.run('UPDATE payment_reconcile_items SET handled = 1, handle_remark = ? WHERE id = ?', [str((request.body || {}).remark || (request.body || {}).handle_remark), id]);
    return withData(db.get<Row>('SELECT * FROM payment_reconcile_items WHERE id = ?', [id]));
  });
}
