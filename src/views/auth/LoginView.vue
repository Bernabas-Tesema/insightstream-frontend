<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { useColorMode } from '@vueuse/core'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiLogin, apiForgotPassword, APIError } from '@/lib/api'
import { toast } from 'vue-sonner'
import { Eye, EyeOff, Loader2, ArrowRight, Sparkles, Shield, Zap, TrendingUp } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const mode = useColorMode({
  attribute: 'class',
  modes: { dark: 'dark', light: '' },
})
const previousMode = mode.value
mode.value = 'light'
onBeforeUnmount(() => {
  mode.value = previousMode
})

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const showPw = ref(false)
const loading = ref(false)
const error = ref('')
const showForgot = ref(false)
const forgotEmail = ref('')
const forgotLoading = ref(false)

async function handleLogin() {
  error.value = ''
  loading.value = true
  try {
    const data = await apiLogin(email.value, password.value)
    auth.setToken(data.access_token)
    toast.success('Welcome back!')
    const redirect = (router.currentRoute.value.query.redirect as string) || '/dashboard'
    router.push(redirect)
  } catch (err) {
    const msg = err instanceof APIError ? err.message : 'Login failed. Please try again.'
    error.value = msg
    toast.error(msg)
  } finally { loading.value = false }
}

async function handleForgotPassword() {
  forgotLoading.value = true
  try { await apiForgotPassword({ email: forgotEmail.value }) } catch { }
  toast.success('If an account exists, a reset link has been sent.')
  showForgot.value = false
  forgotEmail.value = ''
  forgotLoading.value = false
}

const features = [
  { icon: TrendingUp, text: 'Catch trends 12h early',     color: '#4edea3' },
  { icon: Sparkles,   text: 'AI executive briefings',     color: '#d0bcff' },
  { icon: Shield,     text: 'Enterprise-grade security',  color: '#7bd0ff' },
  { icon: Zap,        text: 'Sub-2s latency',             color: '#f59e0b' },
]
</script>

