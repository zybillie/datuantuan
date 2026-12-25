import crypto from 'node:crypto';

const SCRYPT_KEYLEN = 64;
const SCRYPT_OPTS: crypto.ScryptOptions = { N: 16384, r: 8, p: 1 };

/** 平台端演示账号默认密码（可用 PLATFORM_DEMO_PASSWORD 覆盖） */
export function platformDemoPassword(): string {
  const v = process.env.PLATFORM_DEMO_PASSWORD;
  return v && v.length > 0 ? v : 'admin123';
}

/** 生成 scrypt$<saltHex>$<hashHex> 格式的密码哈希（每账号随机盐） */
export function hashPlatformPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, SCRYPT_KEYLEN, SCRYPT_OPTS).toString('hex');
  return 'scrypt$' + salt + '$' + hash;
}

/** 常量时间校验密码；空哈希或格式非法一律视为不匹配 */
export function verifyPlatformPassword(password: string, stored: string | null | undefined): boolean {
  if (!stored || !password) return false;
  const parts = String(stored).split('$');
  if (parts.length !== 3 || parts[0] !== 'scrypt') return false;
  const [, salt, hex] = parts;
  let expected: Buffer;
  try {
    expected = Buffer.from(hex, 'hex');
  } catch {
    return false;
  }
  if (expected.length !== SCRYPT_KEYLEN) return false;
  const actual = crypto.scryptSync(password, salt, SCRYPT_KEYLEN, SCRYPT_OPTS);
  return crypto.timingSafeEqual(actual, expected);
}
