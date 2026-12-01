<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { authApi } from '../../api'
import { setAuth } from '../../stores/auth'
import SiteHeader from '../../components/SiteHeader.vue'

const route = useRoute()
const router = useRouter()
const username = ref('')
const password = ref('')
const loading = ref(false)

async function submit() {
  if (!username.value || !password.value) {
    ElMessage.warning('请输入账号和密码')
    return
  }
  loading.value = true
  try {
    const result = await authApi.login(username.value, password.value)
    setAuth(result.token, result.username)
    ElMessage.success('登录成功')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/admin/dashboard'
    router.push(redirect)
  } catch (e) {
    ElMessage.error(e instanceof Error ? e.message : '登录失败')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-paper">
    <SiteHeader />
    <main class="mx-auto flex max-w-md flex-col px-4 py-20">
      <h1 class="text-center text-2xl font-semibold text-ink">博主登录</h1>
      <p class="mt-2 text-center text-sm text-stone-500">管理你的读书笔记</p>

      <form @submit.prevent="submit" class="mt-8 space-y-5 rounded-2xl border border-stone-200 bg-white p-7">
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">账号</label>
          <input v-model="username" autocomplete="username" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <div>
          <label class="mb-1.5 block text-sm text-stone-600">密码</label>
          <input v-model="password" type="password" autocomplete="current-password" class="w-full rounded-lg border border-stone-300 px-3 py-2.5 text-sm outline-none focus:border-accent" />
        </div>
        <button type="submit" :disabled="loading" class="w-full rounded-lg bg-stone-800 py-2.5 text-sm text-white hover:bg-stone-700 disabled:opacity-60">
          {{ loading ? '登录中…' : '登录' }}
        </button>
      </form>
    </main>
  </div>
</template>
