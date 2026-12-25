import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { FastifyInstance, FastifyRequest } from 'fastify';
import { requireAuth } from '../middleware/auth.js';
import { fail, ok } from '../utils/response.js';

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

const ALLOWED_MIME_TO_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
};

const EXT_TO_MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
};

function detectImageMime(buf: Buffer): string | null {
  if (buf.length < 4) return null;
  // JPEG: FF D8 FF
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  // GIF: GIF8
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x38) return 'image/gif';
  // WEBP: RIFF....WEBP
  if (
    buf.length >= 12 &&
    buf[0] === 0x52 &&
    buf[1] === 0x49 &&
    buf[2] === 0x46 &&
    buf[3] === 0x46 &&
    buf[8] === 0x57 &&
    buf[9] === 0x45 &&
    buf[10] === 0x42 &&
    buf[11] === 0x50
  ) {
    return 'image/webp';
  }
  return null;
}

interface ParsedMultipartFile {
  fieldName: string;
  filename: string;
  mimeType: string;
  buffer: Buffer;
}

function parseMultipartFile(rawBody: Buffer, contentType: string): ParsedMultipartFile | null {
  const boundaryMatch = contentType.match(/boundary=(?:"([^"]+)"|([^;\s]+))/i);
  if (!boundaryMatch) return null;
  const boundary = boundaryMatch[1] || boundaryMatch[2];
  const delimiter = Buffer.from(`--${boundary}`);
  const headerSep = Buffer.from('\r\n\r\n');

  let pos = rawBody.indexOf(delimiter);
  let fallbackFile: ParsedMultipartFile | null = null;

  while (pos !== -1) {
    const partStart = pos + delimiter.length;
    // End boundary "--"
    if (rawBody[partStart] === 0x2d && rawBody[partStart + 1] === 0x2d) break;
    const contentOffset =
      rawBody[partStart] === 0x0d && rawBody[partStart + 1] === 0x0a ? partStart + 2 : partStart;
    const nextPos = rawBody.indexOf(delimiter, contentOffset);
    if (nextPos === -1) break;

    const headerEnd = rawBody.indexOf(headerSep, contentOffset);
    if (headerEnd !== -1 && headerEnd < nextPos) {
      const headerText = rawBody.subarray(contentOffset, headerEnd).toString('utf8');
      const dispMatch = headerText.match(/content-disposition:\s*form-data;([^\r\n]+)/i);
      if (dispMatch) {
        const nameMatch = dispMatch[1].match(/name="([^"]+)"/i);
        const filenameMatch = dispMatch[1].match(/filename="([^"]*)"/i);
        const ctMatch = headerText.match(/content-type:\s*([^\r\n;]+)/i);
        if (filenameMatch) {
          let dataEnd = nextPos;
          if (dataEnd >= 2 && rawBody[dataEnd - 2] === 0x0d && rawBody[dataEnd - 1] === 0x0a) {
            dataEnd -= 2;
          }
          const parsed: ParsedMultipartFile = {
            fieldName: nameMatch ? nameMatch[1] : 'file',
            filename: filenameMatch[1] || 'upload.png',
            mimeType: ctMatch ? ctMatch[1].trim().toLowerCase() : '',
            buffer: rawBody.subarray(headerEnd + 4, dataEnd),
          };
          if (parsed.fieldName === 'file') return parsed;
          if (!fallbackFile) fallbackFile = parsed;
        }
      }
    }
    pos = nextPos;
  }

  return fallbackFile;
}

function buildPublicBaseUrl(request: FastifyRequest): string {
  const protoHeader = request.headers['x-forwarded-proto'];
  const proto = typeof protoHeader === 'string' && protoHeader.trim()
    ? protoHeader.split(',')[0].trim()
    : request.protocol || 'http';
  const hostHeader = request.headers['x-forwarded-host'] || request.headers.host;
  const host = typeof hostHeader === 'string' && hostHeader.trim()
    ? hostHeader.split(',')[0].trim()
    : '127.0.0.1:18331';
  return `${proto}://${host}`;
}

