/**
 * This file is responsible for establishing a connection to the PostgreSQL database using the 'pg' library. It utilizes environment variables for configuration and handles SSL settings for secure connections.
 * The connection is established using a connection pool, which allows for efficient management of multiple database connections. The pool is configured with the connection string from the environment variables and SSL settings to ensure secure communication with the database.
 * Upon successful connection, a confirmation message is logged to the console. If there is an error during the connection process, an error message is logged instead.
 * The pool object is exported for use in other parts of the application, allowing for easy access to the database connection throughout the codebase.
 */


const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});
pool.connect()
  .then(() => console.log('✅ Neon connected successfully'))
  .catch(err => console.error('❌ Database connection error:', err));

module.exports = pool