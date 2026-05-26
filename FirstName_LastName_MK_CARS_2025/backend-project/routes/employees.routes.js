const express = require('express')
const { pool } = require('../db')
const { requireAuth } = require('../middleware/auth')
const { sanitizeEmployeePayload } = require('../utils/employee')

const router = express.Router()

router.use(requireAuth)

router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT e.EmployeeID, e.PostID, p.PostName, e.FirstName, e.LastName, e.Gender, e.DateOfBirth, e.Email,
              e.PhoneNumber, e.Position, e.HireDate, e.Salary, e.Status, e.Department, e.Address
       FROM mk_employees e
       LEFT JOIN mk_post p ON p.PostID = e.PostID
       ORDER BY e.EmployeeID DESC`
    )
    return res.json(rows)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch employees.', error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT EmployeeID, PostID, FirstName, LastName, Gender, DateOfBirth, Email,
              PhoneNumber, Position, HireDate, Salary, Status, Department, Address
       FROM mk_employees
       WHERE EmployeeID = :id
       LIMIT 1`,
      { id: req.params.id }
    )
    if (!rows[0]) {
      return res.status(404).json({ message: 'Employee not found.' })
    }
    return res.json(rows[0])
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch employee.', error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const data = sanitizeEmployeePayload(req.body)
    if (!data.FirstName || !data.LastName) {
      return res.status(400).json({ message: 'First name and last name are required.' })
    }
    const [result] = await pool.query(
      `INSERT INTO mk_employees
        (PostID, FirstName, LastName, Gender, DateOfBirth, Email, PhoneNumber, Position, HireDate, Salary, Status, Department, Address)
       VALUES
        (:PostID, :FirstName, :LastName, :Gender, :DateOfBirth, :Email, :PhoneNumber, :Position, :HireDate, :Salary, :Status, :Department, :Address)`,
      data
    )
    return res.status(201).json({ message: 'Employee created.', employeeId: result.insertId })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create employee.', error: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const id = req.params.id
    const data = { ...sanitizeEmployeePayload(req.body), id }
    if (!data.FirstName || !data.LastName) {
      return res.status(400).json({ message: 'First name and last name are required.' })
    }
    const [result] = await pool.query(
      `UPDATE mk_employees
       SET PostID=:PostID, FirstName=:FirstName, LastName=:LastName, Gender=:Gender, DateOfBirth=:DateOfBirth,
           Email=:Email, PhoneNumber=:PhoneNumber, Position=:Position, HireDate=:HireDate, Salary=:Salary,
           Status=:Status, Department=:Department, Address=:Address
       WHERE EmployeeID=:id`,
      data
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found.' })
    }
    return res.json({ message: 'Employee updated.' })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update employee.', error: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM mk_employees WHERE EmployeeID = :id', {
      id: req.params.id,
    })
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Employee not found.' })
    }
    return res.json({ message: 'Employee deleted.' })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete employee.', error: error.message })
  }
})

module.exports = router

