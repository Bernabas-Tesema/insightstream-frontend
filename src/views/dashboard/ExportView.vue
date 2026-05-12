<script setup lang="ts">
import GlassCard from '@/components/GlassCard.vue'
import { Download, FileJson, FileText, Crown } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
const auth = useAuthStore()

const formats = [
  { label: 'CSV Export', icon: FileText, desc: 'Export insights as a spreadsheet-compatible CSV file.', ext: 'csv' },
  { label: 'JSON Export', icon: FileJson, desc: 'Export raw insight data as structured JSON.', ext: 'json' },
]
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
        <Download :size="22" style="color:#4edea3" /> Export Data
      </h1>
      <p class="text-sm mt-1" style="color:var(--color-outline)">Download your insights for offline analysis.</p>
    </div>

    <GlassCard v-if="!auth.isPremium" class="p-8 text-center" :hover="false" style="border-color:rgba(245,158,11,0.2)">
      <Crown :size="32" style="color:#f59e0b" class="mx-auto mb-4" />
      <h3 class="text-lg font-bold mb-2" style="color:var(--color-on-surface)">Premium Feature</h3>
      <p class="text-sm mb-5" style="color:var(--color-outline)">Data export is available on the Premium plan.</p>
      <RouterLink to="/dashboard/upgrade"
        class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold"
        style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:var(--color-on-surface)">
        Upgrade to Premium
      </RouterLink>
    </GlassCard>

    <template v-else>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <GlassCard v-for="(f, i) in formats" :key="f.ext" class="p-6" :delay="i * 0.05">
          <div class="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
            style="background:rgba(78,222,163,0.1);border:1px solid rgba(78,222,163,0.15)">
            <component :is="f.icon" :size="22" style="color:#4edea3" />
          </div>
          <h3 class="font-bold mb-1" style="color:var(--color-on-surface)">{{ f.label }}</h3>
          <p class="text-sm mb-5" style="color:var(--color-outline)">{{ f.desc }}</p>
          <button class="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style="background:rgba(78,222,163,0.1);border:1px solid rgba(78,222,163,0.2);color:#4edea3">
            <Download :size="14" /> Export as .{{ f.ext }}
          </button>
        </GlassCard>
      </div>
    </template>
  </div>
</template>
