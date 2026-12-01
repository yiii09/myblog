<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { notesApi, type Note } from '../../api'

const notes = ref<Note[]>([])
const loading = ref(false)

async function load() {
  loading.value = true
  try {
    const data = await notesApi.list({ pageSize: 50 })
    notes.value = data.items
  } finally {
    loading.value = false
  }
}

async function remove(note: Note) {
  try {
    await ElMessageBox.confirm(`确定删除《${note.bookName}》的这条笔记吗？`, '删除确认', {
      type: 'warning',
      confirmButtonText: '删除',
      cancelButtonText: '取消'
    })
  } catch {
    return
  }
  try {
    await notesApi.remove(note.id)
    ElMessage.success('已删除')
    await load()
  } catch (e) {
    ElMessage.error(e instanceof Error ? e.message : '删除失败')
  }
}

onMounted(load)
</script>

<template>
  <div>
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-semibold text-ink">笔记管理</h1>
        <p class="mt-2 text-sm text-stone-500">共 {{ notes.length }} 条笔记</p>
      </div>
      <router-link :to="{ name: 'admin-note-new' }">
        <button class="rounded-lg bg-accent px-4 py-2 text-sm text-white hover:opacity-90">新增笔记</button>
      </router-link>
    </div>

    <div class="mt-6 overflow-hidden rounded-xl border border-stone-200 bg-white">
      <el-table :data="notes" v-loading="loading" stripe>
        <el-table-column prop="bookName" label="书名" min-width="150" />
        <el-table-column prop="author" label="作者" width="120" />
        <el-table-column prop="position" label="笔记位置" min-width="160" />
        <el-table-column prop="progress" label="进度" width="90">
          <template #default="{ row }">{{ row.progress }}%</template>
        </el-table-column>
        <el-table-column prop="rating" label="评分" width="80">
          <template #default="{ row }">{{ row.rating ? `${row.rating}/5` : '—' }}</template>
        </el-table-column>
        <el-table-column prop="views" label="浏览" width="80" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <router-link :to="{ name: 'admin-note-edit', params: { id: row.id } }">
              <el-button link type="primary" size="small">编辑</el-button>
            </router-link>
            <el-button link type="danger" size="small" @click="remove(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
      <p v-if="!notes.length && !loading" class="p-10 text-center text-sm text-stone-400">暂无笔记，点击右上角新增</p>
    </div>
  </div>
</template>
