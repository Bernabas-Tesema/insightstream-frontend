<script setup lang="ts">
import GlassCard from '@/components/GlassCard.vue'
import { Bell, TrendingUp, Sparkles, CalendarClock, AlertTriangle } from 'lucide-vue-next'
import { formatDistanceToNow } from 'date-fns'
import type { Alert } from '@/types'

// Mock alerts since backend alerts endpoint is not in v1 user API
const alerts: Alert[] = [
  { id: '1', user_id: '', insight_id: null, type: 'trending_spike', title: 'Trending Spike Detected', message: 'Artificial Intelligence topic has seen a 320% volume increase in the last hour.', is_read: false, created_at: new Date(Date.now() - 1000 * 60 * 15).toISOString() },
  { id: '2', user_id: '', insight_id: null, type: 'negative_sentiment', title: 'Sentiment Shift Alert', message: 'Global Markets topic showing increased negative sentiment (68%) over last 6 hours.', is_read: false, created_at: new Date(Date.now() - 1000 * 60 * 45).toISOString() },
  { id: '3', user_id: '', insight_id: null, type: 'ai_summary_ready', title: 'AI Summary Ready', message: 'Executive briefing for "Crypto & Web3" is now available.', is_read: true, created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString() },
  { id: '4', user_id: '', insight_id: null, type: 'scheduled_report', title: 'Daily Report Generated', message: 'Your daily intelligence digest for May 2 is ready.', is_read: true, created_at: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString() },
]

const typeConfig: Record<string, { icon: typeof Bell; color: string; bg: string }> = {
  trending_spike: { icon: TrendingUp, color: '#d0bcff', bg: 'rgba(208,188,255,0.1)' },
  negative_sentiment: { icon: AlertTriangle, color: '#ffb4ab', bg: 'rgba(255,180,171,0.1)' },
  ai_summary_ready: { icon: Sparkles, color: '#4edea3', bg: 'rgba(78,222,163,0.1)' },
  scheduled_report: { icon: CalendarClock, color: '#7bd0ff', bg: 'rgba(123,208,255,0.1)' },
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
          <Bell :size="22" style="color:#d0bcff" /> Alerts
        </h1>
        <p class="text-sm mt-1" style="color:var(--color-outline)">
          {{ alerts.filter(a => !a.is_read).length }} unread notifications
        </p>
      </div>
    </div>

    <div class="space-y-3">
      <div v-for="(alert, i) in alerts" :key="alert.id"
        v-motion :initial="{ opacity:0, x:-16 }" :visibleOnce="{ opacity:1, x:0, transition:{ delay: i * 60 } }"
        class="glass-card rounded-xl p-4 flex items-start gap-4 transition-all"
        :style="!alert.is_read ? 'border-color:rgba(208,188,255,0.2)' : ''">

        <!-- Unread dot -->
        <div class="relative shrink-0 mt-0.5">
          <div class="w-10 h-10 rounded-xl flex items-center justify-center"
            :style="{ background: typeConfig[alert.type].bg }">
            <component :is="typeConfig[alert.type].icon" :size="18" :style="{ color: typeConfig[alert.type].color }" />
          </div>
          <span v-if="!alert.is_read" class="absolute -top-1 -right-1 w-3 h-3 rounded-full"
            style="background:#4edea3;box-shadow:0 0 6px #4edea3;border:2px solid var(--color-surface-container-low)" />
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-2">
            <p class="text-sm font-semibold" :style="{ color: alert.is_read ? 'var(--color-outline)' : 'var(--color-on-surface)' }">{{ alert.title }}</p>
            <span class="text-[10px] shrink-0" style="color:var(--color-outline)">
              {{ formatDistanceToNow(new Date(alert.created_at), { addSuffix: true }) }}
            </span>
          </div>
          <p class="text-xs mt-1 leading-relaxed" style="color:var(--color-outline)">{{ alert.message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
