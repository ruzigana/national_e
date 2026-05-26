require('dotenv').config()
const express = require('express')
const cors = require('cors')
const session = require('express-session')
const MySQLStoreFactory = require('express-mysql-session')
const { pool } = require('./db')
const authRoutes = require('./routes/auth.routes')
const employeeRoutes = require('./routes/employees.routes')
const postRoutes = require('./routes/posts.routes')

const app = express()
const port = process.env.PORT || 4000

const MySQLStore = MySQLStoreFactory(session)
const sessionStore = new MySQLStore(
  {
    createDatabaseTable: true,
    schema: {
      tableName: 'mk_sessions',
      columnNames: {
        session_id: 'session_id',
        expires: 'expires',
        data: 'data',
      },
    },
  },
  pool
)

app.use(
  cors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
)
app.use(express.json())
app.use(
  session({
    name: 'mk_sid',
    secret: process.env.SESSION_SECRET || 'change_this_secret',
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 * 8,
    },
  })
)

app.get('/', (_req, res) => {
  res.json({
    message: 'MK Cars HR API is running.',
    frontend: 'http://localhost:5173',
    health: '/api/health',
  })
})

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/api/auth', authRoutes)
app.use('/api/employees', employeeRoutes)
app.use('/api/posts', postRoutes)

app.listen(port, () => {
  console.log(`Backend running on http://localhost:${port}`)
})

