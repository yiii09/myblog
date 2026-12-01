<script setup lang="ts">
import type { Note } from '../api'

defineProps<{ note: Note }>()

function formatDate(value: string) {
  return new Date(value).toLocaleDateString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit' })
}
</script>

<template>
  <router-link
    :to="{ name: 'note-detail', params: { id: note.id } }"
    class="block rounded-xl border border-stone-200 bg-white p-4 sm:p-5 transition-shadow hover:shadow-md hover:border-stone-300"
  >
    <div class="flex flex-col gap-4 sm:flex-row sm:items-stretch">
      <div class="sm:w-52 sm:shrink-0 sm:border-r sm:border-stone-100 sm:pr-4">
        <h3 class="text-base font-semibold text-ink leading-snug">{{ note.bookName }}</h3>
        <p class="mt-1.5 text-xs text-stone-500">{{ note.author }} · {{ note.category || '未分类' }}</p>
        <p class="mt-1 text-xs text-stone-500">位置：{{ note.position || '未标注' }}</p>

        <div class="mt-3 flex items-center gap-2">
          <div class="h-1.5 flex-1 rounded-full bg-stone-100 overflow-hidden">
            <div class="h-full rounded-full bg-accent" :style="{ width: `${note.progress}%` }" />
          </div>
          <span class="text-[11px] text-stone-500">{{ note.progress }}%</span>
        </div>

        <div class="mt-2 flex items-center gap-2 text-xs">
          <span v-if="note.rating" class="text-amber-600">评分 {{ note.rating }}/5</span>
          <span v-else class="text-stone-400">未评分</span>
        </div>
      </div>

      <div class="flex-1 min-w-0">
        <p class="text-sm leading-7 text-stone-700 line-clamp-4">{{ note.summary }}</p>
        <div class="mt-3 flex items-center gap-4 text-[11px] text-stone-400">
          <span>{{ formatDate(note.createdAt) }}</span>
          <span>{{ note.views }} 次浏览</span>
          <span>{{ note.likes }} 赞</span>
          <span class="text-accent">阅读全文 →</span>
        </div>
      </div>
    </div>
  </router-link>
</template>
