import cors from '@fastify/cors';
import Fastify, { type FastifyInstance } from 'fastify';
import { config } from './config.js';
import { DatabaseClient } from './db/database.js';
import { seedDatabase } from './db/seed.js';
import { registerActivityRoutes } from './routes/activities.js';
import { registerAddressRoutes } from './routes/addresses.js';
import { registerAuthRoutes } from './routes/auth.js';
import { registerCategoryRoutes } from './routes/categories.js';
import { registerFinanceRoutes } from './routes/finance.js';
import { registerFollowRoutes } from './routes/follows.js';
import { registerGoodsRoutes } from './routes/goods.js';
import { registerHealthRoutes } from './routes/health.js';
import { registerMemberRoutes } from './routes/members.js';
import { registerOrderRoutes } from './routes/orders.js';
import { registerPcOpsRoutes } from './routes/pc-ops.js';
import { registerPcRemainingRoutes } from './routes/pc-remaining.js';
import { registerSupplierRoutes } from './routes/supplier.js';
import { registerUploadRoutes } from './routes/uploads.js';
import { registerCaptainAdminRoutes } from './routes/captain-admins.js';
import { registerPlatformRoutes } from './routes/platform.js';
import { registerPlatformCaptainRoutes } from './routes/platform-captains.js';
import { registerPlatformFinanceRoutes } from './routes/platform-finance.js';
import { registerPlatformOpsRoutes } from './routes/platform-ops.js';
import { registerResellRoutes } from './routes/resell.js';
import { registerResellAftersaleRoutes } from './routes/resell-aftersale.js';
import { fail } from './utils/response.js';

export interface AppContext {
  app: FastifyInstance;
  db: DatabaseClient;
}

export async function buildApp(options?: {
  dbPath?: string;
  uploadsDir?: string;
  logger?: boolean;
}): Promise<AppContext> {
  const db = await DatabaseClient.open(options?.dbPath || config.dbPath);
  seedDatabase(db, config.categoriesJsonPath);

  const app = Fastify({
    logger: options?.logger ?? true,
    bodyLimit: 8 * 1024 * 1024, // allow 5MB raw multipart + base64 JSON payloads
  });
  await app.register(cors, { origin: true, credentials: true });

  app.addContentTypeParser('application/json', { parseAs: 'string' }, (_req, body, done) => {
    const raw = typeof body === 'string' ? body.trim() : '';
    if (!raw) {
      done(null, {});
      return;
    }
    try {
      done(null, JSON.parse(raw));
    } catch (err) {
      const parseErr = err as Error & { statusCode?: number };
      parseErr.statusCode = 400;
      done(parseErr, undefined);
    }
  });

  app.setErrorHandler((err, _request, reply) => {
    app.log.error(err);
    const status = err.statusCode && err.statusCode >= 400 ? err.statusCode : 500;
    const rawMsg = err.message || '';
    const leaksDb = /SQLITE_|SqliteError|constraint failed|no such table|no such column|database is locked/i.test(rawMsg);
    let message = rawMsg || '服务端内部错误';
    if (status >= 500 || leaksDb) {
      message = status >= 500 ? '服务端内部错误' : '请求参数不合法';
    }
    reply.code(status).send(fail(status >= 500 ? 50000 : status * 100, message));
  });

  registerHealthRoutes(app, db);
  registerAuthRoutes(app, db);
  registerUploadRoutes(app, options?.uploadsDir || config.uploadsDir);
  registerAddressRoutes(app, db);
  registerCategoryRoutes(app, db);
  registerGoodsRoutes(app, db);
  registerActivityRoutes(app, db);
  registerOrderRoutes(app, db);
  registerMemberRoutes(app, db);
  registerFinanceRoutes(app, db);
  registerFollowRoutes(app, db);
  registerPcOpsRoutes(app, db);
  registerPcRemainingRoutes(app, db);
  registerSupplierRoutes(app, db);
  registerPlatformRoutes(app, db);
  registerPlatformOpsRoutes(app, db);
  registerPlatformCaptainRoutes(app, db);
  registerPlatformFinanceRoutes(app, db);
  registerResellRoutes(app, db);
  registerResellAftersaleRoutes(app, db);
  registerCaptainAdminRoutes(app, db);

  return { app, db };
}