import { Router } from 'express'
import { prisma } from '../../prisma.js'
import { ok, asyncHandler } from '../../middlewares/error.js'

export const statsRouter = Router()

statsRouter.get(
  '/',
  asyncHandler(async (_req, res) => {
    const [noteCount, bookCount, aggregates, recentNotes] = await Promise.all([
      prisma.note.count(),
      prisma.book.count(),
      prisma.note.aggregate({
        _sum: { views: true, likes: true, dislikes: true }
      }),
      prisma.note.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: { id: true, bookName: true, summary: true, createdAt: true }
      })
    ])

    return ok(res, {
      noteCount,
      bookCount,
      totalViews: aggregates._sum.views ?? 0,
      totalLikes: aggregates._sum.likes ?? 0,
      totalDislikes: aggregates._sum.dislikes ?? 0,
      recentNotes
    })
  })
)
