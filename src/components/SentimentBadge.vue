<script setup lang="ts">
import { computed } from 'vue'
import type { SentimentEnum } from '@/types'

const props = defineProps<{ sentiment: SentimentEnum }>()

const cls = computed(() => ({
  'badge-good': props.sentiment === 'Good',
  'badge-bad': props.sentiment === 'Bad',
  'badge-neither': props.sentiment === 'Neither',
}))

const dot = computed(() => ({
  '#4edea3': props.sentiment === 'Good',
  '#ffb4ab': props.sentiment === 'Bad',
  '#7bd0ff': props.sentiment === 'Neither',
}))
const dotColor = computed(() => {
  if (props.sentiment === 'Good') return '#4edea3'
  if (props.sentiment === 'Bad') return '#ffb4ab'
  return '#7bd0ff'
})
</script>

<template>
  <span class="badge" :class="cls">
    <span class="w-1.5 h-1.5 rounded-full" :style="{ background: dotColor }" />
    {{ sentiment }}
  </span>
</template>
