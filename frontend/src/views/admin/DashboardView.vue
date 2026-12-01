<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { statsApi, type Stats } from '../../api'

const stats = ref<Stats | null>(null)

onMounted(async () => {
  stats.value = await statsApi.get()
})

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('zh-CN')
}
</script>

<template>
  <div>
    <h1 class="text-2xl font-semibold text-ink">仪表盘</h1>
    <p class="mt-2 text-sm text-stone-500">站点内容概览</p>

    <div class="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div class="rounded-xl border border-stone-200 bg-white p-5">
        <p class="text-xs text-stone-500">笔记数量</p>
        <p class="mt-2 text-3xl font-semibold text-ink">{{ stats?.noteCount ?? '—' }}</p>
      </div>
      <div class="rounded-xl border border-stone-200 bg-white p-5">
        <p class="text-xs text-stone-500">书籍数量</p>
        <p class="mt-2 text-3xl font-semibold text-ink">{{ stats?.bookCount ?? '—' }}</p>
      </div>
      <div class="rounded-xl border border-stone-200 bg-white p-5">
        <p class="text-xs text-stone-500">总浏览量</p>
        <p class="mt-2 text-3xl font-semibold text-ink">{{ stats?.totalViews ?? '—' }}</p>
      </div>
      <div class="rounded-xl border border-stone-200 bg-white p-5">
        <p class="text-xs text-stone-500">总点赞</p>
        <p class="mt-2 text-3xl font-semibold text-ink">{{ stats?.totalLikes ?? '—' }}</p>
      </div>
    </div>

    <div class="mt-8 rounded-xl border border-stone-200 bg-white p-6">
      <div class="flex items-center justify-between">
        <h2 class="text-base font-medium text-ink">最近笔记</h2>
        <router-link :to="{ name: 'admin-notes' }" class="text-sm text-accent">管理全部笔记 →</router-link>
      </div>
      <ul class="mt-4 divide-y divide-stone-100">
        <li v-for="note in stats?.recentNotes ?? []" :key="note.id" class="flex items-center justify-between gap-4 py-3 text-sm">
          <router-link :to="{ name: 'note-detail', params: { id: note.id } }" class="truncate text-stone-700 hover:text-accent">
            {{ note.bookName }} · {{ note.summary }}
          </router-link>
          <span class="shrink-0 text-xs text-stone-400">{{ formatDate(note.createdAt) }}</span>
        </li>
        <li v-if="!stats?.recentNotes?.length" class="py-8 text-center text-sm text-stone-400">暂无笔记</li>
      </ul>
    </div>
  </div>
</template>
