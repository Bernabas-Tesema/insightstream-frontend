<script setup lang="ts">
import GlassCard from '@/components/GlassCard.vue'
import { CalendarClock, Plus, Clock, Crown } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
          <CalendarClock :size="22" style="color:#7bd0ff" /> Scheduled Reports
        </h1>
        <p class="text-sm mt-1" style="color:var(--color-outline)">Automate your intelligence briefings.</p>
      </div>
      <button v-if="auth.isPremium"
        class="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all"
        style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 20px rgba(160,120,255,0.2)">
        <Plus :size="14" /> New Report
      </button>
    </div>

    <GlassCard v-if="!auth.isPremium" class="p-8 text-center" :hover="false" style="border-color:rgba(245,158,11,0.2)">
      <Crown :size="32" style="color:#f59e0b" class="mx-auto mb-4" />
      <h3 class="text-lg font-bold mb-2" style="color:var(--color-on-surface)">Premium Feature</h3>
      <p class="text-sm mb-5" style="color:var(--color-outline)">Scheduled reports are available on the Premium plan.</p>
      <RouterLink to="/dashboard/upgrade"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold"
        style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:var(--color-on-surface)">
        Upgrade to Premium
      </RouterLink>
    </GlassCard>

    <template v-else>
      <GlassCard class="p-8 text-center" :hover="false">
        <Clock :size="32" style="color:var(--color-outline-variant)" class="mx-auto mb-4" />
        <h3 class="font-semibold mb-2" style="color:var(--color-on-surface)">No scheduled reports yet</h3>
        <p class="text-sm" style="color:var(--color-outline)">Create your first automated intelligence briefing.</p>
      </GlassCard>
    </template>
  </div>
</template>
