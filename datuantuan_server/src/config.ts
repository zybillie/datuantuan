import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(serverRoot, '..');

export const DEFAULT_JWT_SECRET = 'datuantuan-dev-jwt-secret-change-in-prod';

function envInt(name: string, fallback: number): number {
  const raw = process.env[name];
  if (raw === undefined || raw === '') return fallback;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

export const config = {
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 18331),
  dbPath: path.resolve(serverRoot, process.env.DB_PATH || './var/datuantuan.sqlite'),
  uploadsDir: process.env.UPLOADS_DIR
    ? path.resolve(process.env.UPLOADS_DIR)
    : path.resolve(repoRoot, 'data/uploads'),
  categoriesJsonPath: path.resolve(repoRoot, 'data/goods-categories.json'),
  get jwtSecret(): string {
    return process.env.JWT_SECRET || DEFAULT_JWT_SECRET;
  },
  // 团长/小程序 JWT 默认有效期缩短为 2 天（可用 JWT_EXPIRES_IN 覆盖）
  get jwtExpiresIn(): string {
    return process.env.JWT_EXPIRES_IN || '2d';
  },
  wxAppId: process.env.WX_APPID || 'wxe46b7dae5491c7ee',
  // Strictly read from runtime environment variable; never log or return this value
  get wxAppSecret(): string {
    return process.env.DATUANTUAN_WX_APPSECRET || '';
  },
  /** 开发登录默认关闭，仅 ALLOW_DEV_LOGIN=true 显式开启 */
  get allowDevLogin(): boolean {
    return process.env.ALLOW_DEV_LOGIN === 'true';
  },
  /** 平台免密 quick 登录默认关闭 */
  get allowPlatformQuickLogin(): boolean {
    return process.env.ALLOW_PLATFORM_QUICK_LOGIN === 'true' || process.env.PLATFORM_ALLOW_QUICK_LOGIN === 'true';
  },
  get isProduction(): boolean {
    return process.env.NODE_ENV === 'production';
  },
  /** 平台会话有效期，默认 12 小时 */
  get platformSessionTtlSeconds(): number {
    return envInt('PLATFORM_SESSION_TTL_HOURS', 12) * 3600;
  },
  rateLimit: {
    get disabled(): boolean {
      return process.env.RATE_LIMIT_DISABLED === 'true';
    },
    get loginPerMin(): number {
      return envInt('RATE_LIMIT_LOGIN_PER_MIN', 5);
    },
    get devLoginPerMin(): number {
      return envInt('RATE_LIMIT_DEV_LOGIN_PER_MIN', 20);
    },
    get withdrawPerMin(): number {
      return envInt('RATE_LIMIT_WITHDRAW_PER_MIN', 5);
    },
    get notifyPerMin(): number {
      return envInt('RATE_LIMIT_NOTIFY_PER_MIN', 300);
    },
  },
  get corsAllowedOrigins(): string[] {
    const raw = process.env.CORS_ALLOWED_ORIGINS;
    if (raw && raw.trim()) return raw.split(',').map((s) => s.trim()).filter(Boolean);
    return [
      'https://pf.ntmanong.cn',
      'http://localhost:18330',
      'http://127.0.0.1:18330',
      'http://localhost:5173',
      'http://127.0.0.1:5173',
    ];
  },
};

/** 生产启动自检：JWT_SECRET 缺失或为默认弱密钥时拒绝启动 */
export function assertSecureStartup(): void {
  const secret = process.env.JWT_SECRET || '';
  const weak = !secret || secret === DEFAULT_JWT_SECRET || secret.length < 16;
  if (!weak) return;
  if (config.isProduction) {
    throw new Error('生产环境必须配置强随机 JWT_SECRET（不得为空或默认弱密钥），拒绝启动');
  }
  console.warn('[security] JWT_SECRET 未配置或为默认弱密钥，仅允许非生产环境使用');
}
