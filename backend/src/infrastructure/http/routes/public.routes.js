import { Router } from 'express'
import { body, validationResult } from 'express-validator'
import { publicLimiter } from '../middleware/rateLimiter.middleware.js'

function validate(req, res, next) {
  const errors = validationResult(req)
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })
  next()
}

export function publicRoutes({ bootcampController, contactController, enrollmentController, subscriberController }) {
  const router = Router()

  router.get('/bootcamps', (req, res) => bootcampController.getActive(req, res))

  router.post('/contact', publicLimiter,
    [body('name').trim().isLength({ min: 2, max: 100 }), body('email').isEmail().normalizeEmail(), body('message').trim().isLength({ min: 10, max: 2000 })],
    validate,
    (req, res) => contactController.submit(req, res)
  )

  router.post('/enrollment', publicLimiter,
    [body('name').trim().isLength({ min: 2, max: 100 }), body('email').isEmail().normalizeEmail(), body('phone').trim().isLength({ min: 5, max: 20 }), body('bootcamp_id').isInt({ min: 1 })],
    validate,
    (req, res) => enrollmentController.register(req, res)
  )

  router.post('/newsletter', publicLimiter,
    [body('email').isEmail().normalizeEmail()],
    validate,
    (req, res) => subscriberController.subscribe(req, res)
  )

  router.get('/health', (_, res) => res.json({ status: 'ok', service: 'evaluate-api' }))

  return router
}
