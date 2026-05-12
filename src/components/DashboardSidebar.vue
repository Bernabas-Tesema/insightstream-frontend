<script setup lang="ts">
import { ref, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { apiLogout } from '@/lib/api'
import { toast } from 'vue-sonner'
import {
  LayoutDashboard, Flame, BookOpen, Tags, Bell, Search,
  CalendarClock, Download, User, Crown, LogOut, Zap, ChevronRight, X
} from 'lucide-vue-next'

defineProps<{ open: boolean }>()
const emit = defineEmits<{ (e: 'close'): void }>()

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { to: '/dashboard/insights', label: 'Insights', icon: BookOpen },
  { to: '/dashboard/trending', label: 'Trending', icon: Flame },
  { to: '/dashboard/topics', label: 'Topics', icon: Tags },
  { to: '/dashboard/alerts', label: 'Alerts', icon: Bell },
  { to: '/dashboard/search', label: 'Search', icon: Search },
  { to: '/dashboard/scheduled-reports', label: 'Reports', icon: CalendarClock },
  { to: '/dashboard/export', label: 'Export', icon: Download },
]

const bottomItems = [
  { to: '/dashboard/profile', label: 'Profile', icon: User },
  { to: '/dashboard/upgrade', label: 'Upgrade', icon: Crown },
]

function isActive(item: { to: string; exact?: boolean }) {
  return item.exact ? route.path === item.to : route.path.startsWith(item.to)
}

async function handleLogout() {
  await apiLogout()
  auth.logout()
  toast.success('Logged out successfully')
  router.push('/login')
}
</script>

<template>
  <!-- Desktop sidebar -->
  <aside class="hidden lg:flex flex-col w-64 shrink-0 min-h-screen border-r"
    style="background: var(--color-surface-container-low); border-color: rgba(255,255,255,0.06)">
    <SidebarContent
      :navItems="navItems" :bottomItems="bottomItems" :isActive="isActive"
      :auth="auth" :onLogout="handleLogout" />
  </aside>

  <!-- Mobile Sheet -->
  <Transition name="page">
    <div v-if="open" class="lg:hidden fixed inset-0 z-50 flex">
      <div class="absolute inset-0" style="background:rgba(0,0,0,0.6);backdrop-filter:blur(4px)"
        @click="emit('close')" />
      <aside class="relative z-10 flex flex-col w-72 min-h-screen border-r"
        style="background:var(--color-surface-container-low);border-color:rgba(255,255,255,0.06)">
        <button class="absolute top-4 right-4" @click="emit('close')">
          <X :size="18" style="color:var(--color-outline)" />
        </button>
        <SidebarContent
          :navItems="navItems" :bottomItems="bottomItems" :isActive="isActive"
          :auth="auth" :onLogout="handleLogout" />
      </aside>
    </div>
  </Transition>
</template>

<script lang="ts">
// Inner content component (avoids duplication)
import { defineComponent, h } from 'vue'
const SidebarContent = defineComponent({
  props: ['navItems', 'bottomItems', 'isActive', 'auth', 'onLogout'],
  setup(props) {
    return () =>
      h('div', { class: 'flex flex-col h-full py-6' }, [
        // Logo
        h('div', { class: 'px-5 mb-8 flex items-center gap-2.5' }, [
          h('div', {
            class: 'w-8 h-8 rounded-xl flex items-center justify-center',
            style: 'background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 20px rgba(160,120,255,0.3)'
          }, [h(Zap, { size: 15, class: 'text-white' })]),
          h('span', { class: 'text-base font-bold tracking-tight' }, [
            h('span', { style: 'color:#d0bcff' }, 'Insight'),
            'Stream'
          ])
        ]),

        // Nav
        h('nav', { class: 'flex-1 px-3 space-y-1' },
          props.navItems.map((item: { to: string; label: string; icon: unknown; exact?: boolean }) =>
            h(RouterLink, {
              key: item.to, to: item.to,
              class: `sidebar-link ${props.isActive(item) ? 'active' : ''}`
            }, () => [
              h(item.icon as Parameters<typeof h>[0], { size: 17 }),
              h('span', item.label)
            ])
          )
        ),

        // Bottom
        h('div', { class: 'px-3 mt-4 space-y-1 border-t pt-4', style: 'border-color:rgba(255,255,255,0.06)' }, [
          ...props.bottomItems.map((item: { to: string; label: string; icon: unknown }) =>
            h(RouterLink, { key: item.to, to: item.to, class: `sidebar-link ${props.isActive(item) ? 'active' : ''}` },
              () => [h(item.icon as Parameters<typeof h>[0], { size: 17 }), h('span', item.label)])
          ),
          // User info
          h('div', { class: 'mt-3 p-3 rounded-xl', style: 'background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.06)' }, [
            h('p', { class: 'text-xs font-semibold truncate', style: 'color:var(--color-on-surface)' }, props.auth.displayName),
            h('p', { class: 'text-[10px] truncate', style: 'color:var(--color-outline)' }, props.auth.userEmail || ''),
            props.auth.isPremium
              ? h('span', { class: 'badge badge-trending mt-1 inline-flex' }, '⭐ Premium')
              : null
          ]),
          // Logout
          h('button', {
            class: 'sidebar-link w-full text-left mt-1',
            style: 'color:#ffb4ab',
            onClick: props.onLogout
          }, [h(LogOut, { size: 17 }), h('span', 'Log Out')])
        ])
      ])
  }
})
export default {}
</script>
