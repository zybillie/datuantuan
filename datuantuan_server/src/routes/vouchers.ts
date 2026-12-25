import crypto from 'node:crypto';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth, requireCaptain } from '../middleware/auth.js';
import { resolvePlatformActor } from '../middleware/platform-rbac.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

type Row = Record<string, unknown>;

function isPlatformOrAdmin(db: DatabaseClient, request: FastifyRequest): boolean {
  return (
    request.authUser?.role === 'admin' ||
    Boolean(request.authUser && resolvePlatformActor(db, request.authUser))
  );
}

function genVoucherCode(): string {
  return `VCH${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

function isExpired(expiresAt: string): boolean {
  if (!expiresAt) return false;
  const iso = expiresAt.includes('T') ? expiresAt : `${expiresAt.replace(' ', 'T')}Z`;
  const ms = Date.parse(iso);
  return Number.isFinite(ms) && Date.now() > ms;
}

function formatVoucher(row: Row) {
  const status =
    String(row.status) === 'unused' && isExpired(String(row.expires_at || ''))
      ? 'expired'
      : String(row.status || 'unused');
  return {
    id: Number(row.id),
    captain_id: Number(row.captain_id),
    user_id: Number(row.user_id || 0),
    holder_nickname: row.holder_nickname !== undefined ? String(row.holder_nickname || '') : undefined,
    code: String(row.code || ''),
    title: String(row.title || ''),
    voucher_type: String(row.voucher_type || 'exchange'),
    face_value_fen: Number(row.face_value_fen || 0),
    status,
    expires_at: String(row.expires_at || ''),
    verified_at: String(row.verified_at || ''),
    verified_by: Number(row.verified_by || 0),
    verified_by_name: String(row.verified_by_name || ''),
    remark: String(row.remark || ''),
    created_at: String(row.created_at || ''),
    updated_at: String(row.updated_at || ''),
  };
}

function formatVerifyLog(row: Row) {
  return {
    id: Number(row.id),
    voucher_id: Number(row.voucher_id),
    captain_id: Number(row.captain_id),
    user_id: Number(row.user_id || 0),
    code: String(row.code || ''),
    title: String(row.title || ''),
    operator_id: Number(row.operator_id),
    operator_name: String(row.operator_name || ''),
    remark: String(row.remark || ''),
    verified_at: String(row.verified_at || ''),
  };
}

export function registerVoucherRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // 1. 查询卡券列表（团长查已发/已核销卡券；买家查本人卡券）
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/vouchers',
    { preHandler: requireAuth },
    async (request) => {
      const uid = request.authUser!.userId;
      const role = String(request.authUser!.role || '').toLowerCase();
      const isAdmin = isPlatformOrAdmin(db, request);
      const { page, pageSize, offset } = parsePageParams(request.query);

      const where: string[] = [];
      const params: SqlValue[] = [];

      if (isAdmin) {
        const qCap = Number(request.query.captainId ?? request.query.captain_id);
        if (Number.isInteger(qCap) && qCap > 0) {
          where.push('v.captain_id = ?');
          params.push(qCap);
        }
      } else if (role === 'captain') {
        where.push('v.captain_id = ?');
        params.push(uid);
      } else {
        where.push('v.user_id = ?');
        params.push(uid);
      }

      if (request.query.status) {
        where.push('v.status = ?');
        params.push(String(request.query.status).trim());
      }
      if (request.query.keyword) {
        const kw = `%${String(request.query.keyword).trim()}%`;
        where.push('(v.code LIKE ? OR v.title LIKE ?)');
        params.push(kw, kw);
      }

      const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM voucher_codes v ${whereSql}`, params)?.c ?? 0,
      );
      const rows = db.all<Row>(
        `SELECT v.*, u.nickname AS holder_nickname
         FROM voucher_codes v
         LEFT JOIN users u ON u.id = v.user_id
         ${whereSql}
         ORDER BY v.id DESC
         LIMIT ? OFFSET ?`,
        [...params, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatVoucher) });
    },
  );

  // 2. 团长发券生成核销码
  app.post<{ Body: Record<string, unknown> }>(
    '/api/vouchers',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const body = request.body || {};
      const title = String(body.title || '').trim();
      if (!title || title.length > 80) {
        return reply.code(400).send(fail(40094, '卡券名称须为 1~80 字'));
      }
      const voucherType = String(body.voucherType ?? body.voucher_type ?? 'exchange').trim();
      if (!['exchange', 'discount', 'service'].includes(voucherType)) {
        return reply.code(400).send(fail(40095, '卡券类型仅支持 exchange / discount / service'));
      }
      const faceValueFen = Number(body.faceValueFen ?? body.face_value_fen ?? 0);
      if (!Number.isInteger(faceValueFen) || faceValueFen < 0 || faceValueFen > 100_000_000) {
        return reply.code(400).send(fail(40096, '卡券面值（分）须为非负整数'));
      }
      const userId = Number(body.userId ?? body.user_id ?? 0);
      if (userId !== 0 && (!Number.isInteger(userId) || userId < 0)) {
        return reply.code(400).send(fail(40097, '无效的领券用户 ID'));
      }
      const expiresAt = String(body.expiresAt ?? body.expires_at ?? '').trim().slice(0, 32);
      const remark = String(body.remark || '').trim().slice(0, 200);
      const code = genVoucherCode();

      const res = db.run(
        `INSERT INTO voucher_codes (captain_id, user_id, code, title, voucher_type, face_value_fen, status, expires_at, remark)
         VALUES (?, ?, ?, ?, ?, ?, 'unused', ?, ?)`,
        [uid, userId, code, title, voucherType, faceValueFen, expiresAt, remark],
      );
      const created = db.get<Row>('SELECT * FROM voucher_codes WHERE id = ?', [res.lastInsertRowid])!;
      return ok(formatVoucher(created));
    },
  );

  // 3. 团长单事务原子核销卡券（按码查券、校归属与有效期、防重复核销返 409、记核销人与时间）
  app.post<{ Body: Record<string, unknown> }>(
    '/api/vouchers/verify',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const body = request.body || {};
      const code = String(body.code || '').trim().toUpperCase();
      if (!code || code.length > 64) {
        return reply.code(400).send(fail(40098, '请提供有效的卡券核销码'));
      }
      const remark = String(body.remark || '').trim().slice(0, 200);

      const voucher = db.get<Row>('SELECT * FROM voucher_codes WHERE code = ?', [code]);
      if (!voucher) {
        return reply.code(404).send(fail(40485, '卡券核销码不存在'));
      }
      const ownerCaptainId = Number(voucher.captain_id);
      if (!isAdmin && ownerCaptainId !== uid) {
        return reply.code(403).send(fail(40385, '无权核销其他团长发放的卡券'));
      }
      if (String(voucher.status) === 'verified') {
        return reply.code(409).send(fail(40981, '该卡券已核销，请勿重复核销'));
      }
      if (String(voucher.status) !== 'unused') {
        return reply.code(409).send(fail(40982, '当前卡券状态不可核销'));
      }
      if (isExpired(String(voucher.expires_at || ''))) {
        db.run("UPDATE voucher_codes SET status = 'expired', updated_at = datetime('now') WHERE id = ? AND status = 'unused'", [
          Number(voucher.id),
        ]);
        return reply.code(409).send(fail(40983, '该卡券已过期，无法核销'));
      }

      const opRow = db.get<{ nickname: string }>('SELECT nickname FROM users WHERE id = ?', [uid]);
      const operatorName = String(opRow?.nickname || '团长');

      type VerifyRes =
        | { ok: true; voucher: ReturnType<typeof formatVoucher>; log: ReturnType<typeof formatVerifyLog> }
        | { ok: false; http: number; code: number; msg: string };

      const result = db.transaction<VerifyRes>(() => {
        const upd = db.run(
          `UPDATE voucher_codes
           SET status = 'verified',
               verified_at = datetime('now'),
               verified_by = ?,
               verified_by_name = ?,
               updated_at = datetime('now')
           WHERE id = ? AND captain_id = ? AND status = 'unused'`,
          [uid, operatorName, Number(voucher.id), ownerCaptainId],
        );
        if (upd.changes === 0) {
          return { ok: false, http: 409, code: 40981, msg: '该卡券已核销或状态已变更' };
        }
        const logRes = db.run(
          `INSERT INTO voucher_verify_logs (voucher_id, captain_id, user_id, code, title, operator_id, operator_name, remark, verified_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))`,
          [
            Number(voucher.id),
            ownerCaptainId,
            Number(voucher.user_id || 0),
            code,
            String(voucher.title || ''),
            uid,
            operatorName,
            remark,
          ],
        );
        const updatedVoucher = db.get<Row>('SELECT * FROM voucher_codes WHERE id = ?', [Number(voucher.id)])!;
        const createdLog = db.get<Row>('SELECT * FROM voucher_verify_logs WHERE id = ?', [logRes.lastInsertRowid])!;
        return {
          ok: true,
          voucher: formatVoucher(updatedVoucher),
          log: formatVerifyLog(createdLog),
        };
      });

      if (!result.ok) {
        return reply.code(result.http).send(fail(result.code, result.msg));
      }
      return ok({ voucher: result.voucher, log: result.log });
    },
  );

  // 4. 团长查询卡券核销记录
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/vouchers/logs',
    { preHandler: requireCaptain },
    async (request) => {
      const uid = request.authUser!.userId;
      const isAdmin = isPlatformOrAdmin(db, request);
      const qCap = Number(request.query.captainId ?? request.query.captain_id);
      const captainId = isAdmin && Number.isInteger(qCap) && qCap > 0 ? qCap : uid;
      const { page, pageSize, offset } = parsePageParams(request.query);

      const total = Number(
        db.get<{ c: number }>('SELECT COUNT(*) AS c FROM voucher_verify_logs WHERE captain_id = ?', [captainId])?.c ?? 0,
      );
      const rows = db.all<Row>(
        'SELECT * FROM voucher_verify_logs WHERE captain_id = ? ORDER BY id DESC LIMIT ? OFFSET ?',
        [captainId, pageSize, offset],
      );
      return ok({ page, pageSize, total, list: rows.map(formatVerifyLog) });
    },
  );
}
