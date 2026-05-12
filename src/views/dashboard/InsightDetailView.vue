<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { apiGetInsightDetail, apiGenerateAISummary, apiGetInsightEngagementHistory, APIError } from '@/lib/api'
import { useAuthStore } from '@/stores/auth'
import type { InsightDetail } from '@/types'
import { Line, Radar } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, Title, Tooltip, Legend, Filler } from 'chart.js'
import SentimentBadge from '@/components/SentimentBadge.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import GlassCard from '@/components/GlassCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import { toast } from 'vue-sonner'
import { ArrowLeft, ExternalLink, Flame, Eye, TrendingUp, Sparkles, Loader2, Crown, Rss, Layers, Activity, Target } from 'lucide-vue-next'
import { formatDistanceToNow, format } from 'date-fns'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, RadialLinearScale, Title, Tooltip, Legend, Filler)

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const insight = ref<InsightDetail | null>(null)
const history = ref<{timestamp:string,estimated_views:number,trending_score:number}[]>([])
const loading = ref(true)
const summaryLoading = ref(false)
const aiSummary = ref('')

onMounted(async () => {
  try {
    const id = route.params.id as string
    const [res, histRes] = await Promise.all([
      apiGetInsightDetail(id),
      apiGetInsightEngagementHistory(id)
    ])
    insight.value = res.data || null
    aiSummary.value = insight.value?.ai_summary || ''
    history.value = histRes.data || []
  } catch { router.push('/dashboard/insights') }
  finally { loading.value = false }
})

// Charts Configuration
const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { intersect: false, mode: 'index' as const },
  scales: {
    y: { grid: { color: 'rgba(255,255,255,0.05)' }, border: { display: false }, ticks: { color: 'rgba(255,255,255,0.5)' } },
    x: { grid: { display: false }, border: { display: false }, ticks: { color: 'rgba(255,255,255,0.5)', maxRotation: 0 } }
  },
  plugins: { legend: { display: false }, tooltip: { backgroundColor: 'rgba(11,19,38,0.9)', titleColor: '#d0bcff', bodyColor: '#fff', padding: 12, borderColor: 'rgba(160,120,255,0.2)', borderWidth: 1 } }
}

const radarOptions = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    r: { 
      grid: { color: 'rgba(255,255,255,0.1)' },
      angleLines: { color: 'rgba(255,255,255,0.1)' },
      pointLabels: { color: 'rgba(255,255,255,0.6)', font: { size: 12 } },
      ticks: { display: false, max: 100 }
    }
  },
  plugins: { legend: { display: false } }
}

const historyChartData = computed(() => {
  if (!history.value.length) return null
  return {
    labels: history.value.map(h => format(new Date(h.timestamp), 'HH:mm')),
    datasets: [{
      label: 'Trending Score',
      data: history.value.map(h => h.trending_score),
      borderColor: '#4edea3',
      backgroundColor: 'rgba(78,222,163,0.15)',
      fill: true,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 4
    }]
  }
})

const componentsChartData = computed(() => {
  if (!insight.value) return null
  // Calculate relative scores for the radar chart based on current state
  const hoursSincePublish = (new Date().getTime() - new Date(insight.value.published_at).getTime()) / 3600000
  const decayFactor = Math.max(0, 100 - (hoursSincePublish * 2)) // Roughly decay to 0 over 50 hours
  const viewsFactor = Math.min(100, (insight.value.estimated_views / 10000) * 100)
  const sourceFactor = Math.min(100, insight.value.source_count * 20)
  
  return {
    labels: ['Base Engagement', 'Freshness (Decay)', 'Source Reach'],
    datasets: [{
      label: 'Score Composition',
      data: [viewsFactor, decayFactor, sourceFactor],
      backgroundColor: 'rgba(160,120,255,0.2)',
      borderColor: '#a078ff',
      pointBackgroundColor: '#d0bcff',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: '#a078ff'
    }]
  }
})

async function generateSummary() {
  if (!auth.isPremium) { toast.error('AI Summaries require a premium subscription.'); return }
  summaryLoading.value = true
  try {
    const res = await apiGenerateAISummary(route.params.id as string)
    if (res.data?.summary) aiSummary.value = res.data.summary
    else toast.info('AI summary is being generated. Check back shortly.')
  } catch (err) {
    toast.error(err instanceof APIError ? err.message : 'Failed to generate summary')
  } finally { summaryLoading.value = false }
}
</script>

