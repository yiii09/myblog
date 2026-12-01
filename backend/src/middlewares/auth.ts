import type { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import { fail } from './error.js'

const secret = process.env.JWT_SECRET || 'dev-secret'

export function authRequired(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization
  if (!header?.startsWith('Bearer ')) {
    return fail(res, 401, '请先登录')
  }
  try {
    jwt.verify(header.slice(7), secret)
    return next()
  } catch {
    return fail(res, 401, '登录已过期，请重新登录')
  }
}
