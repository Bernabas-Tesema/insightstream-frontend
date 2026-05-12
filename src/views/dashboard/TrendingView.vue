<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { apiGetTrendingInsights, apiGetMyProfile } from '@/lib/api'
import type { Insight } from '@/types'
import InsightCard from '@/components/InsightCard.vue'
import GlassCard from '@/components/GlassCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import EmptyState from '@/components/EmptyState.vue'
import { Flame, TrendingUp } from 'lucide-vue-next'

const trending = ref<Insight[]>([])
const topics = ref<{id:string;name:string}[]>([])
const selectedTopic = ref('')
const loading = ref(true)
const total = ref(0)

async function fetchTrending() {
  loading.value = true
  try {
    const res = await apiGetTrendingInsights(selectedTopic.value || undefined, 30)
    const d = res.data as { insights: Insight[]; total_trending: number }
    trending.value = d?.insights || []
    total.value = d?.total_trending || 0
  } catch { trending.value = [] }
  finally { loading.value = false }
}

onMounted(async () => {
  const profileRes = await apiGetMyProfile()
  topics.value = profileRes.data?.topics || []
  fetchTrending()
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
          <Flame :size="22" style="color:#d0bcff" /> Trending Now
        </h1>
        <p class="text-sm mt-1" style="color:var(--color-outline)">{{ total }} insights trending across global networks</p>
      </div>
      <!-- Topic filter chips -->
      <div class="flex flex-wrap gap-2">
        <button @click="selectedTopic = ''; fetchTrending()"
          class="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
          :style="!selectedTopic ? 'background:linear-gradient(135deg,#a078ff,#7b42ff);color:var(--color-on-surface)' : 'background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:var(--color-outline)'">
          All
        </button>
        <button v-for="t in topics.slice(0, 8)" :key="t.id"
          @click="selectedTopic = t.id; fetchTrending()"
          class="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
          :style="selectedTopic === t.id ? 'background:linear-gradient(135deg,#a078ff,#7b42ff);color:var(--color-on-surface)' : 'background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:var(--color-outline)'">
          {{ t.name }}
        </button>
      </div>
    </div>

    <div v-if="loading" class="flex justify-center py-20"><LoadingSpinner size="lg" /></div>

    <div v-else-if="trending.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <InsightCard v-for="(insight, i) in trending" :key="insight.id" :insight="insight" :index="i" />
    </div>

    <EmptyState v-else :icon="TrendingUp" title="No trending content" description="Select a different topic or check back later." />
  </div>
</template>
