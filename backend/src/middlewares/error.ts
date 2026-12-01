import type { Request, Response, NextFunction, RequestHandler } from 'express'

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message)
  }
}

export function ok(res: Response, data: unknown = null, message = 'success') {
  return res.json({ code: 0, message, data })
}

export function fail(res: Response, status: number, message: string) {
  return res.status(status).json({ code: status, message, data: null })
}

export function asyncHandler(
  fn: (req: Request, res: Response) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(fn(req, res)).catch(next)
  }
}

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ApiError) {
    return fail(res, err.status, err.message)
  }
  console.error(err)
  return fail(res, 500, '服务器内部错误')
}
