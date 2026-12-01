<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import SiteHeader from '../../components/SiteHeader.vue'
import InteractBar from '../../components/InteractBar.vue'
import { notesApi, type Note } from '../../api'

const route = useRoute()
const note = ref<Note | null>(null)
const loading = ref(true)
const error = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    note.value = await notesApi.detail(Number(route.params.id))
  } catch (e) {
    error.value = e instanceof Error ? e.message : '加载失败'
  } finally {
    loading.value = false
  }
}

onMounted(load)
watch(() => route.params.id, load)
</script>

<template>
  <div class="min-h-screen bg-paper">
    <SiteHeader />
    <main class="mx-auto max-w-5xl px-4 py-10">
      <router-link :to="{ name: 'home' }" class="text-sm text-stone-500 hover:text-accent">← 返回列表</router-link>

      <p v-if="error" class="mt-6 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-600">{{ error }}</p>
      <div v-else-if="loading" class="mt-6 h-96 animate-pulse rounded-xl border border-stone-200 bg-white" />

      <template v-else-if="note">
        <div class="mt-6 rounded-2xl border border-stone-200 bg-white p-5 sm:p-8">
          <div class="flex flex-col gap-8 md:flex-row">
            <aside class="md:w-56 md:shrink-0 md:border-r md:border-stone-100 md:pr-6">
              <h1 class="text-xl font-semibold text-ink leading-snug">{{ note.bookName }}</h1>
              <dl class="mt-5 space-y-3 text-sm">
                <div>
                  <dt class="text-xs text-stone-400">作者</dt>
                  <dd class="mt-0.5 text-stone-700">{{ note.author }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-stone-400">类型</dt>
                  <dd class="mt-0.5 text-stone-700">{{ note.category || '未分类' }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-stone-400">笔记位置</dt>
                  <dd class="mt-0.5 text-stone-700">{{ note.position || '未标注' }}</dd>
                </div>
                <div>
                  <dt class="text-xs text-stone-400">阅读进度</dt>
                  <dd class="mt-1 flex items-center gap-2">
                    <div class="h-1.5 w-24 rounded-full bg-stone-100 overflow-hidden">
                      <div class="h-full rounded-full bg-accent" :style="{ width: `${note.progress}%` }" />
                    </div>
                    <span class="text-xs text-stone-600">{{ note.progress }}%</span>
                  </dd>
                </div>
                <div>
                  <dt class="text-xs text-stone-400">评分</dt>
                  <dd class="mt-0.5 text-amber-600">{{ note.rating ? `${note.rating} / 5` : '未评分' }}</dd>
                </div>
              </dl>
            </aside>

            <article class="flex-1 min-w-0">
              <p class="mb-5 border-l-2 border-accent pl-4 text-sm leading-7 text-stone-500">{{ note.summary }}</p>
              <div class="whitespace-pre-wrap text-[15px] leading-8 text-stone-800">{{ note.content }}</div>
            </article>
          </div>

          <InteractBar
            :note-id="note.id"
            :likes="note.likes"
            :dislikes="note.dislikes"
            :views="note.views"
          />
        </div>
      </template>
    </main>
  </div>
</template>
