<script setup lang="ts">
import { useColorMode } from '@vueuse/core'
import { Sun, Moon } from 'lucide-vue-next'

const mode = useColorMode({
  attribute: 'class',
  modes: { dark: 'dark', light: '' },
})

function toggle() {
  mode.value = mode.value === 'dark' ? 'light' : 'dark'
}
</script>

<template>
  <button
    @click="toggle"
    class="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
    :style="{
      background: 'rgba(255,255,255,0.08)',
      border: '1px solid rgba(255,255,255,0.12)',
    }"
    :aria-label="mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
  >
    <Sun v-if="mode === 'dark'" :size="16" class="text-amber-400" />
    <Moon v-else :size="16" style="color: #d0bcff" />
  </button>
</template>
