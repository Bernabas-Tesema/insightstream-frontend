<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiResetPassword, APIError } from '@/lib/api'
import { toast } from 'vue-sonner'
import { Eye, EyeOff, Loader2, ArrowRight, KeyRound } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const route = useRoute()
const router = useRouter()
const code = (route.query.code as string) || ''

const newPassword = ref('')
const confirmPw = ref('')
const showPw = ref(false)
const loading = ref(false)
const done = ref(false)
const error = ref('')

async function handleReset() {
  error.value = ''
  if (!code) { error.value = 'Invalid or missing reset code.'; return }
  if (newPassword.value.length < 8) { error.value = 'Password must be at least 8 characters.'; return }
  if (newPassword.value !== confirmPw.value) { error.value = 'Passwords do not match.'; return }
  loading.value = true
  try {
    await apiResetPassword({ code, new_password: newPassword.value })
    done.value = true
    toast.success('Password reset successfully!')
    setTimeout(() => router.push('/login'), 2000)
  } catch (err) {
    error.value = err instanceof APIError ? err.message : 'Reset failed. Try again.'
    toast.error(error.value)
  } finally { loading.value = false }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-6" style="background:#020817">
    <div class="w-full max-w-[400px]">
      <div v-motion :initial="{ opacity:0, y:16 }" :enter="{ opacity:1, y:0 }" class="form-card p-8 sm:p-10">
        <div class="text-center mb-8">
          <div class="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
            style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 30px rgba(160,120,255,0.3)">
            <KeyRound :size="22" class="text-white" />
          </div>
          <h1 class="text-2xl font-bold text-white tracking-tight">Set new password</h1>
          <p class="text-sm mt-1.5" style="color:var(--color-outline)">Enter your new password below</p>
        </div>

        <div v-if="done" class="text-center py-6">
          <div class="text-4xl mb-4">✓</div>
          <p class="font-semibold text-white">Password updated!</p>
          <p class="text-sm mt-1" style="color:var(--color-outline)">Redirecting to login...</p>
        </div>

        <form v-else @submit.prevent="handleReset" class="space-y-5">
          <Transition name="page">
            <div v-if="error" class="text-xs rounded-xl px-4 py-3"
              style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171">{{ error }}</div>
          </Transition>

          <div v-if="!code" class="text-center py-4" style="color:#f87171">
            Invalid reset link. <RouterLink to="/login" style="color:#d0bcff">Return to login</RouterLink>
          </div>

          <template v-else>
            <div>
              <label class="text-[11px] font-semibold uppercase tracking-wider mb-2 block" style="color:var(--color-outline)">New Password</label>
              <div class="relative">
                <input :type="showPw ? 'text' : 'password'" v-model="newPassword" placeholder="Min. 8 characters" required
                  class="w-full rounded-xl px-4 py-3.5 pr-11 text-sm focus:outline-none transition-all obsidian-input" />
                <button type="button" @click="showPw = !showPw" class="absolute right-3.5 top-1/2 -translate-y-1/2" style="color:var(--color-outline)">
                  <EyeOff v-if="showPw" :size="16" /><Eye v-else :size="16" />
                </button>
              </div>
            </div>
            <div>
              <label class="text-[11px] font-semibold uppercase tracking-wider mb-2 block" style="color:var(--color-outline)">Confirm Password</label>
              <input :type="showPw ? 'text' : 'password'" v-model="confirmPw" placeholder="••••••••" required
                class="w-full rounded-xl px-4 py-3.5 text-sm focus:outline-none transition-all obsidian-input" />
            </div>
            <button type="submit" :disabled="loading"
              class="w-full font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
              style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 25px rgba(160,120,255,0.3)">
              <Loader2 v-if="loading" :size="16" class="animate-spin" />
              <template v-else>Reset Password <ArrowRight :size="14" /></template>
            </button>
          </template>
        </form>

        <p class="text-center text-sm mt-6" style="color:var(--color-outline)">
          <RouterLink to="/login" style="color:#d0bcff">Back to login</RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>
