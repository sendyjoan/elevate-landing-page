import { Router } from 'express'
import { body, validationResult } from 'express-validator'
import { adminLimiter, loginLimiter } from '../middleware/rateLimiter.middleware.js'
import { authRequired, superadminRequired } from '../middleware/auth.middleware.js'

function validate(req, res, next) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
  next()
}

export function adminRoutes({ authController, bootcampController, contactController, enrollmentController, subscriberController, jwtSecret }) {
  const router = Router()
  const auth = authRequired(jwtSecret)

  router.post('/login', loginLimiter, (req, res) => authController.login(req, res))

  router.use(adminLimiter, auth)

  router.get('/stats', (req, res) => authController.getStats(req, res))

  router.get('/contacts', (req, res) => contactController.list(req, res))
  router.patch('/contacts/:id/read', (req, res) => contactController.markRead(req, res))
  router.delete('/contacts/:id', (req, res) => contactController.remove(req, res))

  router.get('/newsletter', (req, res) => subscriberController.list(req, res))
  router.patch('/newsletter/:id/toggle', (req, res) => subscriberController.toggle(req, res))
  router.delete('/newsletter/:id', (req, res) => subscriberController.remove(req, res))

  router.get('/enrollments', (req, res) => enrollmentController.list(req, res))

  router.get('/bootcamps', (req, res) => bootcampController.list(req, res))
  router.post('/bootcamps',
    [body('title').trim().isLength({ min: 3, max: 200 }), body('type').isIn(['Bootcamp', 'Online Course']), body('price').isFloat({ min: 0 })],
    validate,
    (req, res) => bootcampController.create(req, res)
  )
  router.put('/bootcamps/:id',
    [body('title').trim().isLength({ min: 3, max: 200 }), body('type').isIn(['Bootcamp', 'Online Course']), body('price').isFloat({ min: 0 })],
    validate,
    (req, res) => bootcampController.update(req, res)
  )
  router.delete('/bootcamps/:id', (req, res) => bootcampController.remove(req, res))

  router.get('/users', superadminRequired, (req, res) => authController.listUsers(req, res))
  router.post('/users', superadminRequired,
    [body('username').trim().isLength({ min: 3, max: 50 }).isAlphanumeric(), body('password').isLength({ min: 8 }), body('role').isIn(['superadmin', 'admin', 'editor'])],
    validate,
    (req, res) => authController.createUser(req, res)
  )
  router.patch('/users/:id/toggle', superadminRequired, (req, res) => authController.toggleUser(req, res))
  router.patch('/users/:id/password', superadminRequired,
    [body('password').isLength({ min: 8 })],
    validate,
    (req, res) => authController.changePassword(req, res)
  )
  router.delete('/users/:id', superadminRequired, (req, res) => authController.deleteUser(req, res))

  return router
}
