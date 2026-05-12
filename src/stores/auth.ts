import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import Cookies from 'js-cookie'
import type { DecodedToken } from '@/types'

function decodeToken(token: string): DecodedToken | null {
  try {
    const payload = token.split('.')[1]
    return JSON.parse(atob(payload)) as DecodedToken
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null)
  const userEmail = ref<string | null>(null)
  const userName = ref<string | null>(null)
  const role = ref<string | null>(null)
  const isPremium = ref(false)
  const isAuthenticated = ref(false)
  const hydrated = ref(false)

  const displayName = computed(() => userName.value || userEmail.value?.split('@')[0] || 'Agent')

  function setToken(newToken: string) {
    const decoded = decodeToken(newToken)
    const r = decoded?.role || null
    token.value = newToken
    role.value = r
    if (decoded?.full_name) userName.value = decoded.full_name
    isPremium.value = ['premium_user', 'admin', 'super_admin'].includes(r || '')
    isAuthenticated.value = true
    Cookies.set('access_token', newToken, { expires: 1 / 24 })
  }

  function setUser(email: string, name?: string | null) {
    userEmail.value = email
    userName.value = name || email.split('@')[0]
  }

  function logout() {
    Cookies.remove('access_token')
    token.value = null
    userEmail.value = null
    userName.value = null
    role.value = null
    isPremium.value = false
    isAuthenticated.value = false
  }

  function hydrate() {
    if (hydrated.value) return
    hydrated.value = true
    const stored = Cookies.get('access_token')
    if (stored) {
      const decoded = decodeToken(stored)
      if (decoded && decoded.exp * 1000 > Date.now()) {
        const r = decoded.role || null
        token.value = stored
        role.value = r
        if (decoded.full_name) userName.value = decoded.full_name
        isPremium.value = ['premium_user', 'admin', 'super_admin'].includes(r || '')
        isAuthenticated.value = true
      } else {
        Cookies.remove('access_token')
      }
    }
  }

  return {
    token,
    userEmail,
    userName,
    role,
    isPremium,
    isAuthenticated,
    displayName,
    setToken,
    setUser,
    logout,
    hydrate,
  }
})
