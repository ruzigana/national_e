const express = require('express')
const bcrypt = require('bcryptjs')
const { pool } = require('../db')

const router = express.Router()

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required.' })
    }

    const [rows] = await pool.query(
      `SELECT u.UserID, u.EmployeeID, u.UserName, u.Password,
              e.FirstName, e.LastName, e.Department, e.Position
       FROM mk_user u
       INNER JOIN mk_employees e ON e.EmployeeID = u.EmployeeID
       WHERE u.UserName = :username
       LIMIT 1`,
      { username }
    )

    const user = rows[0]
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    const isPasswordValid = await bcrypt.compare(password, user.Password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials.' })
    }

    req.session.user = {
      userId: user.UserID,
      employeeId: user.EmployeeID,
      username: user.UserName,
      name: `${user.FirstName} ${user.LastName}`,
      department: user.Department,
      position: user.Position,
    }

    return res.json({ message: 'Login successful.', user: req.session.user })
  } catch (error) {
    return res.status(500).json({ message: 'Login failed.', error: error.message })
  }
})

router.get('/me', (req, res) => {
  if (!req.session?.user) {
    return res.status(401).json({ message: 'Unauthorized.' })
  }
  return res.json({ user: req.session.user })
})

router.post('/logout', (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ message: 'Logout failed.' })
    }
    res.clearCookie('mk_sid')
    return res.json({ message: 'Logged out successfully.' })
  })
})

module.exports = router

