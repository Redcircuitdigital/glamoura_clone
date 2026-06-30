const { webcrypto } = require('crypto');

if (!globalThis.crypto && webcrypto) {
  globalThis.crypto = webcrypto;
}

const app = require('./app');
const { PORT, HOST } = require('./config/env');
const { connectDatabase } = require('./config/database');

async function startServer() {
  await connectDatabase();

  app.listen(PORT, HOST, () => {
    console.log(`🚀 NEXTEL API server running on http://localhost:${PORT}`);
    console.log(`📚 API documentation available at http://localhost:${PORT}/api`);
  });
}

startServer().catch((error) => {
  console.error(error);
  process.exit(1);
});
