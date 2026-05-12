<script setup lang="ts">
import { RouterView } from 'vue-router'
import { Toaster } from 'vue-sonner'
</script>

<template>
  <RouterView v-slot="{ Component, route }">
    <Transition name="page" mode="out-in">
      <component :is="Component" :key="route.path" />
    </Transition>
  </RouterView>
  <Toaster
    position="top-right"
    :toastOptions="{
      style: {
        background: '#171f33',
        border: '1px solid rgba(255,255,255,0.1)',
        color: '#dae2fd',
      },
    }"
    richColors
  />
</template>
