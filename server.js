require('dotenv').config();

const app = require('./app');
const pool = require('./config/database');

const port = Number(process.env.PORT) || 3000;

async function start() {
  await pool.query('SELECT 1');
  const server = app.listen(port, () => {
    console.log(`User Management System listening on http://localhost:${port}`);
  });

  const shutdown = () => {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

start().catch((error) => {
  console.error('Unable to connect to MySQL:', error.message);
  process.exitCode = 1;
});
