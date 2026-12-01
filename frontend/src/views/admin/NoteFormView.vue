<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { notesApi, type NotePayload } from '../../api'

const route = useRoute()
const router = useRouter()
const editingId = computed(() => Number(route.params.id) || null)
const saving = ref(false)

const form = ref<NotePayload>({
  bookName: '',
  author: '',
  category: '',
  position: '',
  progress: 0,
  rating: null,
  summary: '',
  content: ''
})

onMounted(async () => {
  if (editingId.value) {
    const note = await notesApi.detail(editingId.value)
    form.value = {
      bookName: note.bookName,
      author: note.author,
      category: note.category || '',
      position: note.position || '',
      progress: note.progress,
      rating: note.rating,
      summary: note.summary,
      content: note.content
    }
  }
})

async function submit() {
  if (!form.value.bookName.trim() || !form.value.author.trim() || !form.value.summary.trim() || !form.value.content.trim()) {
    ElMessage.warning('书名、作者、摘要和正文为必填项')
    return
  }
  saving.value = true
  try {
    if (editingId.value) {
      await notesApi.update(editingId.value, form.value)
      ElMessage.success('笔记已更新')
    } else {
      await notesApi.create(form.value)
      ElMessage.success('笔记已创建')
    }
    router.push({ name: 'admin-notes' })
  } catch (e) {
    ElMessage.error(e instanceof Error ? e.message : '保存失败')
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="max-w-4xl">
    <router-link :to="{ name: 'admin-notes' }" class="text-sm text-stone-500 hover:text-accent">← 返回笔记列表</router-link>
    <h1 class="mt-4 text-2xl font-semibold text-ink">{{ editingId ? '编辑笔记' : '新增笔记' }}</h1>

    <form @submit.prevent="submit" class="mt-6 space-y-5 rounded-xl border border-stone-200 bg-white p-6">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">书名 *</label>
          <input v-model="form.bookName" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">作者 *</label>
          <input v-model="form.author" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">类型</label>
          <input v-model="form.category" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">笔记位置</label>
          <input v-model="form.position" placeholder="如：第三章 / 第 120 页" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">阅读进度（0–100）</label>
          <input v-model.number="form.progress" type="number" min="0" max="100" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">评分（1–5，可留空）</label>
          <input v-model.number="form.rating" type="number" min="1" max="5" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
      </div>

      <div>
        <label class="mb-1.5 block text-sm text-stone-600">摘要 *</label>
        <textarea v-model="form.summary" rows="3" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
      </div>
      <div>
        <label class="mb-1.5 block text-sm text-stone-600">正文 *</label>
        <textarea v-model="form.content" rows="12" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm leading-7 outline-none focus:border-accent" />
      </div>

      <div class="flex gap-3 pt-2">
        <button type="submit" :disabled="saving" class="rounded-lg bg-accent px-5 py-2.5 text-sm text-white hover:opacity-90 disabled:opacity-60">
          {{ saving ? '保存中…' : '保存笔记' }}
        </button>
        <router-link :to="{ name: 'admin-notes' }">
          <button type="button" class="rounded-lg border border-stone-300 px-5 py-2.5 text-sm text-stone-600">取消</button>
        </router-link>
      </div>
    </form>
  </div>
</template>
