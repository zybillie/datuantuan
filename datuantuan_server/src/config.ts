import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const serverRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(serverRoot, '..');

export const config = {
  host: process.env.HOST || '127.0.0.1',
  port: Number(process.env.PORT || 18331),
  dbPath: path.resolve(serverRoot, process.env.DB_PATH || './var/datuantuan.sqlite'),
  uploadsDir: process.env.UPLOADS_DIR
    ? path.resolve(process.env.UPLOADS_DIR)
    : path.resolve(repoRoot, 'data/uploads'),
  categoriesJsonPath: path.resolve(repoRoot, 'data/goods-categories.json'),
  jwtSecret: process.env.JWT_SECRET || 'datuantuan-dev-jwt-secret-change-in-prod',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  wxAppId: process.env.WX_APPID || 'wxe46b7dae5491c7ee',
  // Strictly read from runtime environment variable; never log or return this value
  wxAppSecret: process.env.DATUANTUAN_WX_APPSECRET || '',
  allowDevLogin: process.env.ALLOW_DEV_LOGIN !== 'false',
};