export function registerUploadRoutes(app: FastifyInstance, uploadsDir: string): void {
  fs.mkdirSync(uploadsDir, { recursive: true });

  // Support multipart/form-data as raw Buffer without external plugins
  app.addContentTypeParser('multipart/form-data', { parseAs: 'buffer' }, (_req, body, done) => {
    done(null, body);
  });

  app.post('/api/upload/image', { preHandler: requireAuth, bodyLimit: 8 * 1024 * 1024 }, async (request, reply) => {
    const contentType = String(request.headers['content-type'] || '').toLowerCase();
    let fileBuffer: Buffer | null = null;
    let declaredMime = '';
    let originalName = '';

    if (contentType.startsWith('multipart/form-data')) {
      const rawBuf = Buffer.isBuffer(request.body) ? request.body : Buffer.alloc(0);
      const parsed = parseMultipartFile(rawBuf, String(request.headers['content-type'] || ''));
      if (!parsed || parsed.buffer.length === 0) {
        return reply.code(400).send(fail(40020, '未找到上传的图片文件（字段名需为 file）'));
      }
      fileBuffer = parsed.buffer;
      declaredMime = parsed.mimeType;
      originalName = parsed.filename;
    } else {
      const body = (request.body || {}) as {
        dataUrl?: string;
        base64?: string;
        filename?: string;
        mimeType?: string;
      };
      const rawInput = String(body.dataUrl || body.base64 || '').trim();
      if (!rawInput) {
        return reply.code(400).send(fail(40020, '缺少图片数据（请传 multipart file 或 JSON dataUrl/base64）'));
      }
      originalName = String(body.filename || '');
      declaredMime = String(body.mimeType || '').trim().toLowerCase();

      let b64Payload = rawInput;
      const dataUrlMatch = rawInput.match(/^data:([^;]+);base64,(.+)$/is);
      if (dataUrlMatch) {
        declaredMime = dataUrlMatch[1].trim().toLowerCase();
        b64Payload = dataUrlMatch[2].replace(/\s+/g, '');
      } else {
        b64Payload = rawInput.replace(/\s+/g, '');
      }

      try {
        fileBuffer = Buffer.from(b64Payload, 'base64');
      } catch {
        return reply.code(400).send(fail(40021, '图片 Base64 数据解析失败'));
      }
    }

    if (!fileBuffer || fileBuffer.length === 0) {
      return reply.code(400).send(fail(40021, '上传的图片内容为空'));
    }
    if (fileBuffer.length > MAX_IMAGE_BYTES) {
      return reply.code(400).send(fail(40022, '图片大小不能超过 5MB'));
    }

    const detectedMime = detectImageMime(fileBuffer);
    if (declaredMime && !ALLOWED_MIME_TO_EXT[declaredMime]) {
      return reply.code(400).send(fail(40023, '仅支持 JPG/PNG/WEBP/GIF 图片格式'));
    }
    const finalMime = detectedMime || (ALLOWED_MIME_TO_EXT[declaredMime] ? declaredMime : '');
    if (!finalMime || !ALLOWED_MIME_TO_EXT[finalMime]) {
      return reply.code(400).send(fail(40023, '文件不是有效的 JPG/PNG/WEBP/GIF 图片'));
    }

    const ext = ALLOWED_MIME_TO_EXT[finalMime];
    const filename = `img_${Date.now()}_${crypto.randomBytes(6).toString('hex')}${ext}`;
    fs.mkdirSync(uploadsDir, { recursive: true });
    const targetPath = path.join(uploadsDir, filename);
    fs.writeFileSync(targetPath, fileBuffer);

    const url = `/uploads/${filename}`;
    const fullUrl = `${buildPublicBaseUrl(request)}${url}`;

    return reply.code(201).send(
      ok({
        url,
        fullUrl,
        filename,
        originalName,
        mimeType: finalMime,
        size: fileBuffer.length,
      }),
    );
  });

  app.get<{ Params: { filename: string } }>('/uploads/:filename', async (request, reply) => {
    const filename = String(request.params.filename || '');
    if (!/^[a-zA-Z0-9._-]+$/.test(filename) || filename.includes('..')) {
      return reply.code(400).send(fail(40024, '非法文件名'));
    }
    const filePath = path.join(uploadsDir, filename);
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
      return reply.code(404).send(fail(40424, '图片文件不存在'));
    }
    const ext = path.extname(filename).toLowerCase();
    const mimeType = EXT_TO_MIME[ext] || 'application/octet-stream';
    reply.header('Content-Type', mimeType);
    reply.header('Cache-Control', 'public, max-age=31536000, immutable');
    return reply.send(fs.readFileSync(filePath));
  });
}