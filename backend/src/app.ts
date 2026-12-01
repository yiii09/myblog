import express from 'express'
import cors from 'cors'
import { authRouter } from './modules/auth/router.js'
import { notesRouter } from './modules/notes/router.js'
import { booksRouter } from './modules/books/router.js'
import { statsRouter } from './modules/stats/router.js'
import { errorHandler, ok } from './middlewares/error.js'

const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/health', (_req, res) => ok(res, { status: 'ok' }))
app.use('/api/auth', authRouter)
app.use('/api/notes', notesRouter)
app.use('/api/books', booksRouter)
app.use('/api/stats', statsRouter)

app.use(errorHandler)

export default app
