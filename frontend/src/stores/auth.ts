import { ref, computed } from 'vue'

const token = ref<string | null>(localStorage.getItem('readingnotes_token'))
const username = ref<string | null>(localStorage.getItem('readingnotes_username'))

export const isLoggedIn = computed(() => Boolean(token.value))

export function setAuth(nextToken: string, nextUsername: string) {
  token.value = nextToken
  username.value = nextUsername
  localStorage.setItem('readingnotes_token', nextToken)
  localStorage.setItem('readingnotes_username', nextUsername)
}

export function clearAuth() {
  token.value = null
  username.value = null
  localStorage.removeItem('readingnotes_token')
  localStorage.removeItem('readingnotes_username')
}

export const currentUsername = computed(() => username.value)
