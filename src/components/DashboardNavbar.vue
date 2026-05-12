<script setup lang="ts">
import { useRoute } from 'vue-router'
import { computed } from 'vue'
import ThemeToggle from './ThemeToggle.vue'
import NotificationDropdown from './NotificationDropdown.vue'
import { Menu, Search, ChevronRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

defineProps<{ onMenuClick: () => void }>()

const route = useRoute()

// Build breadcrumb from path
const breadcrumb = computed(() => {
  const parts = route.path.replace('/dashboard', '').split('/').filter(Boolean)
  if (parts.length === 0) return 'Dashboard'
  return parts[parts.length - 1]
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
})
</script>

<template>
  <header class="sticky top-0 z-40 flex items-center gap-4 px-6 h-16 border-b"
    style="background:var(--color-surface-container-low); border-color:rgba(255,255,255,0.06); backdrop-filter:blur(12px)">

    <!-- Mobile menu button -->
    <button @click="onMenuClick"
      class="lg:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors hover:bg-white/8"
      style="border:1px solid rgba(255,255,255,0.1)">
      <Menu :size="18" style="color:var(--color-on-surface-variant)" />
    </button>

    <!-- Breadcrumb -->
    <div class="flex items-center gap-2 text-sm flex-1">
      <span style="color:var(--color-outline)">InsightStream</span>
      <ChevronRight :size="14" style="color:var(--color-outline-variant)" />
      <span class="font-semibold" style="color:var(--color-on-surface)">{{ breadcrumb }}</span>
    </div>

    <!-- Actions -->
    <div class="flex items-center gap-2">
      <RouterLink to="/dashboard/search"
        class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/8"
        style="border:1px solid rgba(255,255,255,0.1)">
        <Search :size="16" style="color:var(--color-outline)" />
      </RouterLink>

      <!-- Notification Dropdown replaces the old link -->
      <NotificationDropdown />

      <ThemeToggle />
    </div>
  </header>
</template>
