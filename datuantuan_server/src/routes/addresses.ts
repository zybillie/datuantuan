import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { getOptionalAuthUser, requireAuth, requireCaptain } from '../middleware/auth.js';
import {
  DEFAULT_PICKUP_CATEGORY,
  resolvePickupCategoryForSave,
} from '../services/pickup-categories.js';
import { fail, ok } from '../utils/response.js';

function formatAddress(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    userId: Number(row.user_id),
    receiverName: String(row.receiver_name || ''),
    receiverPhone: String(row.receiver_phone || ''),
    province: String(row.province || ''),
    city: String(row.city || ''),
    district: String(row.district || ''),
    detailAddress: String(row.detail_address || ''),
    isDefault: Boolean(Number(row.is_default)),
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

function formatPickupPoint(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    captainId: Number(row.captain_id),
    name: String(row.name || ''),
    contactName: String(row.contact_name || ''),
    contactPhone: String(row.contact_phone || ''),
    province: String(row.province || ''),
    city: String(row.city || ''),
    district: String(row.district || ''),
    address: String(row.address || ''),
    businessHours: String(row.business_hours || ''),
    category: String(row.category || DEFAULT_PICKUP_CATEGORY),
    categoryName: String(row.category || DEFAULT_PICKUP_CATEGORY),
    status: Number(row.status ?? 1),
    createdAt: String(row.created_at || ''),
    updatedAt: String(row.updated_at || ''),
  };
}

function formatPublicPickupPoint(row: Record<string, unknown>) {
  return {
    id: Number(row.id),
    name: String(row.name || ''),
    contactName: String(row.contact_name || ''),
    contactPhone: String(row.contact_phone || ''),
    province: String(row.province || ''),
    city: String(row.city || ''),
    district: String(row.district || ''),
    address: String(row.address || ''),
    businessHours: String(row.business_hours || ''),
  };
}

function parseRequestedCaptainId(query: { captainId?: string; captain_id?: string }): {
  provided: boolean;
  captainId: number;
} {
  const raw = query.captainId ?? query.captain_id;
  if (raw === undefined || String(raw).trim() === '') {
    return { provided: false, captainId: 0 };
  }
  return { provided: true, captainId: Number(raw) };
}

function isCaptainRole(role: string | undefined): boolean {
  const normalized = String(role || '').trim().toLowerCase();
  return normalized === 'captain' || normalized === 'admin';
}