<template>
  <div class="min-h-screen flex relative overflow-hidden" style="background: var(--color-background)">

    <!-- Top-left logo -->
    <RouterLink
      to="/"
      class="absolute left-6 top-6 sm:left-10 sm:top-8 z-20 inline-flex items-center gap-2 text-sm font-bold hover:opacity-80 transition-opacity"
      style="color:var(--color-outline)">
      <ArrowRight :size="16" class="-scale-x-100" />
      Back to landing
    </RouterLink>

    <!-- Left branding panel -->
    <div class="hidden lg:flex flex-1 items-center justify-center px-10 py-12 relative z-10">
      <div class="w-full max-w-[520px] space-y-6">
        <RouterLink
          to="/"
          class="inline-flex items-center gap-3 px-1 hover:opacity-90 transition-opacity"
          style="color:var(--color-on-background)">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center"
            style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 30px rgba(160,120,255,0.28)">
            <span class="text-white font-black text-sm tracking-tight">IS</span>
          </div>
          <div class="text-3xl sm:text-4xl font-black tracking-tighter">
            <span style="color:#d0bcff">Insight</span>Stream
          </div>
        </RouterLink>

        <div
          v-motion :initial="{opacity:0,y:20}" :enter="{opacity:1,y:0,transition:{duration:450}}"
          class="login-form-card rounded-[2rem] p-10 text-center flex items-center justify-center"
          style="background: rgba(255, 255, 255, 0.16); border: 1px solid rgba(255, 255, 255, 0.28); box-shadow: 0 18px 60px rgba(0,0,0,0.10)">
          <h2 class="text-4xl font-black tracking-tighter leading-tight" style="color:var(--color-on-background)">
            Turn noise into
            <span style="color:#a078ff">clear narratives</span>
          </h2>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="(f, i) in features" :key="f.text"
            v-motion :initial="{opacity:0,y:18}" :enter="{opacity:1,y:0,transition:{delay:100 + i*60, duration: 450}}"
            class="login-form-card rounded-2xl p-5 flex items-start gap-4"
            style="background: rgba(255, 255, 255, 0.16); border: 1px solid rgba(255, 255, 255, 0.28); box-shadow: 0 18px 60px rgba(0,0,0,0.08)">
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              :style="`background:${f.color}12;border:1px solid ${f.color}28`">
              <component :is="f.icon" :size="18" :style="`color:${f.color}`" />
            </div>
            <div>
              <p class="text-sm font-black tracking-tight" style="color:var(--color-on-background)">{{ f.text }}</p>
              <p class="text-xs mt-1" style="color:var(--color-outline)">Built for newsrooms and growth teams</p>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Right form panel -->
    <div class="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
      <div class="w-full max-w-[400px]">
        <div
          v-motion :initial="{opacity:0,y:20}" :enter="{opacity:1,y:0,transition:{duration:450}}"
          class="form-card login-form-card p-8 sm:p-10">

          <div class="text-center mb-8">
            <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 40px rgba(160,120,255,0.35)">
              <span class="text-white font-black text-lg tracking-tight">IS</span>
            </div>
            <h1 class="text-2xl font-black tracking-tight" style="color: var(--color-on-background)">Welcome back</h1>
            <p class="text-sm mt-1.5" style="color:var(--color-outline)">Sign in to your intelligence feed</p>
          </div>

          <form @submit.prevent="handleLogin" class="space-y-5">
            <Transition name="page">
              <div v-if="error" class="text-xs rounded-xl px-4 py-3"
                style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.25);color:#f87171">
                {{ error }}
              </div>
            </Transition>

            <div class="relative">
              <input
                id="loginEmail"
                v-model="email"
                type="email"
                placeholder=" "
                required
                class="peer w-full rounded-xl px-4 pb-3.5 pt-5 text-sm focus:outline-none transition-all obsidian-input" />
              <label
                for="loginEmail"
                class="pointer-events-none absolute left-4 top-3 text-[11px] font-bold uppercase tracking-wider transition-all
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                  peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider"
                style="color:var(--color-outline)">
                Email
              </label>
            </div>

            <div>
              <div class="flex justify-end items-center mb-2">
                <button type="button" @click="showForgot = true"
                  class="text-[11px] font-bold transition-colors hover:opacity-80" style="color:#d0bcff">
                  Forgot?
                </button>
              </div>
              <div class="relative">
                <input
                  id="loginPassword"
                  :type="showPw ? 'text' : 'password'"
                  v-model="password"
                  placeholder=" "
                  required
                  class="peer w-full rounded-xl px-4 pb-3.5 pt-5 pr-11 text-sm focus:outline-none transition-all obsidian-input" />
                <label
                  for="loginPassword"
                  class="pointer-events-none absolute left-4 top-3 text-[11px] font-bold uppercase tracking-wider transition-all
                    peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                    peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider"
                  style="color:var(--color-outline)">
                  Password
                </label>
                <button type="button" @click="showPw = !showPw" class="absolute right-3.5 top-1/2 -translate-y-1/2" style="color:var(--color-outline)">
                  <EyeOff v-if="showPw" :size="16" /><Eye v-else :size="16" />
                </button>
              </div>
            </div>

            <button type="submit" :disabled="loading"
              class="group w-full font-black py-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 mt-2"
              style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 30px rgba(160,120,255,0.35)">
              <Loader2 v-if="loading" :size="16" class="animate-spin" />
              <template v-else>Sign In <ArrowRight :size="14" class="group-hover:translate-x-0.5 transition-transform" /></template>
            </button>
          </form>

          <div class="flex items-center gap-3 my-6">
            <div class="flex-1 h-px" style="background:var(--color-outline-variant)" />
            <span class="text-[10px] uppercase tracking-widest font-bold" style="color:var(--color-outline-variant)">or</span>
            <div class="flex-1 h-px" style="background:var(--color-outline-variant)" />
          </div>

          <p class="text-center text-sm" style="color:var(--color-outline)">
            Don't have an account?&nbsp;
            <RouterLink to="/signup" class="font-bold transition-colors hover:opacity-80" style="color:#d0bcff">Create one</RouterLink>
          </p>
        </div>
      </div>
    </div>

    <!-- Forgot Password Dialog -->
    <Transition name="page">
      <div v-if="showForgot" class="fixed inset-0 z-50 flex items-center justify-center p-6"
        style="background:rgba(0,0,0,0.35);backdrop-filter:blur(10px)"
        @click.self="showForgot = false">
        <div v-motion :initial="{scale:0.92,opacity:0}" :enter="{scale:1,opacity:1}"
          class="rounded-2xl p-8 w-full max-w-sm"
          style="background:var(--color-surface-bright);border:1px solid var(--color-outline-variant);box-shadow:0 20px 60px rgba(0,0,0,0.2)">
          <h2 class="text-lg font-black mb-1" style="color: var(--color-on-surface)">Reset Password</h2>
          <p class="text-sm mb-5" style="color:var(--color-outline)">We'll send you a secure reset link.</p>
          <form @submit.prevent="handleForgotPassword" class="space-y-4">
            <div class="relative">
              <input
                id="forgotEmail"
                v-model="forgotEmail"
                type="email"
                placeholder=" "
                required
                class="peer w-full rounded-xl px-4 pb-3.5 pt-5 text-sm focus:outline-none transition-all obsidian-input" />
              <label
                for="forgotEmail"
                class="pointer-events-none absolute left-4 top-3 text-[11px] font-bold uppercase tracking-wider transition-all
                  peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                  peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider"
                style="color:var(--color-outline)">
                Email
              </label>
            </div>
            <div class="flex gap-3">
              <button type="button" @click="showForgot = false"
                class="flex-1 py-3 rounded-xl text-sm font-semibold transition-all"
                style="border:1px solid var(--color-outline-variant);color:var(--color-on-surface)">Cancel</button>
              <button type="submit" :disabled="forgotLoading"
                class="flex-1 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff">
                <Loader2 v-if="forgotLoading" :size="14" class="animate-spin" />
                Send Link
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.login-form-card {
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.20);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
}

@keyframes floatParticle {
  0%   { transform: translateY(0) scale(1); opacity: 0.1; }
  100% { transform: translateY(-30px) scale(1.5); opacity: 0.4; }
}
</style>
