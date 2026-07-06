import jwt from 'jsonwebtoken'

export function authRequired(jwtSecret) {
  return (req, res, next) => {
    const header = req.headers.authorization
    if (!header?.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' })
    try {
      req.admin = jwt.verify(header.slice(7), jwtSecret)
      next()
    } catch {
      res.status(401).json({ error: 'Invalid or expired token' })
    }
  }
}

export function superadminRequired(req, res, next) {
  if (req.admin?.role !== 'superadmin') return res.status(403).json({ error: 'Forbidden: superadmin only' })
  next()
}
