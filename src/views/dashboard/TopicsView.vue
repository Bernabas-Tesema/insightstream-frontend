<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { apiGetActiveTopics, apiSelectTopics, APIError } from '@/lib/api'
import type { Topic } from '@/types'
import GlassCard from '@/components/GlassCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { toast } from 'vue-sonner'
import { Tags, Check, Plus, Loader2 } from 'lucide-vue-next'

const topics = ref<Topic[]>([])
const selected = ref<Set<string>>(new Set())
const loading = ref(true)
const saving = ref(false)

onMounted(async () => {
  try {
    const res = await apiGetActiveTopics(1, 100)
    topics.value = res.data?.items || []
  } catch { toast.error('Failed to load topics') }
  finally { loading.value = false }
})

function toggleTopic(id: string) {
  const s = new Set(selected.value)
  s.has(id) ? s.delete(id) : s.add(id)
  selected.value = s
}

async function saveTopics() {
  if (selected.value.size === 0) return
  saving.value = true
  try {
    await apiSelectTopics({ ids: Array.from(selected.value) })
    toast.success(`Added ${selected.value.size} topic(s) to your stream.`)
    selected.value = new Set()
  } catch (err) {
    toast.error(err instanceof APIError ? err.message : 'Failed to save topics')
  } finally { saving.value = false }
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
          <Tags :size="22" style="color:#d0bcff" /> Intelligence Domains
        </h1>
        <p class="text-sm mt-1" style="color:var(--color-outline)">Select topics to monitor across global networks.</p>
      </div>
      <button v-if="selected.size > 0" @click="saveTopics" :disabled="saving"
        class="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
        style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 20px rgba(160,120,255,0.25)">
        <Loader2 v-if="saving" :size="14" class="animate-spin" />
        <Plus v-else :size="14" />
        Add {{ selected.size }} Topic{{ selected.size > 1 ? 's' : '' }}
      </button>
    </div>

    <div v-if="loading" class="flex justify-center py-20"><LoadingSpinner size="lg" /></div>
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      <div v-for="(topic, i) in topics" :key="topic.id"
        v-motion :initial="{ opacity:0, y:16 }" :visibleOnce="{ opacity:1, y:0, transition:{ delay: i * 40 } }"
        class="glass-card rounded-xl p-5 text-left transition-all relative overflow-hidden group flex flex-col"
        :style="selected.has(topic.id) ? 'border-color:rgba(160,120,255,0.5);background:rgba(160,120,255,0.08)' : ''">
        <button @click="toggleTopic(topic.id)" class="absolute top-3 right-3 z-10">
          <div class="w-6 h-6 rounded-full flex items-center justify-center transition-all hover:scale-110"
            :style="selected.has(topic.id) ? 'background:linear-gradient(135deg,#a078ff,#7b42ff)' : 'background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1)'">
            <Check v-if="selected.has(topic.id)" :size="12" class="text-white" />
            <Plus v-else :size="12" style="color:var(--color-outline)" />
          </div>
        </button>
        <div class="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
          :style="selected.has(topic.id) ? 'background:rgba(160,120,255,0.2)' : 'background:rgba(255,255,255,0.06)'">
          <Tags :size="18" :style="{ color: selected.has(topic.id) ? '#d0bcff' : 'rgba(255,255,255,0.35)' }" />
        </div>
        <div class="flex-1">
          <p class="font-semibold text-sm" :style="{ color: selected.has(topic.id) ? '#d0bcff' : 'var(--color-on-surface)' }">{{ topic.name }}</p>
          <p class="text-[10px] mt-1 uppercase tracking-widest" style="color:var(--color-outline)">Active</p>
        </div>
        <div class="mt-4 pt-4 border-t" style="border-color:rgba(255,255,255,0.08)">
          <router-link :to="`/dashboard/topics/${topic.id}`"
            class="text-xs font-semibold flex items-center gap-1 transition-colors hover:underline"
            style="color:#d0bcff">
            View Analytics &rarr;
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
