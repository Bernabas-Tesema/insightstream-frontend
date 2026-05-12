<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { apiGetInsights } from '@/lib/api'
import type { Insight } from '@/types'
import InsightCard from '@/components/InsightCard.vue'
import GlassCard from '@/components/GlassCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import EmptyState from '@/components/EmptyState.vue'
import { Search, X } from 'lucide-vue-next'
import { useDebounceFn } from '@vueuse/core'

const query = ref('')
const allInsights = ref<Insight[]>([])
const loading = ref(false)
const initialLoad = ref(true)

const filtered = computed(() => {
  if (!query.value.trim()) return []
  const q = query.value.toLowerCase()
  return allInsights.value.filter(i =>
    i.title.toLowerCase().includes(q) ||
    (i.summary || '').toLowerCase().includes(q)
  )
})

const doSearch = useDebounceFn(async () => {
  if (!query.value.trim()) return
  if (allInsights.value.length === 0) {
    loading.value = true
    try {
      const res = await apiGetInsights({ page: 1, item_size: 100, time_range: 'all' })
      allInsights.value = res.data?.items || []
    } catch { allInsights.value = [] }
    finally { loading.value = false }
  }
}, 400)

function onInput() { initialLoad.value = false; doSearch() }
</script>

<template>
  <div class="space-y-6">
    <div>
      <h1 class="text-2xl font-bold mb-1" style="color:var(--color-on-surface)">Search Insights</h1>
      <p class="text-sm" style="color:var(--color-outline)">Search across your insight feed in real-time.</p>
    </div>

    <GlassCard class="p-4" :hover="false">
      <div class="flex items-center gap-3">
        <Search :size="18" style="color:var(--color-outline)" />
        <input v-model="query" @input="onInput"
          type="text" placeholder="Search insights by title or content..."
          class="flex-1 bg-transparent text-sm focus:outline-none"
          style="color:var(--color-on-surface)" />
        <button v-if="query" @click="query = ''; initialLoad = true"
          class="transition-colors" style="color:var(--color-outline)">
          <X :size="16" />
        </button>
      </div>
    </GlassCard>

    <div v-if="loading" class="flex justify-center py-20"><LoadingSpinner size="lg" /></div>

    <template v-else-if="!initialLoad">
      <p v-if="query && filtered.length" class="text-sm" style="color:var(--color-outline)">
        {{ filtered.length }} result{{ filtered.length !== 1 ? 's' : '' }} for "{{ query }}"
      </p>
      <div v-if="filtered.length" class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <InsightCard v-for="(insight, i) in filtered" :key="insight.id" :insight="insight" :index="i" />
      </div>
      <EmptyState v-else-if="query" :icon="Search" title="No results found" :description="`No insights match '${query}'`" />
    </template>

    <div v-else class="text-center py-16" style="color:var(--color-outline)">
      <Search :size="40" class="mx-auto mb-4 opacity-30" />
      <p class="text-sm">Start typing to search your insight feed...</p>
    </div>
  </div>
</template>
