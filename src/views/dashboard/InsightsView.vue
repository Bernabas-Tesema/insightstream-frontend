<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { apiGetInsights, apiGetMyProfile } from '@/lib/api'
import type { Insight, PaginationMeta } from '@/types'
import InsightCard from '@/components/InsightCard.vue'
import GlassCard from '@/components/GlassCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import EmptyState from '@/components/EmptyState.vue'
import { BookOpen, ChevronLeft, ChevronRight, Filter } from 'lucide-vue-next'

const insights = ref<Insight[]>([])
const topics = ref<{id:string;name:string}[]>([])
const meta = ref<PaginationMeta | null>(null)
const loading = ref(true)

const filters = ref({ topic_id: '', sentiment: '', time_range: '24h', page: 1, item_size: 12 })
const timeRanges = [{ label: '24h', value: '24h' }, { label: '7d', value: '7d' }, { label: '30d', value: '30d' }, { label: 'All', value: 'all' }]
const sentiments = [{ label: 'All', value: '' }, { label: 'Good', value: 'Good' }, { label: 'Bad', value: 'Bad' }, { label: 'Neutral', value: 'Neither' }]

async function fetchInsights() {
  loading.value = true
  try {
    const p: Record<string, unknown> = { page: filters.value.page, item_size: filters.value.item_size, time_range: filters.value.time_range }
    if (filters.value.topic_id) p.topic_id = filters.value.topic_id
    if (filters.value.sentiment) p.sentiment = filters.value.sentiment
    const res = await apiGetInsights(p as Parameters<typeof apiGetInsights>[0])
    insights.value = res.data?.items || []
    meta.value = res.data?.meta || null
  } catch { insights.value = [] }
  finally { loading.value = false }
}

onMounted(async () => {
  // Only load the user's selected topics, not all active topics
  const profileRes = await apiGetMyProfile()
  topics.value = profileRes.data?.topics || []
  fetchInsights()
})

watch(filters, () => fetchInsights(), { deep: true })
function setPage(p: number) { if (p >= 1 && (!meta.value || p <= meta.value.total_pages)) filters.value.page = p }
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold mb-1" style="color:var(--color-on-surface)">Insights Feed</h1>
      <p class="text-sm" style="color:var(--color-outline)">Browse all insights filtered to your topics.</p>
    </div>

    <!-- Filter bar -->
    <GlassCard class="p-4" :hover="false">
      <div class="flex flex-wrap gap-3 items-center">
        <Filter :size="16" style="color:var(--color-outline)" />

        <!-- Time range -->
        <div class="flex gap-1 rounded-xl p-1" style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08)">
          <button v-for="t in timeRanges" :key="t.value"
            @click="filters.time_range = t.value; filters.page = 1"
            class="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            :style="filters.time_range === t.value
              ? 'background:linear-gradient(135deg,#a078ff,#7b42ff);color:var(--color-on-surface)'
              : 'color:var(--color-outline)'">
            {{ t.label }}
          </button>
        </div>

        <!-- Sentiment -->
        <select v-model="filters.sentiment"
          class="rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none transition-all obsidian-input cursor-pointer">
          <option v-for="s in sentiments" :key="s.value" :value="s.value">{{ s.label }}</option>
        </select>

        <!-- Topic -->
        <select v-model="filters.topic_id"
          class="rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none transition-all obsidian-input cursor-pointer">
          <option value="">All Topics</option>
          <option v-for="t in topics" :key="t.id" :value="t.id">{{ t.name }}</option>
        </select>

        <span v-if="meta" class="ml-auto text-xs" style="color:var(--color-outline)">
          {{ meta.total_items }} insights
        </span>
      </div>
    </GlassCard>

    <!-- Results -->
    <div v-if="loading" class="flex justify-center py-20"><LoadingSpinner size="lg" /></div>

    <div v-else-if="insights.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      <InsightCard v-for="(insight, i) in insights" :key="insight.id" :insight="insight" :index="i" />
    </div>

    <EmptyState v-else :icon="BookOpen" title="No insights found" description="Try adjusting your filters or time range." />

    <!-- Pagination -->
    <div v-if="meta && meta.total_pages > 1" class="flex items-center justify-center gap-2">
      <button @click="setPage(filters.page - 1)" :disabled="filters.page <= 1"
        class="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-30"
        style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1)">
        <ChevronLeft :size="16" style="color:var(--color-on-surface-variant)" />
      </button>
      <span class="text-sm px-4" style="color:var(--color-outline)">{{ filters.page }} / {{ meta.total_pages }}</span>
      <button @click="setPage(filters.page + 1)" :disabled="filters.page >= meta.total_pages"
        class="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-30"
        style="background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1)">
        <ChevronRight :size="16" style="color:var(--color-on-surface-variant)" />
      </button>
    </div>
  </div>
</template>
