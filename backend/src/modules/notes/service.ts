import { prisma } from '../../prisma.js'

export interface NoteInput {
  bookName: string
  author: string
  category?: string | null
  position?: string | null
  progress: number
  rating?: number | null
  summary: string
  content: string
}

export function normalizeInput(body: unknown): NoteInput | null {
  const b = body as Partial<NoteInput>
  if (!b.bookName?.trim() || !b.author?.trim() || !b.summary?.trim() || !b.content?.trim()) {
    return null
  }
  const progress = Number(b.progress ?? 0)
  const rating = b.rating == null || (b.rating as unknown) === '' ? null : Number(b.rating)
  return {
    bookName: b.bookName.trim(),
    author: b.author.trim(),
    category: b.category?.trim() || null,
    position: b.position?.trim() || null,
    progress: Number.isFinite(progress) ? Math.min(100, Math.max(0, progress)) : 0,
    rating: rating != null && Number.isFinite(rating) ? Math.min(5, Math.max(1, rating)) : null,
    summary: b.summary.trim(),
    content: b.content.trim()
  }
}

export async function ensureBook(input: NoteInput) {
  const existing = await prisma.book.findUnique({ where: { name: input.bookName } })
  if (existing) {
    return prisma.book.update({
      where: { id: existing.id },
      data: { author: input.author, category: input.category }
    })
  }
  return prisma.book.create({
    data: { name: input.bookName, author: input.author, category: input.category }
  })
}

export async function listNotes(options: {
  keyword?: string
  bookId?: number
  page: number
  pageSize: number
}) {
  const { keyword, bookId, page, pageSize } = options
  const where = {
    ...(bookId ? { bookId } : {}),
    ...(keyword
      ? {
          OR: [
            { bookName: { contains: keyword } },
            { author: { contains: keyword } },
            { summary: { contains: keyword } },
            { content: { contains: keyword } }
          ]
        }
      : {})
  }

  const [items, total] = await Promise.all([
    prisma.note.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize
    }),
    prisma.note.count({ where })
  ])

  return { items, total, page, pageSize }
}
