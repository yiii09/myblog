import { Router } from 'express'
import { prisma } from '../../prisma.js'
import { ok, asyncHandler, ApiError } from '../../middlewares/error.js'

export const booksRouter = Router()

booksRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const keyword = typeof req.query.keyword === 'string' ? req.query.keyword.trim() : undefined
    const books = await prisma.book.findMany({
      where: keyword
        ? { OR: [{ name: { contains: keyword } }, { author: { contains: keyword } }] }
        : undefined,
      include: { _count: { select: { notes: true } } },
      orderBy: { createdAt: 'desc' }
    })
    return ok(res, books)
  })
)

booksRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) throw new ApiError(400, '书籍 ID 无效')
    const book = await prisma.book.findUnique({
      where: { id },
      include: { notes: { orderBy: { createdAt: 'desc' } } }
    })
    if (!book) throw new ApiError(404, '书籍不存在')
    return ok(res, book)
  })
)
