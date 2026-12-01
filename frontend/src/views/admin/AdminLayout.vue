<script setup lang="ts">
import { useRouter } from 'vue-router'
import { currentUsername, clearAuth } from '../../stores/auth'

const router = useRouter()

function logout() {
  clearAuth()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <div class="min-h-screen bg-stone-100">
    <header class="border-b border-stone-200 bg-white">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div class="flex items-center gap-6">
          <router-link :to="{ name: 'admin-dashboard' }" class="text-lg font-semibold text-ink">阅记 · 管理后台</router-link>
          <nav class="hidden gap-4 sm:flex">
            <router-link :to="{ name: 'admin-dashboard' }" class="text-sm text-stone-600 hover:text-accent">仪表盘</router-link>
            <router-link :to="{ name: 'admin-notes' }" class="text-sm text-stone-600 hover:text-accent">笔记管理</router-link>
            <router-link :to="{ name: 'home' }" class="text-sm text-stone-600 hover:text-accent">查看站点</router-link>
          </nav>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-stone-500">{{ currentUsername }}</span>
          <button @click="logout" class="text-sm text-stone-500 hover:text-accent">退出</button>
        </div>
      </div>
    </header>
    <main class="mx-auto max-w-6xl px-4 py-8">
      <router-view />
    </main>
  </div>
</template>
