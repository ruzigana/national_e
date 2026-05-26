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

  const [users] = await pool.query(
    `SELECT u.UserID, u.UserName, u.Password, u.EmployeeID,
            e.FirstName, e.LastName
     FROM mk_user u
     LEFT JOIN mk_employees e ON e.EmployeeID = u.EmployeeID
     WHERE u.UserName = 'admin'`
  )

  console.log('Admin user row:', users[0] || 'NOT FOUND')

  if (users[0]) {
    const ok = await bcrypt.compare('admin123', users[0].Password)
    console.log('Password admin123 matches:', ok)
    if (!users[0].FirstName) {
      console.log('WARNING: No linked employee — INNER JOIN in login will fail.')
    }
  } else {
    console.log('Run fix-admin-password.sql or seed.sql to create admin user.')
  }

  const hash = await bcrypt.hash('admin123', 10)
  console.log('\nIf password does not match, run this SQL in phpMyAdmin:')
  console.log(`UPDATE mk_user SET Password='${hash}' WHERE UserName='admin';`)

  await pool.end()
}

main().catch((err) => {
  console.error('DB error:', err.message)
  process.exit(1)
})
