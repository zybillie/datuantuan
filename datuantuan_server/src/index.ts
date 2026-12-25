import { buildApp } from './app.js';
import { assertSecureStartup, config } from './config.js';

async function main() {
  assertSecureStartup();
  const { app, db } = await buildApp();
  const shutdown = async () => {
    await app.close();
    db.close();
    process.exit(0);
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  await app.listen({ host: config.host, port: config.port });
  app.log.info(`datuantuan-server listening on http://${config.host}:${config.port}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
