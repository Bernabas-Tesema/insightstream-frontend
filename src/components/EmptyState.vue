<script setup lang="ts">
import type { Component } from 'vue'
defineProps<{ icon?: Component; title?: string; description?: string }>()
</script>

<template>
  <div class="glass-card rounded-2xl p-10 text-center flex flex-col items-center gap-3">
    <div v-if="$slots.icon || icon"
      class="w-14 h-14 rounded-2xl flex items-center justify-center mb-2"
      style="background: rgba(208,188,255,0.08); border: 1px solid rgba(208,188,255,0.15)">
      <slot name="icon">
        <component :is="icon" :size="24" style="color: rgba(208,188,255,0.5)" />
      </slot>
    </div>
    <h3 class="text-base font-semibold" style="color: var(--color-on-surface)">
      {{ title || 'Nothing here yet' }}
    </h3>
    <p class="text-sm" style="color: var(--color-outline)">
      {{ description || 'Data will appear here once available.' }}
    </p>
    <slot />
  </div>
</template>
