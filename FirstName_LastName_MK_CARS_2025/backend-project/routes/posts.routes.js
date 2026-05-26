const express = require('express')
const { pool } = require('../db')
const { requireAuth } = require('../middleware/auth')

const router = express.Router()

router.use(requireAuth)

router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT PostID, PostName FROM mk_post ORDER BY PostID ASC'
    )
    return res.json(rows)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch positions.', error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const postName = req.body.PostName?.trim()
    if (!postName) {
      return res.status(400).json({ message: 'Position name is required.' })
    }
    const [result] = await pool.query(
      'INSERT INTO mk_post (PostName) VALUES (:postName)',
      { postName }
    )
    return res.status(201).json({ message: 'Position created.', postId: result.insertId })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create position.', error: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const postName = req.body.PostName?.trim()
    if (!postName) {
      return res.status(400).json({ message: 'Position name is required.' })
    }
    const [result] = await pool.query(
      'UPDATE mk_post SET PostName = :postName WHERE PostID = :id',
      { postName, id: req.params.id }
    )
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Position not found.' })
    }
    return res.json({ message: 'Position updated.' })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update position.', error: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM mk_post WHERE PostID = :id', {
      id: req.params.id,
    })
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Position not found.' })
    }
    return res.json({ message: 'Position deleted.' })
  } catch (error) {
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(400).json({
        message: 'Cannot delete position. It is assigned to one or more employees.',
      })
    }
    return res.status(500).json({ message: 'Failed to delete position.', error: error.message })
  }
})

module.exports = router
