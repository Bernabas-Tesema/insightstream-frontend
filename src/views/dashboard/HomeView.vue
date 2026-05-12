<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiGetTrendingInsights, apiGetInsights } from '@/lib/api'
import type { Insight, TrendingInsightsResponse } from '@/types'
import InsightCard from '@/components/InsightCard.vue'
import GlassCard from '@/components/GlassCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import EmptyState from '@/components/EmptyState.vue'
import { TrendingUp, Eye, Flame, Zap, ArrowRight, Crown, Sparkles, BarChart3, Activity } from 'lucide-vue-next'

const auth = useAuthStore()
const trending = ref<Insight[]>([])
const recent = ref<Insight[]>([])
const totalTrending = ref(0)
const loading = ref(true)

onMounted(async () => {
  try {
    const [tRes, iRes] = await Promise.all([
      apiGetTrendingInsights(undefined, 6),
      apiGetInsights({ page: 1, item_size: 4, time_range: '24h' }),
    ])
    const tData = tRes.data as unknown as TrendingInsightsResponse
    trending.value = tData?.insights || []
    totalTrending.value = tData?.total_trending || 0
    recent.value = iRes.data?.items || []
  } catch { /* silent */ }
  finally { loading.value = false }
})

const stats = computed(() => [
  { label: 'Trending Now', value: totalTrending.value, icon: Flame, color: '#d0bcff', bg: 'rgba(208,188,255,0.1)' },
  { label: 'Est. Total Views', value: trending.value.reduce((a, i) => a + i.estimated_views, 0).toLocaleString(), icon: Eye, color: '#4edea3', bg: 'rgba(78,222,163,0.1)' },
  { label: 'Avg Score', value: trending.value.length ? (trending.value.reduce((a, i) => a + i.trending_score, 0) / trending.value.length).toFixed(0) : '0', icon: TrendingUp, color: '#7bd0ff', bg: 'rgba(123,208,255,0.1)' },
  { label: 'Sources Active', value: new Set(trending.value.map(i => i.source_id)).size, icon: Zap, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
])

const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
</script>

<template>
  <div v-if="loading" class="flex items-center justify-center min-h-[60vh]">
    <LoadingSpinner size="lg" />
  </div>

  <div v-else class="space-y-8">
    <!-- Welcome Banner -->
    <GlassCard class="p-6 md:p-8 obsidian-gradient relative overflow-hidden" :hover="false">
      <div class="absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none"
        style="background:rgba(160,120,255,0.06)" />
      <div class="relative z-10">
        <div class="flex items-center gap-2 mb-1" style="color:#d0bcff">
          <Sparkles :size="16" />
          <span class="text-xs font-bold uppercase tracking-[0.15em]">{{ today }}</span>
        </div>
        <h1 class="text-2xl md:text-3xl font-bold mb-2" style="color:var(--color-on-surface)">
          Welcome back, {{ auth.displayName }}
        </h1>
        <p class="text-sm max-w-lg" style="color:var(--color-outline)">
          Your intelligence feed is active. Here's what's trending across your selected topics.
        </p>
      </div>
    </GlassCard>

    <!-- Stats -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <GlassCard v-for="(s, i) in stats" :key="s.label" class="p-5" :delay="i * 0.05">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center"
            :style="{ background: s.bg, border: `1px solid ${s.color}20` }">
            <component :is="s.icon" :size="18" :style="{ color: s.color }" />
          </div>
        </div>
        <p class="text-2xl font-bold" style="color:var(--color-on-surface)">{{ s.value }}</p>
        <p class="text-xs mt-1" style="color:var(--color-outline)">{{ s.label }}</p>
      </GlassCard>
    </div>

    <!-- Premium upgrade banner -->
    <GlassCard v-if="!auth.isPremium" class="p-6" :hover="false" style="border-color:rgba(245,158,11,0.2)">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center"
            style="background:linear-gradient(135deg,rgba(245,158,11,0.2),rgba(234,88,12,0.2));border:1px solid rgba(245,158,11,0.2)">
            <Crown :size="24" style="color:#f59e0b" />
          </div>
          <div>
            <h3 class="font-bold" style="color:var(--color-on-surface)">Unlock Premium Intelligence</h3>
            <p class="text-sm" style="color:var(--color-outline)">Get AI summaries, unlimited topics, and scheduled reports.</p>
          </div>
        </div>
        <RouterLink to="/dashboard/upgrade"
          class="px-6 py-2.5 rounded-xl font-bold text-sm whitespace-nowrap transition-all active:scale-95"
          style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;box-shadow:0 0 20px rgba(245,158,11,0.25)">
          Upgrade Now
        </RouterLink>
      </div>
    </GlassCard>

    <!-- Trending insights -->
    <div>
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
          <Flame :size="20" style="color:#d0bcff" /> Trending Now
        </h2>
        <RouterLink to="/dashboard/trending" class="text-xs font-semibold flex items-center gap-1 hover:underline" style="color:#d0bcff">
          View All <ArrowRight :size="12" />
        </RouterLink>
      </div>
      <div v-if="trending.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <InsightCard v-for="(insight, i) in trending.slice(0,6)" :key="insight.id" :insight="insight" :index="i" />
      </div>
      <EmptyState v-else :icon="TrendingUp" title="No trending insights yet"
        description="Select some topics to start receiving insights." >
        <RouterLink to="/dashboard/topics" class="text-sm font-semibold mt-2 inline-block hover:underline" style="color:#d0bcff">
          Browse Topics →
        </RouterLink>
      </EmptyState>
    </div>

    <!-- Latest insights -->
    <div>
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-lg font-bold" style="color:var(--color-on-surface)">Latest Insights</h2>
        <RouterLink to="/dashboard/insights" class="text-xs font-semibold flex items-center gap-1 hover:underline" style="color:#d0bcff">
          View Feed <ArrowRight :size="12" />
        </RouterLink>
      </div>
      <div v-if="recent.length" class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InsightCard v-for="(insight, i) in recent" :key="insight.id" :insight="insight" :index="i" />
      </div>
      <EmptyState v-else title="No recent insights" description="Your feed will populate as data comes in." />
    </div>
  </div>
</template>
