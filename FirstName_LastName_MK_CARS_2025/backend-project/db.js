const mysql = require('mysql2/promise')

function getEnv(name, fallback = undefined) {
  const val = process.env[name] ?? fallback
  if (val === undefined || val === '') {
    throw new Error(`Missing env var: ${name}`)
  }
  return val
}

const pool = mysql.createPool({
  host: getEnv('DB_HOST'),
  user: getEnv('DB_USER'),
  password: process.env.DB_PASSWORD ?? '',
  database: getEnv('DB_NAME'),
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
})

module.exports = { pool }

