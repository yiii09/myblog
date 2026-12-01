import { Router } from 'express'
import { prisma } from '../../prisma.js'
import { authRequired } from '../../middlewares/auth.js'
import { ok, fail, asyncHandler, ApiError } from '../../middlewares/error.js'
import { normalizeInput, ensureBook, listNotes } from './service.js'

export const notesRouter = Router()

notesRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const keyword = typeof req.query.keyword === 'string' ? req.query.keyword.trim() : undefined
    const bookId = Number(req.query.bookId) || undefined
    const page = Math.max(1, Number(req.query.page) || 1)
    const pageSize = Math.min(50, Math.max(1, Number(req.query.pageSize) || 12))
    return ok(res, await listNotes({ keyword, bookId, page, pageSize }))
  })
)

notesRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) throw new ApiError(400, '笔记 ID 无效')

    const note = await prisma.note.findUnique({ where: { id } })
    if (!note) throw new ApiError(404, '笔记不存在')

    await prisma.note.update({ where: { id }, data: { views: { increment: 1 } } })
    return ok(res, { ...note, views: note.views + 1 })
  })
)

notesRouter.post(
  '/:id/like',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id)
    const note = await prisma.note.update({
      where: { id },
      data: { likes: { increment: 1 } }
    })
    return ok(res, { likes: note.likes, dislikes: note.dislikes })
  })
)

notesRouter.post(
  '/:id/dislike',
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id)
    const note = await prisma.note.update({
      where: { id },
      data: { dislikes: { increment: 1 } }
    })
    return ok(res, { likes: note.likes, dislikes: note.dislikes })
  })
)

notesRouter.post(
  '/',
  authRequired,
  asyncHandler(async (req, res) => {
    const input = normalizeInput(req.body)
    if (!input) return fail(res, 400, '书名、作者、摘要和正文为必填项')

    const book = await ensureBook(input)
    const note = await prisma.note.create({
      data: { ...input, bookId: book.id }
    })
    return ok(res, note, '笔记已创建')
  })
)

notesRouter.put(
  '/:id',
  authRequired,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) throw new ApiError(400, '笔记 ID 无效')

    const exists = await prisma.note.findUnique({ where: { id } })
    if (!exists) throw new ApiError(404, '笔记不存在')

    const input = normalizeInput(req.body)
    if (!input) return fail(res, 400, '书名、作者、摘要和正文为必填项')

    const book = await ensureBook(input)
    const note = await prisma.note.update({
      where: { id },
      data: { ...input, bookId: book.id }
    })
    return ok(res, note, '笔记已更新')
  })
)

notesRouter.delete(
  '/:id',
  authRequired,
  asyncHandler(async (req, res) => {
    const id = Number(req.params.id)
    if (!Number.isInteger(id)) throw new ApiError(400, '笔记 ID 无效')
    await prisma.note.delete({ where: { id } })
    return ok(res, null, '笔记已删除')
  })
)
