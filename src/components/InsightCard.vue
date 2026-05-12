<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { TrendingUp, Eye, ExternalLink, Flame } from 'lucide-vue-next'
import SentimentBadge from './SentimentBadge.vue'
import type { Insight } from '@/types'
import { formatDistanceToNow } from 'date-fns'

const props = defineProps<{ insight: Insight; index?: number }>()

const timeAgo = computed(() =>
  formatDistanceToNow(new Date(props.insight.published_at), { addSuffix: true })
)
const scoreWidth = computed(() => Math.min(100, props.insight.trending_score).toFixed(0))
</script>

<template>
  <div
    class="form-card rounded-2xl overflow-hidden flex flex-col"
    v-motion
    :initial="{ opacity: 0, y: 20 }"
    :visibleOnce="{ opacity: 1, y: 0, transition: { delay: (index || 0) * 60, duration: 350 } }"
  >
    <!-- Accent line -->
    <div class="h-[2px] w-full" :style="{
      background: insight.is_trending
        ? 'linear-gradient(90deg, transparent, var(--color-primary-fixed-dim), transparent)'
        : 'linear-gradient(90deg, transparent, var(--color-outline-variant), transparent)'
    }" />

    <div class="p-5 flex flex-col flex-1 gap-3">
      <!-- Header -->
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-center gap-2 flex-wrap">
          <SentimentBadge :sentiment="insight.sentiment" />
          <span v-if="insight.is_trending" class="badge badge-trending flex items-center gap-1">
            <Flame :size="10" /> Trending
          </span>
        </div>
        <span class="text-[10px] shrink-0" style="color:var(--color-outline)">{{ timeAgo }}</span>
      </div>

      <!-- Title -->
      <RouterLink :to="`/dashboard/insights/${insight.id}`" class="group">
        <h3 class="text-sm font-semibold leading-snug transition-colors group-hover:text-[var(--color-primary-fixed-dim)]"
          style="color: var(--color-on-surface)">
          {{ insight.title }}
        </h3>
      </RouterLink>

      <!-- Summary -->
      <p v-if="insight.summary" class="text-xs leading-relaxed line-clamp-2"
        style="color:var(--color-outline)">
        {{ insight.summary }}
      </p>

      <!-- Score bar -->
      <div>
        <div class="flex justify-between items-center mb-1">
          <span class="text-[10px] font-semibold uppercase tracking-wider" style="color:var(--color-outline)">Trending Score</span>
          <span class="text-[10px] font-bold" style="color: var(--color-primary-fixed-dim)">{{ insight.trending_score.toFixed(0) }}</span>
        </div>
        <div class="h-1 rounded-full" style="background: var(--color-surface-container-high)">
          <div class="h-1 rounded-full transition-all duration-700"
            :style="{ width: `${scoreWidth}%`, background: 'linear-gradient(90deg, #a078ff, #4edea3)' }" />
        </div>
      </div>

      <!-- Footer -->
      <div class="flex items-center justify-between pt-1 mt-auto">
        <div class="flex items-center gap-3">
          <span class="flex items-center gap-1 text-[11px]" style="color:var(--color-outline)">
            <Eye :size="11" /> {{ insight.estimated_views.toLocaleString() }}
          </span>
          <span class="flex items-center gap-1 text-[11px]" style="color:var(--color-outline)">
            <TrendingUp :size="11" /> {{ insight.source_count }} sources
          </span>
        </div>
        <a :href="insight.url" target="_blank" rel="noopener noreferrer"
          class="flex items-center gap-1 text-[11px] font-semibold transition-colors hover:text-[var(--color-tertiary)]"
          style="color:var(--color-outline)">
          Read <ExternalLink :size="10" />
        </a>
      </div>
    </div>
  </div>
</template>
