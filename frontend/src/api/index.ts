import { request } from './request'

export interface Note {
  id: number
  bookId: number
  bookName: string
  author: string
  category: string | null
  position: string | null
  progress: number
  rating: number | null
  summary: string
  content: string
  likes: number
  dislikes: number
  views: number
  createdAt: string
  updatedAt: string
}

export interface NoteListResult {
  items: Note[]
  total: number
  page: number
  pageSize: number
}

export interface Book {
  id: number
  name: string
  author: string
  category: string | null
  intro: string | null
  _count?: { notes: number }
}

export interface Stats {
  noteCount: number
  bookCount: number
  totalViews: number
  totalLikes: number
  totalDislikes: number
  recentNotes: Array<Pick<Note, 'id' | 'bookName' | 'summary' | 'createdAt'>>
}

export interface NotePayload {
  bookName: string
  author: string
  category?: string | null
  position?: string | null
  progress: number
  rating?: number | null
  summary: string
  content: string
}

export const notesApi = {
  list: (params: { keyword?: string; bookId?: number; page?: number; pageSize?: number } = {}) => {
    const query = new URLSearchParams()
    if (params.keyword) query.set('keyword', params.keyword)
    if (params.bookId) query.set('bookId', String(params.bookId))
    if (params.page) query.set('page', String(params.page))
    if (params.pageSize) query.set('pageSize', String(params.pageSize))
    const qs = query.toString()
    return request<NoteListResult>(`/notes${qs ? `?${qs}` : ''}`)
  },
  detail: (id: number) => request<Note>(`/notes/${id}`),
  like: (id: number) => request<Pick<Note, 'likes' | 'dislikes'>>(`/notes/${id}/like`, { method: 'POST' }),
  dislike: (id: number) => request<Pick<Note, 'likes' | 'dislikes'>>(`/notes/${id}/dislike`, { method: 'POST' }),
  create: (payload: NotePayload) =>
    request<Note>('/notes', { method: 'POST', body: JSON.stringify(payload) }),
  update: (id: number, payload: NotePayload) =>
    request<Note>(`/notes/${id}`, { method: 'PUT', body: JSON.stringify(payload) }),
  remove: (id: number) => request<null>(`/notes/${id}`, { method: 'DELETE' })
}

export const booksApi = {
  list: (keyword = '') => request<Book[]>(`/books${keyword ? `?keyword=${encodeURIComponent(keyword)}` : ''}`),
  detail: (id: number) => request<Book & { notes: Note[] }>(`/books/${id}`)
}

export const statsApi = {
  get: () => request<Stats>('/stats')
}

export const authApi = {
  login: (username: string, password: string) =>
    request<{ token: string; username: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password })
    })
}
