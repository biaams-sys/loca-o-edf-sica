const connection = require("mysql2/promise");

const pool = connection.createPool({
  host: process.env.DATABASE_URL,
  user: process.env.DATABASE_USER,
  password:process.DATABASE_PASSWORD,
  database: process.env.DATABASE,
});

module.exports = pool;