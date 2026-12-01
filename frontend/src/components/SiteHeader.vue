<script setup lang="ts">
import { useRoute } from 'vue-router'
import { currentUsername, clearAuth } from '../stores/auth'
import { useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

const links = [
  { name: 'home', label: '首页' },
  { name: 'books', label: '书籍分类' },
  { name: 'about', label: '关于我' }
]

function logout() {
  clearAuth()
  router.push({ name: 'admin-login' })
}
</script>

<template>
  <header class="border-b border-stone-200 bg-white/90 backdrop-blur sticky top-0 z-20">
    <div class="mx-auto max-w-5xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
      <router-link :to="{ name: 'home' }" class="flex items-center gap-2">
        <span class="text-xl font-semibold tracking-wide text-ink">阅记</span>
        <span class="hidden sm:inline text-xs text-stone-400">读书笔记</span>
      </router-link>

      <nav class="flex items-center gap-1 sm:gap-2">
        <router-link
          v-for="link in links"
          :key="link.name"
          :to="{ name: link.name }"
          class="px-3 py-1.5 rounded-md text-sm transition-colors"
          :class="route.name === link.name ? 'bg-stone-800 text-white' : 'text-stone-600 hover:bg-stone-100'"
        >
          {{ link.label }}
        </router-link>
        <template v-if="currentUsername">
          <router-link :to="{ name: 'admin-dashboard' }" class="px-3 py-1.5 rounded-md text-sm text-stone-600 hover:bg-stone-100">
            管理后台
          </router-link>
          <button @click="logout" class="px-3 py-1.5 rounded-md text-sm text-stone-500 hover:bg-stone-100">退出</button>
        </template>
        <router-link v-else :to="{ name: 'admin-login' }" class="px-3 py-1.5 rounded-md text-sm text-stone-500 hover:bg-stone-100">
          登录
        </router-link>
      </nav>
    </div>
  </header>
</template>
