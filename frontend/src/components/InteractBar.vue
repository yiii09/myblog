<script setup lang="ts">
import { ref } from 'vue'
import { notesApi } from '../api'

const props = defineProps<{ noteId: number; likes: number; dislikes: number; views: number }>()

const likes = ref(props.likes)
const dislikes = ref(props.dislikes)
const voted = ref<'like' | 'dislike' | null>(null)
const busy = ref(false)

async function vote(type: 'like' | 'dislike') {
  if (voted.value === type || busy.value) return
  busy.value = true
  try {
    const result = type === 'like'
      ? await notesApi.like(props.noteId)
      : await notesApi.dislike(props.noteId)
    likes.value = result.likes
    dislikes.value = result.dislikes
    voted.value = type
  } catch {
    // 互动失败不打断阅读
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="flex flex-wrap items-center gap-3 border-t border-stone-200 pt-5 mt-8">
    <button
      @click="vote('like')"
      :disabled="voted === 'like' || busy"
      class="px-4 py-2 rounded-lg border text-sm transition-colors disabled:opacity-60"
      :class="voted === 'like' ? 'border-accent bg-accent/10 text-accent' : 'border-stone-300 text-stone-600 hover:border-accent hover:text-accent'"
    >
      赞 {{ likes }}
    </button>
    <button
      @click="vote('dislike')"
      :disabled="voted === 'dislike' || busy"
      class="px-4 py-2 rounded-lg border text-sm transition-colors disabled:opacity-60"
      :class="voted === 'dislike' ? 'border-stone-500 bg-stone-100 text-stone-700' : 'border-stone-300 text-stone-600 hover:bg-stone-100'"
    >
      踩 {{ dislikes }}
    </button>
    <span class="ml-auto text-xs text-stone-400">{{ views }} 次浏览</span>
  </div>
</template>
