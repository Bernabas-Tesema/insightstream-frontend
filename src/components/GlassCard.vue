<script setup lang="ts">
withDefaults(defineProps<{
  className?: string
  hover?: boolean
  delay?: number
}>(), { hover: true, delay: 0 })
</script>

<template>
  <div
    class="glass-card rounded-2xl"
    :class="[className, hover ? 'glass-card-hover cursor-default' : '']"
    v-motion
    :initial="{ opacity: 0, y: 16 }"
    :visibleOnce="{ opacity: 1, y: 0, transition: { delay: delay * 1000, duration: 400 } }"
  >
    <slot />
  </div>
</template>
