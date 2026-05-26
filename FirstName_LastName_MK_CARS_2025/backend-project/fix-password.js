require('dotenv').config()
const mysql = require('mysql2/promise')
const bcrypt = require('bcryptjs')

async function main() {
  const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME,
  })

  const hash = await bcrypt.hash('admin123', 10)
  const [result] = await pool.query(
    'UPDATE mk_user SET Password = ? WHERE UserName = ?',
    [hash, 'admin']
  )

  if (result.affectedRows === 0) {
    console.log('No admin user found. Run seed.sql first.')
  } else {
    console.log('Password updated for user: admin')
    console.log('Login with: admin / admin123')
  }

  await pool.end()
}

main().catch((err) => {
  console.error(err.message)
  process.exit(1)
})
