import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { FastifyInstance } from 'fastify';
import { config } from '../config.js';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok } from '../utils/response.js';
import { parseMultipart } from '../utils/multipart.js';

const ALLOWED_MIME = new Set(['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']);
const ALLOWED_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif']);
const MAX_BYTES = 8 * 1024 * 1024;

function extFromName(filename: string, mimeType: string): string {
  const ext = path.extname(filename || '').toLowerCase();
  if (ALLOWED_EXT.has(ext)) return ext === '.jpeg' ? '.jpg' : ext;
  if (mimeType.includes('png')) return '.png';
  if (mimeType.includes('webp')) return '.webp';
  if (mimeType.includes('gif')) return '.gif';
  return '.jpg';
}

export function registerUploadRoutes(app: FastifyInstance): void {
  fs.mkdirSync(config.uploadDir, { recursive: true });

  app.addContentTypeParser(/^multipart\/form-data/i, { parseAs: 'buffer' }, (_req, body, done) => {
    done(null, body);
  });

  app.post('/api/upload/image', { preHandler: requireAuth }, async (request, reply) => {
    const contentType = String(request.headers['content-type'] || '');
    if (!/^multipart\/form-data/i.test(contentType)) {
      return reply.code(400).send(fail(40020, '请使用 multipart/form-data 上传图片'));
    }
    const raw = request.body;
    if (!Buffer.isBuffer(raw) || raw.length === 0) {
      return reply.code(400).send(fail(40021, '上传内容为空'));
    }

    let parsed;
    try {
      parsed = parseMultipart(raw, contentType);
    } catch {
      return reply.code(400).send(fail(40022, '无法解析上传表单'));
    }

    const file = parsed.files.find((item) => item.fieldName === 'file') || parsed.files[0];
    if (!file || file.data.length === 0) {
      return reply.code(400).send(fail(40023, '缺少表单字段 file'));
    }
    if (file.data.length > MAX_BYTES) {
      return reply.code(400).send(fail(40024, '图片大小不能超过 8MB'));
    }
    const mime = String(file.mimeType || '').toLowerCase();
    const ext = extFromName(file.filename, mime);
    if (mime && !ALLOWED_MIME.has(mime) && mime !== 'application/octet-stream') {
      return reply.code(400).send(fail(40025, '仅支持 jpg/png/webp/gif 图片'));
    }

    const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
    const absPath = path.join(config.uploadDir, filename);
    fs.writeFileSync(absPath, file.data);
    const url = `/api/uploads/${filename}`;
    return reply.code(201).send(ok({ url, filename, size: file.data.length, mimeType: mime || `image/${ext.slice(1)}` }));
  });

  app.get<{ Params: { filename: string } }>('/api/uploads/:filename', async (request, reply) => {
    const filename = path.basename(String(request.params.filename || ''));
    if (!filename || filename !== request.params.filename) {
      return reply.code(400).send(fail(40026, '非法文件名'));
    }
    const absPath = path.join(config.uploadDir, filename);
    if (!fs.existsSync(absPath)) {
      return reply.code(404).send(fail(40430, '图片不存在'));
    }
    const ext = path.extname(filename).toLowerCase();
    const mime =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : ext === '.gif' ? 'image/gif' : 'image/jpeg';
    reply.header('Content-Type', mime);
    reply.header('Cache-Control', 'public, max-age=86400');
    return reply.send(fs.readFileSync(absPath));
  });
}
