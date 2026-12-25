import type { FastifyInstance } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { ok } from '../utils/response.js';

/** 自有官方通知接口（替代原抓包假通知，未配置时返回空列表） */
export function registerNoticeRoutes(app: FastifyInstance, db: DatabaseClient): void {
  app.get('/api/notices/official', async () => {
    const row = db.get<{ value: string }>(
      "SELECT value FROM platform_settings WHERE key = 'official_notices_json'",
    );
    let list: Array<Record<string, unknown>> = [];
    if (row?.value) {
      try {
        const parsed = JSON.parse(row.value);
        if (Array.isArray(parsed)) list = parsed;
      } catch {
        list = [];
      }
    }
    return ok({
      brand: '大团团',
      total: list.length,
      unreadCount: list.filter((n) => !n.read).length,
      list,
    });
  });
}
