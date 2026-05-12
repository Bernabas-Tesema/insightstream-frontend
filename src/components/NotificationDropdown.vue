<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { apiGetNotifications, apiMarkNotificationRead, apiMarkAllNotificationsRead } from '@/lib/api'
import type { Notification } from '@/types'
import { Bell, BellRing, Check, CheckCheck, Flame, Info, X, ExternalLink } from 'lucide-vue-next'
import { formatDistanceToNow } from 'date-fns'

const router = useRouter()
const isOpen = ref(false)
const notifications = ref<Notification[]>([])
const loading = ref(false)

const unreadCount = computed(() => notifications.value.filter(n => !n.is_read).length)

async function fetchNotifications() {
  loading.value = true
  try {
    const res = await apiGetNotifications(false)
    notifications.value = res.data || []
  } catch { /* ignore */ }
  finally { loading.value = false }
}

async function handleMarkRead(notif: Notification) {
  if (!notif.is_read) {
    notif.is_read = true
    await apiMarkNotificationRead(notif.id)
  }
  if (notif.reference_id) {
    isOpen.value = false
    router.push(`/dashboard/insights/${notif.reference_id}`)
  }
}

async function markAllRead() {
  await apiMarkAllNotificationsRead()
  notifications.value.forEach(n => n.is_read = true)
}

function toggleOpen() {
  isOpen.value = !isOpen.value
  if (isOpen.value && notifications.value.length === 0) fetchNotifications()
}

// Close on click outside
const wrapper = ref<HTMLElement | null>(null)
function onOutsideClick(e: MouseEvent) {
  if (wrapper.value && !wrapper.value.contains(e.target as Node)) {
    isOpen.value = false
  }
}

onMounted(() => {
  document.addEventListener('click', onOutsideClick, true)
  fetchNotifications() // pre-load for the badge count
})
onUnmounted(() => document.removeEventListener('click', onOutsideClick, true))

function getIcon(type: string) {
  if (type === 'trending_digest' || type === 'trending_insight') return Flame
  return Info
}

function getIconColor(type: string) {
  if (type === 'trending_digest' || type === 'trending_insight') return '#f59e0b'
  return '#a078ff'
}
</script>

<template>
  <div ref="wrapper" class="relative">
    <!-- Bell Button -->
    <button @click="toggleOpen"
      class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/8 relative"
      :style="`border:1px solid ${isOpen ? 'rgba(160,120,255,0.4)' : 'rgba(255,255,255,0.1)'}`">
      <component :is="unreadCount > 0 ? BellRing : Bell" :size="16"
        :style="`color:${unreadCount > 0 ? '#a078ff' : 'var(--color-outline)'}`" />
      <!-- Unread badge -->
      <span v-if="unreadCount > 0"
        class="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold"
        style="background:linear-gradient(135deg,#7b42ff,#a078ff);color:#fff;box-shadow:0 0 8px rgba(123,66,255,0.6)">
        {{ unreadCount > 9 ? '9+' : unreadCount }}
      </span>
    </button>

    <!-- Dropdown Panel -->
    <Transition name="notif-drop">
      <div v-if="isOpen"
        class="absolute right-0 top-12 w-80 z-50 rounded-2xl overflow-hidden shadow-2xl"
        style="background:var(--color-surface-container-high);border:1px solid rgba(160,120,255,0.15);box-shadow:0 20px 60px rgba(0,0,0,0.4)">

        <!-- Header -->
        <div class="flex items-center justify-between px-4 py-3 border-b"
          style="border-color:rgba(255,255,255,0.07);background:var(--color-surface-container-highest)">
          <div class="flex items-center gap-2">
            <Bell :size="14" style="color:#a078ff" />
            <span class="text-sm font-bold" style="color:var(--color-on-surface)">Notifications</span>
            <span v-if="unreadCount > 0"
              class="px-1.5 py-0.5 rounded-md text-[10px] font-bold"
              style="background:rgba(160,120,255,0.15);color:#c4b5fd">{{ unreadCount }} new</span>
          </div>
          <div class="flex items-center gap-1">
            <button v-if="unreadCount > 0" @click="markAllRead"
              class="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium transition-all hover:bg-white/8"
              style="color:var(--color-outline)"
              title="Mark all read">
              <CheckCheck :size="12" /> All
            </button>
            <button @click="isOpen = false"
              class="w-6 h-6 rounded-lg flex items-center justify-center transition-all hover:bg-white/8">
              <X :size="14" style="color:var(--color-outline)" />
            </button>
          </div>
        </div>

        <!-- Notification List -->
        <div class="overflow-y-auto max-h-80">
          <!-- Loading -->
          <div v-if="loading" class="py-8 flex justify-center">
            <div class="w-5 h-5 rounded-full border-2 border-t-transparent animate-spin"
              style="border-color:rgba(160,120,255,0.3);border-top-color:#a078ff"></div>
          </div>

          <!-- Empty -->
          <div v-else-if="!notifications.length" class="py-10 text-center">
            <Bell :size="28" class="mx-auto mb-3" style="color:var(--color-outline-variant)" />
            <p class="text-sm font-medium" style="color:var(--color-on-surface-variant)">All caught up!</p>
            <p class="text-xs mt-1" style="color:var(--color-outline)">No notifications yet.</p>
          </div>

          <!-- Items -->
          <div v-else>
            <button v-for="notif in notifications" :key="notif.id"
              @click="handleMarkRead(notif)"
              class="w-full flex items-start gap-3 px-4 py-3 text-left transition-all hover:bg-white/5 border-b relative"
              :style="`border-color:rgba(255,255,255,0.05);${!notif.is_read ? 'background:rgba(123,66,255,0.04)' : ''}`">

              <!-- Type icon -->
              <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                :style="`background:${!notif.is_read ? 'rgba(160,120,255,0.12)' : 'rgba(255,255,255,0.04)'};border:1px solid ${!notif.is_read ? 'rgba(160,120,255,0.2)' : 'rgba(255,255,255,0.06)'}`">
                <component :is="getIcon(notif.type)" :size="14" :style="`color:${getIconColor(notif.type)}`" />
              </div>

              <div class="flex-1 min-w-0">
                <p class="text-xs font-semibold leading-snug mb-1 truncate"
                  :style="`color:${notif.is_read ? 'var(--color-on-surface-variant)' : 'var(--color-on-surface)'}`">
                  {{ notif.title }}
                </p>
                <p class="text-[11px] leading-relaxed line-clamp-2" style="color:var(--color-outline)">
                  {{ notif.message }}
                </p>
                <p class="text-[10px] mt-1.5" style="color:var(--color-outline-variant)">
                  {{ formatDistanceToNow(new Date(notif.created_at), { addSuffix: true }) }}
                </p>
              </div>

              <!-- Unread dot -->
              <div v-if="!notif.is_read"
                class="w-2 h-2 rounded-full shrink-0 mt-2"
                style="background:#a078ff;box-shadow:0 0 6px rgba(160,120,255,0.6)"></div>
              <!-- Link icon if has reference -->
              <ExternalLink v-else-if="notif.reference_id" :size="12" class="shrink-0 mt-2"
                style="color:var(--color-outline-variant)" />
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.notif-drop-enter-active { transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1); }
.notif-drop-leave-active { transition: all 0.15s ease-in; }
.notif-drop-enter-from { opacity: 0; transform: translateY(-8px) scale(0.97); }
.notif-drop-leave-to { opacity: 0; transform: translateY(-4px) scale(0.98); }
.line-clamp-2 { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
</style>