export function registerAddressRoutes(app: FastifyInstance, db: DatabaseClient): void {
  // ===== 收货地址 CRUD（按当前用户严格隔离） =====
  app.get('/api/addresses', { preHandler: requireAuth }, async (request) => {
    const userId = request.authUser!.userId;
    const rows = db.all<Record<string, unknown>>(
      'SELECT * FROM user_addresses WHERE user_id = ? ORDER BY is_default DESC, id DESC',
      [userId],
    );
    const list = rows.map(formatAddress);
    return ok({ total: list.length, list });
  });

  app.post<{ Body: Record<string, unknown> }>(
    '/api/addresses',
    { preHandler: requireAuth },
    async (request, reply) => {
      const userId = request.authUser!.userId;
      const b = request.body || {};
      const receiverName = String(b.receiverName ?? b.receiver_name ?? b.name ?? '').trim();
      const receiverPhone = String(b.receiverPhone ?? b.receiver_phone ?? b.phone ?? '').trim();
      const province = String(b.province ?? '').trim();
      const city = String(b.city ?? '').trim();
      const district = String(b.district ?? '').trim();
      const detailAddress = String(b.detailAddress ?? b.detail_address ?? b.address ?? '').trim();
      const wantDefault = Boolean(b.isDefault ?? b.is_default ?? false);

      if (!receiverName) {
        return reply.code(400).send(fail(40030, '收货人姓名不能为空'));
      }
      if (!receiverPhone) {
        return reply.code(400).send(fail(40031, '收货人手机号不能为空'));
      }
      if (!detailAddress) {
        return reply.code(400).send(fail(40032, '详细地址不能为空'));
      }

      const created = db.transaction(() => {
        const existingCount = Number(
          db.get<{ c: number }>('SELECT COUNT(*) AS c FROM user_addresses WHERE user_id = ?', [userId])?.c ?? 0,
        );
        const isDefault = wantDefault || existingCount === 0 ? 1 : 0;
        if (isDefault === 1) {
          db.run('UPDATE user_addresses SET is_default = 0 WHERE user_id = ?', [userId]);
        }
        const res = db.run(
          `INSERT INTO user_addresses
            (user_id, receiver_name, receiver_phone, province, city, district, detail_address, is_default)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [userId, receiverName, receiverPhone, province, city, district, detailAddress, isDefault],
        );
        return db.get<Record<string, unknown>>('SELECT * FROM user_addresses WHERE id = ?', [res.lastInsertRowid])!;
      });

      return reply.code(201).send(ok(formatAddress(created)));
    },
  );

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/addresses/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const userId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM user_addresses WHERE id = ? AND user_id = ?',
        [id, userId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40430, '收货地址不存在'));
      }

      const b = request.body || {};
      const receiverName =
        b.receiverName !== undefined || b.receiver_name !== undefined || b.name !== undefined
          ? String(b.receiverName ?? b.receiver_name ?? b.name ?? '').trim()
          : String(existing.receiver_name);
      const receiverPhone =
        b.receiverPhone !== undefined || b.receiver_phone !== undefined || b.phone !== undefined
          ? String(b.receiverPhone ?? b.receiver_phone ?? b.phone ?? '').trim()
          : String(existing.receiver_phone);
      const province = b.province !== undefined ? String(b.province).trim() : String(existing.province);
      const city = b.city !== undefined ? String(b.city).trim() : String(existing.city);
      const district = b.district !== undefined ? String(b.district).trim() : String(existing.district);
      const detailAddress =
        b.detailAddress !== undefined || b.detail_address !== undefined || b.address !== undefined
          ? String(b.detailAddress ?? b.detail_address ?? b.address ?? '').trim()
          : String(existing.detail_address);

      if (!receiverName || !receiverPhone || !detailAddress) {
        return reply.code(400).send(fail(40033, '收货人姓名、手机号与详细地址不能为空'));
      }

      const hasDefaultField = b.isDefault !== undefined || b.is_default !== undefined;
      const nextDefault = hasDefaultField
        ? Boolean(b.isDefault ?? b.is_default)
          ? 1
          : 0
        : Number(existing.is_default);

      const updated = db.transaction(() => {
        if (nextDefault === 1) {
          db.run('UPDATE user_addresses SET is_default = 0 WHERE user_id = ? AND id != ?', [userId, id]);
        }
        db.run(
          `UPDATE user_addresses
           SET receiver_name = ?, receiver_phone = ?, province = ?, city = ?, district = ?,
               detail_address = ?, is_default = ?, updated_at = datetime('now')
           WHERE id = ? AND user_id = ?`,
          [receiverName, receiverPhone, province, city, district, detailAddress, nextDefault, id, userId],
        );
        return db.get<Record<string, unknown>>('SELECT * FROM user_addresses WHERE id = ?', [id])!;
      });

      return ok(formatAddress(updated));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/addresses/:id',
    { preHandler: requireAuth },
    async (request, reply) => {
      const userId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM user_addresses WHERE id = ? AND user_id = ?',
        [id, userId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40430, '收货地址不存在'));
      }

      db.transaction(() => {
        db.run('DELETE FROM user_addresses WHERE id = ? AND user_id = ?', [id, userId]);
        if (Number(existing.is_default) === 1) {
          const fallback = db.get<{ id: number }>(
            'SELECT id FROM user_addresses WHERE user_id = ? ORDER BY id DESC LIMIT 1',
            [userId],
          );
          if (fallback) {
            db.run('UPDATE user_addresses SET is_default = 1 WHERE id = ?', [fallback.id]);
          }
        }
      });

      return ok({ id, deleted: true });
    },
  );

  // ===== 自提点 CRUD（按团长隔离） =====
  app.get<{ Querystring: { captainId?: string; captain_id?: string; status?: string } }>(
    '/api/pickup-points',
    async (request, reply) => {
      const optional = getOptionalAuthUser(request);
      if (optional.invalid) {
        return reply.code(401).send(fail(40102, '访问令牌无效或已过期'));
      }

      const requested = parseRequestedCaptainId(request.query);
      if (requested.provided && (!Number.isInteger(requested.captainId) || requested.captainId <= 0)) {
        return reply.code(400).send(fail(40037, 'captainId 不合法'));
      }

      const authUser = optional.user;
      if (authUser && isCaptainRole(authUser.role)) {
        const captainId = Number(authUser.userId);
        if (requested.provided && requested.captainId !== captainId) {
          return reply.code(403).send(fail(40301, '无权查看其他团长的自提点'));
        }

        const where: string[] = ['captain_id = ?'];
        const params: Array<number | string> = [captainId];
        if (request.query.status !== undefined && request.query.status !== '') {
          where.push('status = ?');
          params.push(Number(request.query.status));
        }

        const rows = db.all<Record<string, unknown>>(
          `SELECT * FROM pickup_points WHERE ${where.join(' AND ')} ORDER BY id DESC`,
          params,
        );
        const list = rows.map(formatPickupPoint);
        return ok({ captainId, total: list.length, list });
      }

      if (!requested.provided) {
        if (!authUser) {
          return reply.code(401).send(fail(40101, '未登录或缺少访问令牌'));
        }
        return reply.code(403).send(fail(40302, '无权限访问该管理接口'));
      }

      const rows = db.all<Record<string, unknown>>(
        'SELECT * FROM pickup_points WHERE captain_id = ? AND status = 1 ORDER BY id DESC',
        [requested.captainId],
      );
      const list = rows.map(formatPublicPickupPoint);
      return ok({ captainId: requested.captainId, total: list.length, list });
    },
  );

  app.post<{ Body: Record<string, unknown> }>(
    '/api/pickup-points',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const b = request.body || {};
      const name = String(b.name ?? '').trim();
      const contactName = String(b.contactName ?? b.contact_name ?? '').trim();
      const contactPhone = String(b.contactPhone ?? b.contact_phone ?? '').trim();
      const province = String(b.province ?? '').trim();
      const city = String(b.city ?? '').trim();
      const district = String(b.district ?? '').trim();
      const address = String(b.address ?? '').trim();
      const businessHours = String(b.businessHours ?? b.business_hours ?? '09:00-21:00').trim();
      const status = b.status !== undefined ? (Number(b.status) === 0 ? 0 : 1) : 1;

      if (!name) {
        return reply.code(400).send(fail(40034, '自提点名称不能为空'));
      }
      if (!address) {
        return reply.code(400).send(fail(40035, '自提点地址不能为空'));
      }

      const categoryRes = resolvePickupCategoryForSave(db, captainId, b);
      if ('error' in categoryRes) {
        return reply.code(categoryRes.status).send(categoryRes.error);
      }

      const res = db.run(
        `INSERT INTO pickup_points
          (captain_id, name, contact_name, contact_phone, province, city, district, address, business_hours, category, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          captainId,
          name,
          contactName,
          contactPhone,
          province,
          city,
          district,
          address,
          businessHours,
          categoryRes.name,
          status,
        ],
      );
      const created = db.get<Record<string, unknown>>('SELECT * FROM pickup_points WHERE id = ?', [res.lastInsertRowid])!;
      return reply.code(201).send(ok(formatPickupPoint(created)));
    },
  );

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/pickup-points/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const id = Number(request.params.id);
      const existing = db.get<Record<string, unknown>>(
        'SELECT * FROM pickup_points WHERE id = ? AND captain_id = ?',
        [id, captainId],
      );
      if (!existing) {
        return reply.code(404).send(fail(40431, '自提点不存在'));
      }

      const b = request.body || {};
      const name = b.name !== undefined ? String(b.name).trim() : String(existing.name);
      const address = b.address !== undefined ? String(b.address).trim() : String(existing.address);
      if (!name || !address) {
        return reply.code(400).send(fail(40036, '自提点名称和地址不能为空'));
      }

      const categoryRes = resolvePickupCategoryForSave(
        db,
        captainId,
        b,
        String(existing.category || DEFAULT_PICKUP_CATEGORY),
      );
      if ('error' in categoryRes) {
        return reply.code(categoryRes.status).send(categoryRes.error);
      }

      db.run(
        `UPDATE pickup_points
         SET name = ?, contact_name = ?, contact_phone = ?, province = ?, city = ?, district = ?,
             address = ?, business_hours = ?, category = ?, status = ?, updated_at = datetime('now')
         WHERE id = ? AND captain_id = ?`,
        [
          name,
          b.contactName !== undefined || b.contact_name !== undefined
            ? String(b.contactName ?? b.contact_name ?? '').trim()
            : String(existing.contact_name),
          b.contactPhone !== undefined || b.contact_phone !== undefined
            ? String(b.contactPhone ?? b.contact_phone ?? '').trim()
            : String(existing.contact_phone),
          b.province !== undefined ? String(b.province).trim() : String(existing.province),
          b.city !== undefined ? String(b.city).trim() : String(existing.city),
          b.district !== undefined ? String(b.district).trim() : String(existing.district),
          address,
          b.businessHours !== undefined || b.business_hours !== undefined
            ? String(b.businessHours ?? b.business_hours ?? '').trim()
            : String(existing.business_hours),
          categoryRes.name,
          b.status !== undefined ? (Number(b.status) === 0 ? 0 : 1) : Number(existing.status),
          id,
          captainId,
        ],
      );
      const updated = db.get<Record<string, unknown>>('SELECT * FROM pickup_points WHERE id = ?', [id])!;
      return ok(formatPickupPoint(updated));
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/pickup-points/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const id = Number(request.params.id);
      const res = db.run('DELETE FROM pickup_points WHERE id = ? AND captain_id = ?', [id, captainId]);
      if (res.changes === 0) {
        return reply.code(404).send(fail(40431, '自提点不存在'));
      }
      return ok({ id, deleted: true });
    },
  );
}