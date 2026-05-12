<script setup lang="ts">
import { ref } from 'vue'
import { RouterView } from 'vue-router'
import DashboardSidebar from '@/components/DashboardSidebar.vue'
import DashboardNavbar from '@/components/DashboardNavbar.vue'

const sidebarOpen = ref(false)
</script>

<template>
  <div class="h-screen overflow-hidden flex" style="background: var(--color-background)">
    <DashboardSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

    <div class="flex-1 flex flex-col min-w-0">
      <DashboardNavbar :on-menu-click="() => (sidebarOpen = true)" />

      <main class="flex-1 overflow-y-auto p-6 md:p-8">
        <RouterView v-slot="{ Component, route }">
          <Transition name="page" mode="out-in">
            <component :is="Component" :key="route.path" />
          </Transition>
        </RouterView>
      </main>
    </div>
  </div>
</template>
