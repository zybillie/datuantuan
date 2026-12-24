import type { FastifyInstance } from 'fastify';
import type { SqlValue } from 'sql.js';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok, parsePageParams } from '../utils/response.js';

function asText(value: unknown, fallback = ''): string {
  if (value === undefined || value === null) return fallback;
  return String(value).trim();
}

function pickField(body: Record<string, unknown>, keys: string[], fallback = ''): string {
  for (const key of keys) {
    if (body[key] !== undefined && body[key] !== null) return asText(body[key], fallback);
  }
  return fallback;
}

function parseStatus(raw: unknown, fallback = 1): number {
  if (raw === undefined || raw === null || raw === '') return fallback;
  if (raw === '可用自提点' || raw === '启用' || raw === true) return 1;
  if (raw === '作废自提点' || raw === '已作废' || raw === false) return 0;
  const n = Number(raw);
  if (n === 0 || n === 2) return 0;
  return 1;
}

function formatPickupPoint(row: Record<string, unknown>) {
  const status = Number(row.status) === 0 ? 0 : 1;
  return {
    ...row,
    id: Number(row.id),
    name: String(row.name || ''),
    location: String(row.location || ''),
    region: String(row.location || ''),
    address: String(row.address || ''),
    contactName: String(row.contact_name || ''),
    contact_name: String(row.contact_name || ''),
    contactPhone: String(row.contact_phone || ''),
    contact_phone: String(row.contact_phone || ''),
    leaderName: String(row.leader_name || ''),
    leader_name: String(row.leader_name || ''),
    category: String(row.category || '未分类'),
    imageUrl: String(row.image_url || ''),
    image_url: String(row.image_url || ''),
    salesFen: Number(row.sales_fen || 0),
    sales_fen: Number(row.sales_fen || 0),
    orderCount: Number(row.order_count || 0),
    order_count: Number(row.order_count || 0),
    status,
    statusText: status === 1 ? '可用自提点' : '作废自提点',
  };
}

export function registerPickupPointRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>(
    '/api/pickup-points',
    { preHandler: requireAuth },
    async (request) => {
      const userId = request.authUser!.userId;
      const { page, pageSize, offset } = parsePageParams(request.query);
      const where: string[] = ['captain_id = ?'];
      const params: SqlValue[] = [userId];

      if (request.query.status !== undefined && request.query.status !== '') {
        where.push('status = ?');
        params.push(parseStatus(request.query.status));
      }
      if (request.query.category) {
        where.push('category = ?');
        params.push(String(request.query.category).trim());
      }
      if (request.query.keyword) {
        where.push('(name LIKE ? OR address LIKE ? OR contact_name LIKE ? OR contact_phone LIKE ?)');
        const kw = `%${String(request.query.keyword).trim()}%`;
        params.push(kw, kw, kw, kw);
      }

      const whereSql = where.join(' AND ');
      const total = Number(
        db.get<{ c: number }>(`SELECT COUNT(*) AS c FROM pickup_points WHERE ${whereSql}`, params)?.c ?? 0,
      );
      const list = db
        .all<Record<string, unknown>>(
          `SELECT * FROM pickup_points WHERE ${whereSql} ORDER BY id DESC LIMIT ? OFFSET ?`,
          [...params, pageSize, offset],
        )
        .map(formatPickupPoint);
      return ok({ page, pageSize, total, list });
    },
  );

  app.get<{ Params: { id: string } }>(
    '/api/pickup-points/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const row = db.get<Record<string, unknown>>(
        'SELECT * FROM pickup_points WHERE id = ? AND captain_id = ?',
        [id, request.authUser!.userId],
      );
      if (!row) {
        return reply.code(404).send(fail(40440, '自提点不存在'));
      }
      return ok(formatPickupPoint(row));
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/pickup-points',
    { preHandler: requireAuth },
    async (request, reply) => {
      const b = request.body || {};
      const name = pickField(b, ['name']);
      const location = pickField(b, ['location', 'region']);
      const address = pickField(b, ['address']);
      if (!name) {
        return reply.code(400).send(fail(40040, '提货点名称不能为空'));
      }
      if (!address) {
        return reply.code(400).send(fail(40041, '详细地址不能为空'));
      }
      const res = db.run(
        `INSERT INTO pickup_points
          (captain_id, name, location, address, contact_name, contact_phone, leader_name, category, image_url, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          request.authUser!.userId,
          name,
          location,
          address,
          pickField(b, ['contactName', 'contact_name', 'contact']),
          pickField(b, ['contactPhone', 'contact_phone', 'phone']),
          pickField(b, ['leaderName', 'leader_name', 'leader', 'ownerName']),
          pickField(b, ['category'], '未分类') || '未分类',
          pickField(b, ['imageUrl', 'image_url', 'coverUrl', 'cover_url']),
          parseStatus(b.status, 1),
        ],
      );
      const created = db.get<Record<string, unknown>>('SELECT * FROM pickup_points WHERE id = ?', [res.lastInsertRowid]);
      return reply.code(201).send(ok(formatPickupPoint(created || {})));
    },
  );

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/pickup-points/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM pickup_points WHERE id = ? AND captain_id = ?',
        [id, request.authUser!.userId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40440, '自提点不存在'));
      }
      const b = request.body || {};
      const nextName = b.name !== undefined ? asText(b.name) : String(existing.name);
      if (!nextName) {
        return reply.code(400).send(fail(40040, '提货点名称不能为空'));
      }
      db.run(
        `UPDATE pickup_points SET
          name = ?, location = ?, address = ?, contact_name = ?, contact_phone = ?,
          leader_name = ?, category = ?, image_url = ?, status = ?, updated_at = datetime('now')
         WHERE id = ?`,
        [
          nextName,
          b.location !== undefined || b.region !== undefined
            ? pickField(b, ['location', 'region'])
            : String(existing.location || ''),
          b.address !== undefined ? asText(b.address) : String(existing.address || ''),
          b.contactName !== undefined || b.contact_name !== undefined || b.contact !== undefined
            ? pickField(b, ['contactName', 'contact_name', 'contact'])
            : String(existing.contact_name || ''),
          b.contactPhone !== undefined || b.contact_phone !== undefined || b.phone !== undefined
            ? pickField(b, ['contactPhone', 'contact_phone', 'phone'])
            : String(existing.contact_phone || ''),
          b.leaderName !== undefined || b.leader_name !== undefined || b.leader !== undefined || b.ownerName !== undefined
            ? pickField(b, ['leaderName', 'leader_name', 'leader', 'ownerName'])
            : String(existing.leader_name || ''),
          b.category !== undefined ? asText(b.category, '未分类') || '未分类' : String(existing.category || '未分类'),
          b.imageUrl !== undefined || b.image_url !== undefined || b.coverUrl !== undefined || b.cover_url !== undefined
            ? pickField(b, ['imageUrl', 'image_url', 'coverUrl', 'cover_url'])
            : String(existing.image_url || ''),
          b.status !== undefined ? parseStatus(b.status, Number(existing.status) === 0 ? 0 : 1) : Number(existing.status),
          id,
        ],
      );
      const updated = db.get<Record<string, unknown>>('SELECT * FROM pickup_points WHERE id = ?', [id]);
      return ok(formatPickupPoint(updated || {}));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/pickup-points/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM pickup_points WHERE id = ? AND captain_id = ?',
        [id, request.authUser!.userId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40440, '自提点不存在'));
      }
      db.run("UPDATE pickup_points SET status = 0, updated_at = datetime('now') WHERE id = ?", [id]);
      return ok({ id, deleted: true, status: 0 });
    },
  );
}
