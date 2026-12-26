import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireAuth } from '../middleware/auth.js';
import {
  querySupplierAftersales,
  querySupplierDataCenter,
  querySupplierGoods,
  querySupplierSales,
  querySupplierStats,
  querySupplierUnpaid,
  type SupplierDataFilters,
} from '../services/supplier-data-center.js';
import { fail, ok } from '../utils/response.js';

async function requireSupplierOnly(request: FastifyRequest, reply: FastifyReply, db: DatabaseClient): Promise<number | null> {
  await requireAuth(request, reply);
  if (reply.sent || !request.authUser) return null;
  const user = db.get<{ id: number; role: string; status: number }>(
    'SELECT id, role, status FROM users WHERE id = ?',
    [request.authUser.userId],
  );
  const jwtRole = String(request.authUser.role || '').trim().toLowerCase();
  const dbRole = String(user?.role || '').trim().toLowerCase();
  if (!user || Number(user.status) !== 1 || jwtRole !== 'supplier' || dbRole !== 'supplier') {
    reply.code(403).send(fail(40302, '仅供应商可查看自己的数据中心'));
    return null;
  }
  return Number(user.id);
}

function readQuery(request: FastifyRequest): SupplierDataFilters & { tab?: unknown } {
  return (request.query || {}) as SupplierDataFilters & { tab?: unknown };
}

export function registerSupplierDataCenterRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/stats', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierStats(db, supplierId, readQuery(request)));
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/data-center', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierDataCenter(db, supplierId, readQuery(request)));
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/data-center/sales', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierSales(db, supplierId, readQuery(request)));
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/data-center/goods', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierGoods(db, supplierId, readQuery(request)));
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/data-center/unpaid', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierUnpaid(db, supplierId, readQuery(request)));
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/data-center/unpay', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierUnpaid(db, supplierId, readQuery(request)));
  });

  app.get<{ Querystring: Record<string, unknown> }>('/api/supplier/data-center/aftersales', async (request, reply) => {
    const supplierId = await requireSupplierOnly(request, reply, db);
    if (!supplierId) return;
    return ok(querySupplierAftersales(db, supplierId, readQuery(request)));
  });
}
