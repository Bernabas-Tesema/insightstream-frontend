<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { apiGetActiveTopics, apiSelectTopics, APIError } from '@/lib/api'
import { toast } from 'vue-sonner'
import { Check, ArrowRight, Loader2, Target } from 'lucide-vue-next'
import type { Topic } from '@/types'

const router = useRouter()
const step = ref(1)
const topics = ref<Topic[]>([])
const selected = ref<Set<string>>(new Set())
const loading = ref(false)
const topicsLoading = ref(true)

onMounted(async () => {
  try {
    const res = await apiGetActiveTopics(1, 50)
    topics.value = res.data?.items || []
  } catch { toast.error('Failed to load topics') }
  finally { topicsLoading.value = false }
})

function toggleTopic(id: string) {
  const s = new Set(selected.value)
  s.has(id) ? s.delete(id) : s.add(id)
  selected.value = s
}

async function handleComplete() {
  loading.value = true
  try {
    if (selected.value.size > 0) {
      await apiSelectTopics({ ids: Array.from(selected.value) })
    }
    toast.success('Configuration complete! Welcome to InsightStream.')
    router.push('/dashboard')
  } catch (err) {
    toast.error(err instanceof APIError ? err.message : 'Failed to save topics')
  } finally { loading.value = false }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center px-6 py-12" style="background:#020817">
    <div class="w-full max-w-2xl">
      <div v-motion :initial="{ opacity:0, y:20 }" :enter="{ opacity:1, y:0 }" class="form-card p-8 md:p-12">
        <!-- Header -->
        <div class="text-center mb-10">
          <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
            style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 30px rgba(160,120,255,0.3)">
            <Target :size="28" class="text-white" />
          </div>
          <h1 class="text-3xl font-bold text-white tracking-tight mb-2">Configure Your Stream</h1>
          <!-- Step indicator -->
          <div class="flex items-center justify-center gap-2 mt-4">
            <div v-for="i in 2" :key="i" class="flex items-center gap-2">
              <div class="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                :style="step >= i
                  ? 'background:linear-gradient(135deg,#a078ff,#7b42ff);color:var(--color-on-surface)'
                  : 'background:rgba(255,255,255,0.08);color:var(--color-outline);border:1px solid rgba(255,255,255,0.1)'">
                {{ i }}
              </div>
              <div v-if="i < 2" class="w-12 h-0.5 transition-all"
                :style="step > i ? 'background:#a078ff' : 'background:rgba(255,255,255,0.1)'" />
            </div>
          </div>
        </div>

        <!-- Step 1: Topic selection -->
        <Transition name="page" mode="out-in">
          <div v-if="step === 1" key="step1">
            <h2 class="text-lg font-bold text-white mb-2">Select Your Intelligence Domains</h2>
            <p class="text-sm mb-6" style="color:var(--color-outline)">
              Choose the topics you want to monitor. Free users can select up to 3.
            </p>

            <div v-if="topicsLoading" class="grid grid-cols-2 gap-3 mb-8">
              <div v-for="i in 8" :key="i" class="h-14 shimmer-line rounded-xl" />
            </div>
            <div v-else class="grid grid-cols-2 gap-3 mb-8">
              <button v-for="topic in topics" :key="topic.id"
                @click="toggleTopic(topic.id)"
                class="p-4 rounded-xl border text-sm font-semibold transition-all text-left flex justify-between items-center"
                :style="selected.has(topic.id)
                  ? 'background:rgba(160,120,255,0.12);border-color:#a078ff;color:#d0bcff'
                  : 'background:rgba(255,255,255,0.03);border-color:rgba(255,255,255,0.1);color:var(--color-on-surface-variant)'">
                {{ topic.name }}
                <Check v-if="selected.has(topic.id)" :size="16" style="color:#a078ff" />
              </button>
            </div>

            <button @click="step = 2" :disabled="selected.size === 0"
              class="w-full font-bold py-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed"
              style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 25px rgba(160,120,255,0.25)">
              Continue to Step 2 <ArrowRight :size="16" />
            </button>
          </div>

          <!-- Step 2: Notification prefs -->
          <div v-else key="step2">
            <h2 class="text-lg font-bold text-white mb-2">Notification Thresholds</h2>
            <p class="text-sm mb-6" style="color:var(--color-outline)">Configure when to be alerted.</p>
            <div class="space-y-4 mb-8">
              <div v-for="opt in ['Velocity Spikes (>200%/hr)', 'Negative Sentiment Shifts', 'Daily Executive Summary', 'Trending Topic Alerts']"
                :key="opt" class="flex items-center justify-between p-4 rounded-xl border"
                style="background:rgba(255,255,255,0.03);border-color:rgba(255,255,255,0.1)">
                <span class="text-sm font-medium text-white">{{ opt }}</span>
                <div class="w-11 h-6 rounded-full relative transition-all cursor-pointer"
                  style="background:linear-gradient(135deg,#a078ff,#7b42ff)">
                  <div class="w-4 h-4 bg-white rounded-full absolute top-1 right-1 shadow-sm" />
                </div>
              </div>
            </div>
            <div class="flex gap-4">
              <button @click="step = 1" class="flex-1 py-4 rounded-xl text-sm font-semibold border transition-all"
                style="border-color:rgba(255,255,255,0.12);color:var(--color-outline)">Back</button>
              <button @click="handleComplete" :disabled="loading"
                class="flex-1 py-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
                style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 25px rgba(160,120,255,0.25)">
                <Loader2 v-if="loading" :size="16" class="animate-spin" />
                <template v-else>Enter Command Center <ArrowRight :size="16" /></template>
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>
