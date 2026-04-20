const { Pool } = require("pg");
const config = require("../config");

const pool = process.env.DATABASE_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: {
        rejectUnauthorized: false,
      },
    })
  : new Pool({
      user: config.DB_USER,
      host: config.DB_HOST,
      database: config.DB_NAME,
      password: config.DB_PASSWORD,
      port: config.DB_PORT,
    });

    pool.connect()
  .then(() => console.log("✅ Database connected"))
  .catch(err => console.error("❌ Database error:", err));

module.exports = pool;