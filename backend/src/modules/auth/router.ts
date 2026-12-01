import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { prisma } from '../../prisma.js'
import { ok, fail, asyncHandler } from '../../middlewares/error.js'

export const authRouter = Router()

authRouter.post(
  '/login',
  asyncHandler(async (req, res) => {
    const { username, password } = req.body as { username?: string; password?: string }
    if (!username || !password) {
      return fail(res, 400, '请输入账号和密码')
    }

    const admin = await prisma.admin.findUnique({ where: { username } })
    if (!admin || !bcrypt.compareSync(password, admin.passwordHash)) {
      return fail(res, 401, '账号或密码错误')
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET || 'dev-secret',
      { expiresIn: '7d' }
    )
    return ok(res, { token, username: admin.username })
  })
)
