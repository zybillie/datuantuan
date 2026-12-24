import type { FastifyInstance } from 'fastify';
import { config } from '../config.js';
import type { DatabaseClient } from '../db/database.js';
import { ok } from '../utils/response.js';

export function registerHealthRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get('/api/health', async () => {
    const pcCatCount = Number(
      db.get<{ c: number }>("SELECT COUNT(*) AS c FROM goods_categories WHERE source = 'pc'")?.c ?? 0,
    );
    const supplierCatCount = Number(
      db.get<{ c: number }>("SELECT COUNT(*) AS c FROM goods_categories WHERE source = 'supplier'")?.c ?? 0,
    );
    const goodsCount = Number(db.get<{ c: number }>('SELECT COUNT(*) AS c FROM goods WHERE status != 3')?.c ?? 0);
    return ok({
      service: 'datuantuan-server',
      status: 'up',
      timestamp: new Date().toISOString(),
      wxAppId: config.wxAppId,
      wxSecretConfigured: Boolean(config.wxAppSecret),
      counts: {
        pcCategories: pcCatCount,
        supplierCategories: supplierCatCount,
        goods: goodsCount,
      },
    });
  });
}
