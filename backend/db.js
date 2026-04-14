const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER || 'myuser',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'mydatabase',
  password: process.env.DB_PASSWORD || 'mypassword',
  port: process.env.DB_PORT || 5432,
});

async function initDB() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS metadata (
      key VARCHAR(255) PRIMARY KEY,
      value JSONB
    );
  `);
  
  await pool.query(`
    CREATE TABLE IF NOT EXISTS training_data (
      id SERIAL PRIMARY KEY,
      features JSONB NOT NULL
    );
  `);
}

module.exports = {
  pool,
  initDB
};
