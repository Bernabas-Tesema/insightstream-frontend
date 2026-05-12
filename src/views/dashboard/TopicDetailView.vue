<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiGetTopicById, apiGetTrendingHistory, apiGetInsights } from '@/lib/api'
import type { Topic, TopicTrendingHistory, Insight } from '@/types'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler } from 'chart.js'
import GlassCard from '@/components/GlassCard.vue'
import InsightCard from '@/components/InsightCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import EmptyState from '@/components/EmptyState.vue'
import { ArrowLeft, Activity, Target, Flame, Eye, BarChart3 } from 'lucide-vue-next'
import { format } from 'date-fns'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, Filler)

const route = useRoute()
const router = useRouter()

const topicId = route.params.id as string
const topic = ref<Topic | null>(null)
const history = ref<TopicTrendingHistory[]>([])
const recentInsights = ref<Insight[]>([])
const loading = ref(true)

onMounted(async () => {
  try {
    const [topicRes, historyRes, insightsRes] = await Promise.all([
      apiGetTopicById(topicId),
      apiGetTrendingHistory(topicId, 24),
      apiGetInsights({ topic_id: topicId, page: 1, item_size: 6, time_range: '7d' })
    ])
    topic.value = topicRes?.data || null
    history.value = historyRes?.data || []
    recentInsights.value = insightsRes?.data?.items || []
  } catch {
    router.push('/dashboard/topics')
  } finally {
    loading.value = false
  }
})

const chartData = {
  labels: history.value.map(h => {
    try {
      return format(new Date(h.hour), 'ha')
    } catch {
      return h.hour
    }
  }).reverse(),
  datasets: [
    {
      label: 'Trending Score',
      data: history.value.map(h => h.max_trending_score).reverse(),
      borderColor: '#a078ff',
      backgroundColor: 'rgba(160,120,255,0.1)',
      borderWidth: 2,
      pointBackgroundColor: '#d0bcff',
      pointBorderColor: 'transparent',
      pointRadius: 3,
      pointHoverRadius: 6,
      fill: true,
      tension: 0.4
    }
  ]
}

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      backgroundColor: 'rgba(11,19,38,0.9)',
      titleColor: '#d0bcff',
      bodyColor: '#fff',
      padding: 10,
      borderColor: 'rgba(160,120,255,0.2)',
      borderWidth: 1,
      displayColors: false,
    }
  },
  scales: {
    y: {
      beginAtZero: true,
      grid: { color: 'rgba(255,255,255,0.05)' },
      ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 10 } }
    },
    x: {
      grid: { display: false },
      ticks: { color: 'rgba(255,255,255,0.4)', font: { size: 10 } }
    }
  },
  interaction: {
    intersect: false,
    mode: 'index' as const,
  },
}
</script>

<template>
  <div v-if="loading" class="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>

  <div v-else-if="topic" class="space-y-6">
    <button @click="router.back()" class="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white" style="color:var(--color-outline)">
      <ArrowLeft :size="16" /> Back
    </button>

    <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3 text-[10px] font-bold uppercase tracking-[0.2em]"
          :style="topic.is_active ? 'background:rgba(78,222,163,0.1);border:1px solid rgba(78,222,163,0.2);color:#4edea3' : 'background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:var(--color-outline)'">
          {{ topic.is_active ? 'Active Domain' : 'Inactive Domain' }}
        </div>
        <h1 class="text-3xl font-bold flex items-center gap-3" style="color:var(--color-on-surface)">
          {{ topic.name }}
        </h1>
      </div>
    </div>

    <!-- Analytics Overview -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <GlassCard class="p-5" :hover="false">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(208,188,255,0.1);border:1px solid rgba(208,188,255,0.2)">
            <Flame :size="18" style="color:#d0bcff" />
          </div>
          <p class="text-xs font-semibold uppercase tracking-widest" style="color:var(--color-outline)">Peak Score (24h)</p>
        </div>
        <p class="text-3xl font-black text-white">
          {{ history.length ? Math.max(...history.map(h => h.max_trending_score)).toFixed(0) : 0 }}
        </p>
      </GlassCard>

      <GlassCard class="p-5" :hover="false">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(78,222,163,0.1);border:1px solid rgba(78,222,163,0.2)">
            <Eye :size="18" style="color:#4edea3" />
          </div>
          <p class="text-xs font-semibold uppercase tracking-widest" style="color:var(--color-outline)">Total Views (24h)</p>
        </div>
        <p class="text-3xl font-black text-white">
          {{ history.length ? history.reduce((a, b) => a + b.avg_views, 0).toLocaleString(undefined, { maximumFractionDigits: 0 }) : 0 }}
        </p>
      </GlassCard>

      <GlassCard class="p-5" :hover="false">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(123,208,255,0.1);border:1px solid rgba(123,208,255,0.2)">
            <Target :size="18" style="color:#7bd0ff" />
          </div>
          <p class="text-xs font-semibold uppercase tracking-widest" style="color:var(--color-outline)">Insights Captured</p>
        </div>
        <p class="text-3xl font-black text-white">
          {{ history.length ? history.reduce((a, b) => a + b.article_count, 0) : 0 }}
        </p>
      </GlassCard>
    </div>

    <!-- Chart -->
    <GlassCard class="p-6" :hover="false">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-lg font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
          <Activity :size="18" style="color:#d0bcff" /> Trending Velocity (Last 24 Hours)
        </h2>
      </div>
      <div v-if="history.length" class="h-[300px] w-full">
        <Line :data="chartData" :options="chartOptions" />
      </div>
      <div v-else class="h-[300px] flex items-center justify-center">
        <p class="text-sm" style="color:var(--color-outline)">No trending data available for the last 24 hours.</p>
      </div>
    </GlassCard>

    <!-- Recent Insights -->
    <div>
      <h2 class="text-lg font-bold mb-4" style="color:var(--color-on-surface)">Recent Signals</h2>
      <div v-if="recentInsights.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <InsightCard v-for="(insight, i) in recentInsights" :key="insight.id" :insight="insight" :index="i" />
      </div>
      <EmptyState v-else :icon="BarChart3" title="No recent insights" description="We haven't detected any signals for this topic recently." />
    </div>

  </div>
</template>
