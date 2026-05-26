function requireAuth(req, res, next) {
  if (!req.session?.user) {
    return res.status(401).json({ message: 'Unauthorized. Please login.' })
  }
  return next()
}

module.exports = { requireAuth }

