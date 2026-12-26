import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { requireCaptain } from '../middleware/auth.js';
import {
  createPickupCategory,
  deletePickupCategory,
  listPickupCategories,
  replacePickupCategories,
  updatePickupCategory,
} from '../services/pickup-categories.js';
import { ok } from '../utils/response.js';

export function registerPickupCategoryRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get('/api/pickup-point-categories', { preHandler: requireCaptain }, async (request) => {
    const captainId = request.authUser!.userId;
    return ok(listPickupCategories(db, captainId));
  });

  app.post<{ Body: Record<string, unknown> }>(
    '/api/pickup-point-categories',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const b = request.body || {};
      const res = createPickupCategory(db, captainId, b.name ?? b.categoryName ?? b.category_name ?? b.category);
      if ('error' in res) return reply.code(res.status).send(res.error);
      return reply.code(201).send(ok(res.data));
    },
  );

  app.put<{ Body: Record<string, unknown> }>(
    '/api/pickup-point-categories',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const b = request.body || {};
      const rawList = b.names ?? b.list ?? b.categories ?? b.categoryNames ?? b.category_names;
      const res = replacePickupCategories(db, captainId, rawList);
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.put<{ Params: { id: string }; Body: Record<string, unknown> }>(
    '/api/pickup-point-categories/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const b = request.body || {};
      const res = updatePickupCategory(
        db,
        captainId,
        request.params.id,
        b.name ?? b.categoryName ?? b.category_name ?? b.category,
      );
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );

  app.delete<{ Params: { id: string } }>(
    '/api/pickup-point-categories/:id',
    { preHandler: requireCaptain },
    async (request, reply) => {
      const captainId = request.authUser!.userId;
      const res = deletePickupCategory(db, captainId, request.params.id);
      if ('error' in res) return reply.code(res.status).send(res.error);
      return ok(res.data);
    },
  );
}
