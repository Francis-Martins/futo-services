const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

async function addColumns() {
  try {
    await pool.query(`
      ALTER TABLE providers 
      ADD COLUMN IF NOT EXISTS profile_views INTEGER DEFAULT 0,
      ADD COLUMN IF NOT EXISTS whatsapp_contacts INTEGER DEFAULT 0;
    `);
    console.log('✅ Columns added successfully!');
  } catch (err) {
    console.error('❌ Error:', err.message);
  } finally {
    await pool.end();
  }
}

addColumns();