<template>
  <div v-if="loading" class="flex items-center justify-center min-h-[60vh]"><LoadingSpinner size="lg" /></div>

  <div v-else-if="insight" class="max-w-3xl mx-auto space-y-6">
    <!-- Back -->
    <button @click="router.back()" class="flex items-center gap-2 text-sm font-medium transition-colors hover:text-white" style="color:var(--color-outline)">
      <ArrowLeft :size="16" /> Back to Insights
    </button>

    <!-- Header card -->
    <GlassCard class="p-6 md:p-8" :hover="false">
      <div class="flex flex-wrap gap-2 mb-4">
        <SentimentBadge :sentiment="insight.sentiment" />
        <span v-if="insight.is_trending" class="badge badge-trending flex items-center gap-1"><Flame :size="10" /> Trending</span>
      </div>
      <h1 class="text-2xl md:text-3xl font-bold mb-3 leading-snug" style="color:var(--color-on-surface)">{{ insight.title }}</h1>
      <div class="flex flex-wrap gap-4 text-xs mb-4" style="color:var(--color-outline)">
        <span class="flex items-center gap-1"><Eye :size="12" /> {{ insight.estimated_views.toLocaleString() }} views</span>
        <span class="flex items-center gap-1"><TrendingUp :size="12" /> Score: {{ insight.trending_score.toFixed(0) }}</span>
        <span>{{ formatDistanceToNow(new Date(insight.published_at), { addSuffix: true }) }}</span>
      </div>
      
      <!-- Stacked Source Logos -->
      <div v-if="insight.source_count > 0" class="flex items-center gap-3 mb-5">
        <div class="flex -space-x-2">
          <div v-for="n in Math.min(insight.source_count, 5)" :key="n" 
               class="w-8 h-8 rounded-full flex items-center justify-center border-2 border-[var(--color-surface)] shadow-md"
               style="background:var(--color-surface-container-highest)">
            <Rss v-if="n === 1" :size="12" style="color:var(--color-on-surface-variant)" />
            <Layers v-else :size="12" style="color:var(--color-outline)" />
          </div>
          <div v-if="insight.source_count > 5" 
               class="w-8 h-8 rounded-full flex items-center justify-center border-2 border-[var(--color-surface)] text-[10px] font-bold shadow-md"
               style="background:var(--color-surface-container-high);color:var(--color-on-surface-variant)">
            +{{ insight.source_count - 5 }}
          </div>
        </div>
        <p class="text-xs" style="color:var(--color-outline)">Reported by {{ insight.source_count }} source{{ insight.source_count !== 1 ? 's' : '' }}</p>
      </div>

      <a :href="insight.url" target="_blank" rel="noopener noreferrer"
        class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all"
        style="background:rgba(160,120,255,0.1);border:1px solid rgba(160,120,255,0.2);color:#d0bcff">
        Read Original Source <ExternalLink :size="14" />
      </a>
    </GlassCard>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Chart: Engagement Timeline -->
      <GlassCard class="p-6" :hover="false">
        <div class="flex items-center gap-2 mb-4">
          <Activity :size="16" style="color:#4edea3" />
          <h2 class="text-base font-bold" style="color:var(--color-on-surface)">Trend Velocity</h2>
        </div>
        <div v-if="historyChartData" class="h-48">
          <Line :data="historyChartData" :options="chartOptions" />
        </div>
        <EmptyState v-else title="No tracking data" description="Engagement history is being recorded." class="h-48" />
      </GlassCard>

      <!-- Chart: Score Components -->
      <GlassCard class="p-6" :hover="false">
        <div class="flex items-center gap-2 mb-4">
          <Target :size="16" style="color:#d0bcff" />
          <h2 class="text-base font-bold" style="color:var(--color-on-surface)">Score Composition</h2>
        </div>
        <div v-if="componentsChartData" class="h-48 relative">
          <Radar :data="componentsChartData" :options="radarOptions" />
        </div>
      </GlassCard>
    </div>

    <!-- Summary -->
    <GlassCard v-if="insight.summary" class="p-6" :hover="false">
      <h2 class="text-base font-bold mb-3" style="color:var(--color-on-surface)">Summary</h2>
      <p class="text-sm leading-relaxed" style="color:var(--color-on-surface-variant)">{{ insight.summary }}</p>
    </GlassCard>

    <!-- AI Summary Panel -->
    <GlassCard class="p-6" :hover="false" style="border-color:rgba(208,188,255,0.15)">
      <div class="flex items-center gap-2 mb-4">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center" style="background:rgba(208,188,255,0.1)">
          <Sparkles :size="16" style="color:#d0bcff" />
        </div>
        <h2 class="text-base font-bold" style="color:var(--color-on-surface)">AI Executive Summary</h2>
        <span class="badge badge-trending ml-auto">Premium</span>
      </div>

      <div v-if="aiSummary" class="text-sm leading-relaxed p-4 rounded-xl" style="background:rgba(208,188,255,0.05);border:1px solid rgba(208,188,255,0.1);color:var(--color-on-surface-variant)">
        {{ aiSummary }}
      </div>

      <div v-else-if="!auth.isPremium" class="flex flex-col items-center text-center py-6">
        <Crown :size="28" style="color:#f59e0b" class="mb-3" />
        <p class="text-sm font-semibold mb-1" style="color:var(--color-on-surface)">Premium Feature</p>
        <p class="text-xs mb-4" style="color:var(--color-outline)">Upgrade to get instant AI-powered executive briefings.</p>
        <RouterLink to="/dashboard/upgrade"
          class="px-5 py-2 rounded-xl text-sm font-bold transition-all"
          style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:var(--color-on-surface)">Upgrade Now</RouterLink>
      </div>

      <button v-else @click="generateSummary" :disabled="summaryLoading"
        class="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
        style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 20px rgba(160,120,255,0.2)">
        <Loader2 v-if="summaryLoading" :size="16" class="animate-spin" />
        <Sparkles v-else :size="16" />
        {{ summaryLoading ? 'Generating...' : 'Generate AI Summary' }}
      </button>
    </GlassCard>
  </div>
</template>
