<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted } from 'vue'
import { useColorMode } from '@vueuse/core'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiSignup, apiLogin, apiGetActiveTopics, apiSelectTopics, APIError } from '@/lib/api'
import { toast } from 'vue-sonner'
import { Eye, EyeOff, Loader2, ArrowRight, Sparkles, Shield, Zap, TrendingUp, Check } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import type { Topic } from '@/types'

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

const step = ref<1 | 2>(1)
const fullName = ref('')
const email = ref('')
const password = ref('')
const confirmPw = ref('')
const showPw = ref(false)
const loading = ref(false)
const errors = ref<Record<string, string>>({})

const topics = ref<Topic[]>([])
const selected = ref<Set<string>>(new Set())
const topicsLoading = ref(true)

const features = [
  { icon: Sparkles,   text: 'Personalized signal feed', color: '#d0bcff', subtext: 'Pick topics and sources you care about' },
  { icon: TrendingUp, text: 'Trend snapshots',          color: '#4edea3', subtext: 'See what is rising before it peaks' },
  { icon: Zap,        text: 'Alerts in minutes',        color: '#f59e0b', subtext: 'Set keywords and get notified fast' },
  { icon: Shield,     text: 'Secure by default',        color: '#7bd0ff', subtext: 'Privacy first sign in experience' },
]

onMounted(async () => {
  try {
    const res = await apiGetActiveTopics(1, 50)
    topics.value = res.data?.items || []
  } catch {
    topics.value = []
  } finally {
    topicsLoading.value = false
  }
})

function toggleTopic(id: string) {
  const next = new Set(selected.value)
  next.has(id) ? next.delete(id) : next.add(id)
  selected.value = next
}

function handleContinue() {
  if (!validate()) return
  step.value = 2
}

function validate() {
  errors.value = {}
  if (!fullName.value.trim()) errors.value.full_name = 'Full name is required'
  if (!email.value.includes('@')) errors.value.email = 'Valid email required'
  if (password.value.length < 8) errors.value.password = 'Minimum 8 characters'
  if (password.value !== confirmPw.value) errors.value.confirmPw = 'Passwords do not match'
  return Object.keys(errors.value).length === 0
}

async function handleSignup() {
  if (step.value === 1) {
    handleContinue()
    return
  }
  if (!validate()) {
    step.value = 1
    return
  }
  if (topics.value.length > 0 && selected.value.size === 0) {
    toast.error('Please choose at least one topic')
    return
  }
  loading.value = true
  try {
    await apiSignup({ email: email.value, full_name: fullName.value, password: password.value })

    const token = await apiLogin(email.value, password.value)
    auth.setToken(token.access_token)
    auth.setUser(email.value, fullName.value)

    if (selected.value.size > 0) {
      try {
        await apiSelectTopics({ ids: Array.from(selected.value) })
      } catch {
        /* best-effort */
      }
    }

    toast.success('Account created')
    router.push('/dashboard')
  } catch (err) {
    if (err instanceof APIError) {
      if (err.errors) Object.assign(errors.value, Object.fromEntries(Object.entries(err.errors).map(([k, v]) => [k, v[0]])))
      else toast.error(err.message)
    } else { toast.error('Signup failed. Try again.') }
  } finally { loading.value = false }
}

</script>

