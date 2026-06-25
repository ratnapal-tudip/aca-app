/**
 * MySQL connection pool — mirrors the FastAPI pooling.MySQLConnectionPool.
 * Uses mysql2/promise for async/await support.
 */

const mysql = require("mysql2/promise");

// ---------- debug: verify env vars reach the container ----------
// const pw = process.env.MYSQL_PASSWORD || "";
// console.log("[db] MYSQL_HOST     =", process.env.MYSQL_HOST);
// console.log("[db] MYSQL_PORT     =", process.env.MYSQL_PORT);
// console.log("[db] MYSQL_USER     =", process.env.MYSQL_USER);
// console.log("[db] MYSQL_PASSWORD =", pw ? pw.slice(0, 2) + "***" + pw.slice(-1) : "(empty)");
// console.log("[db] MYSQL_DATABASE =", process.env.MYSQL_DATABASE);

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST,
  port: parseInt(process.env.MYSQL_PORT),
  user: process.env.MYSQL_USER,
  password: process.env.MYSQL_PASSWORD,
  database: process.env.MYSQL_DATABASE,
  connectionLimit: 5,           // same pool_size as FastAPI
  waitForConnections: true,
  queueLimit: 0,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = pool;
