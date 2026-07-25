const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});
console.log(process.env.DATABASE_URL);
pool.connect()
  .then(() => console.log('✅ Neon connected successfully'))
  .catch(err => console.error('❌ Database connection error:', err));

module.exports = pool