<template>
  <div class="min-h-screen flex relative overflow-hidden" style="background: var(--color-background)">

    <!-- Left branding panel -->
    <div class="hidden lg:flex flex-1 items-start justify-start px-10 py-12 relative z-10">
      <div class="w-full max-w-[520px] space-y-6">
        <div class="flex items-center gap-3 px-1">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center"
            style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 30px rgba(160,120,255,0.28)">
            <span class="text-white font-black text-sm tracking-tight">IS</span>
          </div>
          <div class="text-3xl sm:text-4xl font-black tracking-tighter" style="color:var(--color-on-background)">
            <span style="color:#d0bcff">Insight</span>Stream
          </div>
        </div>

        <div
          v-motion :initial="{opacity:0,y:20}" :enter="{opacity:1,y:0,transition:{duration:450}}"
          class="left-panel-card rounded-[2rem] p-10 text-center flex flex-col items-center justify-center">
          <h2 class="text-4xl font-black tracking-tighter leading-tight" style="color:var(--color-on-background)">
            Build your
            <span style="color:#a078ff">intelligence feed</span>
          </h2>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div
            v-for="(f, i) in features" :key="f.text"
            v-motion :initial="{opacity:0,y:18}" :enter="{opacity:1,y:0,transition:{delay:100 + i*60, duration: 450}}"
            class="left-panel-card rounded-2xl p-5 flex items-start gap-4">
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
              :style="`background:${f.color}12;border:1px solid ${f.color}28`">
              <component :is="f.icon" :size="18" :style="`color:${f.color}`" />
            </div>
            <div>
              <p class="text-sm font-black tracking-tight" style="color:var(--color-on-background)">{{ f.text }}</p>
              <p class="text-xs mt-1" style="color:var(--color-outline)">{{ f.subtext }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Form panel -->
    <div class="flex-1 flex items-center justify-center px-6 py-12 relative z-10">
      <div class="w-full max-w-[400px]">
        <div
          v-motion :initial="{opacity:0,y:20}" :enter="{opacity:1,y:0,transition:{duration:450}}"
          class="form-card auth-glass-card p-8 sm:p-10">

          <div class="text-center mb-8">
            <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
              style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 40px rgba(160,120,255,0.35)">
              <span class="text-white font-black text-lg tracking-tight">IS</span>
            </div>
            <h1 class="text-2xl font-black tracking-tight" style="color: var(--color-on-background)">Create your account</h1>
            <p class="text-sm mt-1.5" style="color:var(--color-outline)">Start monitoring the narrative today</p>
          </div>

          <form @submit.prevent="handleSignup" class="space-y-4">
            <Transition name="page" mode="out-in">
              <!-- Step 1: account details -->
              <div v-if="step === 1" key="step-details" class="space-y-4">
                <div>
                  <div class="relative">
                    <input
                      id="signupFullName"
                      v-model="fullName"
                      type="text"
                      placeholder=" "
                      required
                      class="peer w-full rounded-xl px-4 pb-3.5 pt-5 text-sm focus:outline-none transition-all obsidian-input" />
                    <label
                      for="signupFullName"
                      class="pointer-events-none absolute left-4 top-3 text-[11px] font-bold uppercase tracking-wider transition-all
                        peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                        peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider"
                      style="color:var(--color-outline)">
                      Full name
                    </label>
                  </div>
                  <p v-if="errors.full_name" class="text-xs mt-1" style="color:#f87171">{{ errors.full_name }}</p>
                </div>

                <div>
                  <div class="relative">
                    <input
                      id="signupEmail"
                      v-model="email"
                      type="email"
                      placeholder=" "
                      required
                      class="peer w-full rounded-xl px-4 pb-3.5 pt-5 text-sm focus:outline-none transition-all obsidian-input" />
                    <label
                      for="signupEmail"
                      class="pointer-events-none absolute left-4 top-3 text-[11px] font-bold uppercase tracking-wider transition-all
                        peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                        peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider"
                      style="color:var(--color-outline)">
                      Email
                    </label>
                  </div>
                  <p v-if="errors.email" class="text-xs mt-1" style="color:#f87171">{{ errors.email }}</p>
                </div>

                <div>
                  <div class="relative">
                    <input
                      id="signupPassword"
                      :type="showPw ? 'text' : 'password'"
                      v-model="password"
                      placeholder=" "
                      required
                      class="peer w-full rounded-xl px-4 pb-3.5 pt-5 pr-11 text-sm focus:outline-none transition-all obsidian-input" />
                    <label
                      for="signupPassword"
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
                  <p v-if="errors.password" class="text-xs mt-1" style="color:#f87171">{{ errors.password }}</p>
                </div>

                <div>
                  <div class="relative">
                    <input
                      id="signupConfirmPassword"
                      :type="showPw ? 'text' : 'password'"
                      v-model="confirmPw"
                      placeholder=" "
                      required
                      class="peer w-full rounded-xl px-4 pb-3.5 pt-5 text-sm focus:outline-none transition-all obsidian-input" />
                    <label
                      for="signupConfirmPassword"
                      class="pointer-events-none absolute left-4 top-3 text-[11px] font-bold uppercase tracking-wider transition-all
                        peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:font-semibold peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal
                        peer-focus:top-3 peer-focus:-translate-y-0 peer-focus:text-[11px] peer-focus:font-bold peer-focus:uppercase peer-focus:tracking-wider"
                      style="color:var(--color-outline)">
                      Confirm password
                    </label>
                  </div>
                  <p v-if="errors.confirmPw" class="text-xs mt-1" style="color:#f87171">{{ errors.confirmPw }}</p>
                </div>

                <button type="submit" :disabled="loading"
                  class="group w-full font-black py-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50 mt-2"
                  style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 30px rgba(160,120,255,0.35)">
                  Continue <ArrowRight :size="14" class="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>

              <!-- Step 2: topics -->
              <div v-else key="step-topics" class="space-y-4">
                <div class="text-center mb-1">
                  <h2 class="text-lg font-black" style="color: var(--color-on-background)">Choose topics</h2>
                  <p class="text-sm mt-1" style="color:var(--color-outline)">
                    {{ topics.length > 0 ? 'Select at least one' : 'Topics are unavailable right now — you can continue' }}
                  </p>
                </div>

                <div v-if="topicsLoading" class="grid grid-cols-2 gap-3">
                  <div v-for="i in 8" :key="i" class="h-12 rounded-xl" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12)" />
                </div>
                <div v-else-if="topics.length > 0" class="grid grid-cols-2 gap-3">
                  <button
                    v-for="topic in topics" :key="topic.id"
                    type="button"
                    @click="toggleTopic(topic.id)"
                    class="px-4 py-3 rounded-xl border text-sm font-semibold transition-all text-left flex justify-between items-center"
                    :style="selected.has(topic.id)
                      ? 'background:rgba(160,120,255,0.12);border-color:#a078ff;color:#a078ff'
                      : 'background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.14);color:var(--color-on-background)'">
                    {{ topic.name }}
                    <Check v-if="selected.has(topic.id)" :size="16" style="color:#a078ff" />
                  </button>
                </div>
                <div v-else class="rounded-xl p-4 text-sm" style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);color:var(--color-outline)">
                  No topics could be loaded from the API.
                </div>

                <div class="flex gap-3 pt-2">
                  <button type="button" @click="step = 1"
                    class="flex-1 py-4 rounded-xl text-sm font-semibold transition-all active:scale-[0.98]"
                    style="border:1px solid var(--color-outline-variant);color:var(--color-on-background);background:rgba(255,255,255,0.06)">
                    Back
                  </button>
                  <button type="submit" :disabled="loading || (topics.length > 0 && selected.size === 0)"
                    class="group flex-1 font-black py-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
                    style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 30px rgba(160,120,255,0.35)">
                    <Loader2 v-if="loading" :size="16" class="animate-spin" />
                    <template v-else>Create Account <ArrowRight :size="14" class="group-hover:translate-x-0.5 transition-transform" /></template>
                  </button>
                </div>
              </div>
            </Transition>
          </form>

          <p class="text-center text-sm mt-6" style="color:var(--color-outline)">
            Already have an account?&nbsp;
            <RouterLink to="/login" class="font-bold" style="color:#d0bcff">Sign in</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-glass-card {
  background: rgba(255, 255, 255, 0.10);
  border: 1px solid rgba(255, 255, 255, 0.20);
  box-shadow: none;
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
}

.left-panel-card {
  background: rgba(255, 255, 255, 0.16);
  border: 1px solid rgba(255, 255, 255, 0.28);
  box-shadow: 0 18px 60px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
}
</style>
