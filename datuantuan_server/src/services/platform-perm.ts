import type { FastifyReply, FastifyRequest } from 'fastify';
import type { DatabaseClient } from '../db/database.js';
import { authenticatePlatform, hasPermission, resolvePlatformActor, type PlatformActor } from '../middleware/platform-rbac.js';
import { fail } from '../utils/response.js';

/** 平台鉴权：满足任一权限码即可 */
export async function platformActorFor(
  db: DatabaseClient,
  request: FastifyRequest,
  reply: FastifyReply,
  perms: string[],
): Promise<PlatformActor | null> {
  const auth = authenticatePlatform(db, request);
  if (!auth.ok) {
    reply.code(auth.status).send(fail(auth.code, auth.message));
    return null;
  }
  request.authUser = auth.user;
  const actor = resolvePlatformActor(db, auth.user);
  if (!actor) {
    reply.code(403).send(fail(40301, '无平台管理员权限'));
    return null;
  }
  if (!perms.some((p) => hasPermission(actor, p))) {
    reply.code(403).send(fail(40302, '当前平台角色（' + actor.roleName + '）缺少权限：' + perms.join(' 或 ')));
    return null;
  }
  request.platformActor = actor;
  return actor;
}
