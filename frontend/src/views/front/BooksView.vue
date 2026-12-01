<script setup lang="ts">
import { ref, onMounted } from 'vue'
import SiteHeader from '../../components/SiteHeader.vue'
import NoteCard from '../../components/NoteCard.vue'
import { booksApi, notesApi, type Book, type Note } from '../../api'

const keyword = ref('')
const books = ref<Book[]>([])
const activeBook = ref<Book | null>(null)
const bookNotes = ref<Note[]>([])
const noteKeyword = ref('')
const noteResults = ref<Note[] | null>(null)
const loading = ref(false)

async function loadBooks() {
  loading.value = true
  try {
    books.value = await booksApi.list(keyword.value.trim())
  } finally {
    loading.value = false
  }
}

async function selectBook(book: Book) {
  activeBook.value = book
  noteResults.value = null
  const detail = await booksApi.detail(book.id)
  bookNotes.value = detail.notes
}

async function searchNotes() {
  if (!noteKeyword.value.trim()) {
    noteResults.value = null
    return
  }
  const data = await notesApi.list({ keyword: noteKeyword.value.trim(), pageSize: 50 })
  noteResults.value = data.items
}

onMounted(loadBooks)
</script>

<template>
  <div class="min-h-screen bg-paper">
    <SiteHeader />
    <main class="mx-auto max-w-5xl px-4 py-10">
      <h1 class="text-2xl font-semibold text-ink">书籍分类</h1>
      <p class="mt-2 text-sm text-stone-500">按书翻看笔记，或搜索想读的内容。</p>

      <div class="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          v-model="keyword"
          @keyup.enter="loadBooks"
          placeholder="搜索书名或作者"
          class="flex-1 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button @click="loadBooks" class="rounded-lg bg-stone-800 px-5 py-2.5 text-sm text-white hover:bg-stone-700">搜索书籍</button>
      </div>

      <div class="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          v-model="noteKeyword"
          @keyup.enter="searchNotes"
          placeholder="搜索笔记内容"
          class="flex-1 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button @click="searchNotes" class="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm text-stone-700 hover:bg-stone-50">搜索笔记</button>
        <button v-if="noteResults" @click="noteKeyword = ''; noteResults = null" class="text-sm text-stone-500">清除</button>
      </div>

      <div v-if="noteResults" class="mt-8">
        <h2 class="mb-4 text-base font-medium text-ink">搜索结果（{{ noteResults.length }}）</h2>
        <div class="space-y-4">
          <NoteCard v-for="note in noteResults" :key="note.id" :note="note" />
        </div>
        <p v-if="noteResults.length === 0" class="rounded-xl border border-dashed border-stone-300 bg-white p-10 text-center text-sm text-stone-400">没有找到匹配的笔记</p>
      </div>

      <template v-else>
        <div v-if="loading" class="mt-8 h-40 animate-pulse rounded-xl border border-stone-200 bg-white" />
        <div v-else class="mt-8 grid gap-4 sm:grid-cols-2">
          <button
            v-for="book in books"
            :key="book.id"
            @click="selectBook(book)"
            class="rounded-xl border border-stone-200 bg-white p-5 text-left transition-colors hover:border-accent"
            :class="activeBook?.id === book.id ? 'border-accent bg-accent/5' : ''"
          >
            <h2 class="text-base font-semibold text-ink">{{ book.name }}</h2>
            <p class="mt-1.5 text-xs text-stone-500">{{ book.author }} · {{ book.category || '未分类' }}</p>
            <p class="mt-3 text-xs text-accent">{{ book._count?.notes ?? 0 }} 篇笔记 →</p>
          </button>
        </div>

        <div v-if="activeBook" class="mt-8">
          <h2 class="mb-4 text-base font-medium text-ink">《{{ activeBook.name }}》下的笔记</h2>
          <div class="space-y-4">
            <NoteCard v-for="note in bookNotes" :key="note.id" :note="note" />
          </div>
        </div>

        <p v-if="books.length === 0" class="mt-8 rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center text-sm text-stone-400">还没有书籍</p>
      </template>
    </main>
  </div>
</template>
