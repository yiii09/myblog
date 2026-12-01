<script setup lang="ts">
import { ref, onMounted } from 'vue'
import SiteHeader from '../../components/SiteHeader.vue'
import NoteCard from '../../components/NoteCard.vue'
import { notesApi, type Note } from '../../api'

const notes = ref<Note[]>([])
const total = ref(0)
const page = ref(1)
const pageSize = 8
const loading = ref(true)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const data = await notesApi.list({ page: page.value, pageSize })
    notes.value = data.items
    total.value = data.total
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载失败'
  } finally {
    loading.value = false
  }
}

function goPage(next: number) {
  page.value = next
  load()
}

onMounted(load)
</script>

<template>
  <div class="min-h-screen bg-paper">
    <SiteHeader />
    <main class="mx-auto max-w-5xl px-4 py-10">
      <div class="mb-8">
        <h1 class="text-2xl font-semibold text-ink">最近在读</h1>
        <p class="mt-2 text-sm text-stone-500">把读过的书，写成可以回头看的笔记。</p>
      </div>

      <p v-if="error" class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">{{ error }}</p>

      <div v-else-if="loading" class="space-y-4">
        <div v-for="i in 3" :key="i" class="h-32 animate-pulse rounded-xl border border-stone-200 bg-white" />
      </div>

      <template v-else>
        <div class="space-y-4">
          <NoteCard v-for="note in notes" :key="note.id" :note="note" />
        </div>
        <p v-if="notes.length === 0" class="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center text-sm text-stone-400">
          还没有笔记，等博主写下第一篇。
        </p>

        <div v-if="total > pageSize" class="mt-8 flex items-center justify-center gap-3 text-sm">
          <button
            @click="goPage(page - 1)"
            :disabled="page <= 1"
            class="rounded-md border border-stone-300 px-3 py-1.5 text-stone-600 disabled:opacity-40"
          >
            上一页
          </button>
          <span class="text-stone-500">{{ page }} / {{ Math.ceil(total / pageSize) }}</span>
          <button
            @click="goPage(page + 1)"
            :disabled="page >= Math.ceil(total / pageSize)"
            class="rounded-md border border-stone-300 px-3 py-1.5 text-stone-600 disabled:opacity-40"
          >
            下一页
          </button>
        </div>
      </template>
    </main>
  </div>
</template>
