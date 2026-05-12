<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' | 'lg' }>(), { size: 'md' })
const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' }
</script>

<template>
  <div class="flex items-center justify-center">
    <div
      class="rounded-full border-2 animate-spin"
      :class="sizes[size]"
      style="border-color: rgba(208,188,255,0.2); border-top-color: #d0bcff;"
    />
  </div>
</template>
