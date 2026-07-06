import rateLimit from 'express-rate-limit'

export const publicLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 })
export const adminLimiter  = rateLimit({ windowMs: 15 * 60 * 1000, max: 200 })
export const loginLimiter  = rateLimit({ windowMs: 15 * 60 * 1000, max: 10, message: { error: 'Too many login attempts.' } })
