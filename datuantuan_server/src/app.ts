import cors from '@fastify/cors';
import { assertSecureStartup } from './config.js';
import { bindAuthDb } from './services/auth-revocation.js';
import { rateLimitHook } from './middleware/rate-limit.js';
import { registerPaymentRoutes } from './routes/payments.js';
import { registerSettlementRoutes } from './routes/settlements.js';
import { unfreezeDue } from './services/wallet-freeze.js';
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
import { registerNoticeRoutes } from './routes/notices.js';
import { registerMemberRoutes } from './routes/members.js';
import { registerMembershipRoutes } from './routes/membership.js';
import { registerPointsMallRoutes } from './routes/points-mall.js';
import { registerFavoritesHistoryRoutes } from './routes/favorites-history.js';
import { registerPromoChannelRoutes } from './routes/promo-channel.js';
import { registerVoucherRoutes } from './routes/vouchers.js';
import { registerTrafficRoutes } from './routes/traffic.js';
import { registerInviteRoutes } from './routes/invite.js';
import { registerRedPacketRoutes } from './routes/red-packets.js';
import { registerOrderRoutes } from './routes/orders.js';
import { registerPcOpsRoutes } from './routes/pc-ops.js';
import { registerPcRemainingRoutes } from './routes/pc-remaining.js';
import { registerSupplierRoutes } from './routes/supplier.js';
import { registerSupplierDataCenterRoutes } from './routes/supplier-data-center.js';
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
  assertSecureStartup();
  const db = await DatabaseClient.open(options?.dbPath || config.dbPath);
  bindAuthDb(db);
  seedDatabase(db, config.categoriesJsonPath);

  const app = Fastify({
    logger:
      options?.logger === false
        ? false
        : {
            redact: {
              paths: [
                'req.headers.authorization',
                'req.headers["x-platform-token"]',
                'req.headers.accesstoken',
                'req.headers["ktt-token"]',
                '*.password',
                '*.api_v3_key',
                '*.private_key',
                '*.token',
              ],
              censor: '[REDACTED]',
            },
          },
    bodyLimit: 1024 * 1024,
  });
  const allowedOrigins = config.corsAllowedOrigins;
  await app.register(cors, {
    credentials: true,
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      cb(null, allowedOrigins.includes(origin));
    },
  });
  app.addHook('onSend', async (request, reply, payload) => {
    reply.header('X-Content-Type-Options', 'nosniff');
    reply.header('X-Frame-Options', 'DENY');
    reply.header('Referrer-Policy', 'no-referrer');
    const proto = String(request.headers['x-forwarded-proto'] || '');
    if (proto === 'https' || (request.raw.socket as { encrypted?: boolean }).encrypted) {
      reply.header('Strict-Transport-Security', 'max-age=15552000; includeSubDomains');
    }
    return payload;
  });
  app.addHook('preHandler', rateLimitHook);

  app.addContentTypeParser('application/json', { parseAs: 'string' }, (_req, body, done) => {
    const raw = typeof body === 'string' ? body.trim() : '';
    if (!raw) {
      done(null, {});
      return;
    }
    try {
      ( _req as unknown as { rawBody?: string }).rawBody = typeof body === 'string' ? body : '';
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
  registerNoticeRoutes(app, db);
  registerAuthRoutes(app, db);
  registerUploadRoutes(app, options?.uploadsDir || config.uploadsDir);
  registerAddressRoutes(app, db);
  registerCategoryRoutes(app, db);
  registerGoodsRoutes(app, db);
  registerActivityRoutes(app, db);
  registerOrderRoutes(app, db);
  registerMemberRoutes(app, db);
  registerMembershipRoutes(app, db);
  registerPointsMallRoutes(app, db);
  registerFavoritesHistoryRoutes(app, db);
  registerPromoChannelRoutes(app, db);
  registerVoucherRoutes(app, db);
  registerTrafficRoutes(app, db);
  registerInviteRoutes(app, db);
  registerRedPacketRoutes(app, db);
  registerFinanceRoutes(app, db);
  registerFollowRoutes(app, db);
  registerPcOpsRoutes(app, db);
  registerPcRemainingRoutes(app, db);
  registerSupplierRoutes(app, db);
  registerSupplierDataCenterRoutes(app, db);
  registerPlatformRoutes(app, db);
  registerPlatformOpsRoutes(app, db);
  registerPlatformCaptainRoutes(app, db);
  registerPlatformFinanceRoutes(app, db);
  registerResellRoutes(app, db);
  registerResellAftersaleRoutes(app, db);
  registerPaymentRoutes(app, db);
  registerSettlementRoutes(app, db);
  registerCaptainAdminRoutes(app, db);

  const timer = setInterval(() => {
    try {
      unfreezeDue(db);
    } catch (err) {
      app.log.error(err);
    }
  }, 5 * 60 * 1000);
  timer.unref();
  app.addHook('onClose', async () => {
    clearInterval(timer);
  });

  return { app, db };
}