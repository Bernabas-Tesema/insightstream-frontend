<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'
import { apiLogout, apiGetMyProfile, apiUpdateProfile } from '@/lib/api'
import type { UserExtendedProfile, UserProfileData } from '@/types'
import { toast } from 'vue-sonner'
import GlassCard from '@/components/GlassCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import {
  User, Mail, Shield, Crown, LogOut, Building2,
  Briefcase, FileText, Bell, BellOff, ChevronRight, Save, KeyRound, BookOpen, Lock
} from 'lucide-vue-next'

const auth = useAuthStore()
const router = useRouter()

const profile = ref<UserExtendedProfile | null>(null)
const loading = ref(true)
const saving = ref(false)
const showPasswordForm = ref(false)

const editProfile = ref<Partial<UserProfileData>>({})
const newPassword = ref('')
const confirmPassword = ref('')

const roleLabel = computed(() => {
  const map: Record<string, { label: string; color: string }> = {
    free_user: { label: 'Free User', color: '#6b7280' },
    premium_user: { label: 'Premium', color: '#f59e0b' },
    admin: { label: 'Admin', color: '#a078ff' },
    super_admin: { label: 'Super Admin', color: '#4edea3' },
  }
  return map[auth.role || ''] || { label: auth.role || 'User', color: '#6b7280' }
})

const initials = computed(() => {
  const name = profile.value?.full_name || profile.value?.email || ''
  return name.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2) || '?'
})

onMounted(async () => {
  try {
    const res = await apiGetMyProfile()
    if (res.data) {
      profile.value = res.data
      editProfile.value = { ...res.data.profile }
    }
  } catch {
    toast.error('Failed to load profile')
  } finally {
    loading.value = false
  }
})

async function saveProfile() {
  saving.value = true
  try {
    const res = await apiUpdateProfile(editProfile.value)
    if (res.success && profile.value) {
      profile.value.profile = res.data!
      toast.success('Profile updated successfully!')
    }
  } catch (e: any) {
    toast.error(e.message || 'Failed to update profile')
  } finally {
    saving.value = false }
}

async function handleLogout() {
  await apiLogout()
  auth.logout()
  toast.success('Logged out successfully')
  router.push('/login')
}

function formatDate(d: string | null) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
</script>

<template>
  <div class="max-w-3xl mx-auto space-y-6">
    <div>
      <h1 class="text-2xl font-bold mb-1" style="color:var(--color-on-surface)">My Profile</h1>
      <p class="text-sm" style="color:var(--color-outline)">Manage your account, topics, and notification settings.</p>
    </div>

    <div v-if="loading" class="flex justify-center py-20"><LoadingSpinner size="lg" /></div>

    <template v-else-if="profile">
      <!-- === Hero Card === -->
      <GlassCard class="p-6 md:p-8" :hover="false"
        style="background:linear-gradient(135deg,rgba(123,66,255,0.06),rgba(78,222,163,0.03))">
        <div class="flex flex-wrap items-center gap-6">
          <!-- Avatar -->
          <div class="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0 select-none"
            style="background:linear-gradient(135deg,#7b42ff,#a078ff);color:#fff;box-shadow:0 0 40px rgba(123,66,255,0.4)">
            {{ initials }}
          </div>
          <div class="flex-1 min-w-0">
            <h2 class="text-xl font-bold mb-1 truncate" style="color:var(--color-on-surface)">
              {{ profile.full_name || profile.email }}
            </h2>
            <p class="text-sm mb-3" style="color:var(--color-outline)">{{ profile.email }}</p>
            <div class="flex flex-wrap gap-2">
              <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold"
                :style="`background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:${roleLabel.color}`">
                <Shield :size="11" />{{ roleLabel.label }}
              </span>
              <span v-if="profile.profile.job_title" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium"
                style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);color:var(--color-on-surface-variant)">
                <Briefcase :size="11" />{{ profile.profile.job_title }}
              </span>
              <span v-if="profile.profile.company" class="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium"
                style="background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);color:var(--color-on-surface-variant)">
                <Building2 :size="11" />{{ profile.profile.company }}
              </span>
            </div>
          </div>
          <div class="text-right shrink-0">
            <p class="text-[10px] uppercase tracking-widest mb-1" style="color:var(--color-outline)">Member since</p>
            <p class="text-sm font-medium" style="color:var(--color-on-surface-variant)">{{ formatDate(profile.created_at) }}</p>
          </div>
        </div>
      </GlassCard>

      <!-- === Edit Profile Fields === -->
      <GlassCard class="p-6" :hover="false">
        <h3 class="text-sm font-bold mb-5 flex items-center gap-2" style="color:var(--color-on-surface)">
          <User :size="15" style="color:#a078ff" /> Profile Details
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-[11px] font-semibold uppercase tracking-widest mb-2" style="color:var(--color-outline)">Bio</label>
            <textarea v-model="editProfile.bio" rows="3" placeholder="A brief bio about yourself..."
              class="w-full rounded-xl px-4 py-3 text-sm obsidian-input focus:outline-none transition resize-none"
              style="color:var(--color-on-surface)" />
          </div>
          <div class="space-y-4">
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-widest mb-2" style="color:var(--color-outline)">Company</label>
              <input v-model="editProfile.company" type="text" placeholder="Your company or organization"
                class="w-full rounded-xl px-4 py-2.5 text-sm obsidian-input focus:outline-none transition"
                style="color:var(--color-on-surface)" />
            </div>
            <div>
              <label class="block text-[11px] font-semibold uppercase tracking-widest mb-2" style="color:var(--color-outline)">Job Title</label>
              <input v-model="editProfile.job_title" type="text" placeholder="e.g. Journalist, Analyst"
                class="w-full rounded-xl px-4 py-2.5 text-sm obsidian-input focus:outline-none transition"
                style="color:var(--color-on-surface)" />
            </div>
          </div>
        </div>

        <!-- Email Notifications Toggle -->
        <div class="mt-6 flex items-center justify-between p-4 rounded-xl"
          style="background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07)">
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center"
              :style="`background:${editProfile.allow_email ? 'rgba(78,222,163,0.1)' : 'rgba(255,255,255,0.05)'};border:1px solid ${editProfile.allow_email ? 'rgba(78,222,163,0.2)' : 'rgba(255,255,255,0.08)'}`">
              <component :is="editProfile.allow_email ? Bell : BellOff" :size="16"
                :style="`color:${editProfile.allow_email ? '#4edea3' : 'var(--color-outline)'}`" />
            </div>
            <div>
              <p class="text-sm font-semibold" style="color:var(--color-on-surface)">Email Notifications</p>
              <p class="text-xs" style="color:var(--color-outline)">
                {{ editProfile.allow_email ? 'Receive trending insight digests every 4 hours' : 'Email notifications are disabled' }}
              </p>
            </div>
          </div>
          <!-- Toggle Switch -->
          <button @click="editProfile.allow_email = !editProfile.allow_email"
            class="relative w-12 h-6 rounded-full transition-all duration-300 shrink-0"
            :style="`background:${editProfile.allow_email ? 'linear-gradient(135deg,#4edea3,#2ecfaa)' : 'rgba(255,255,255,0.1)'};box-shadow:${editProfile.allow_email ? '0 0 12px rgba(78,222,163,0.3)' : 'none'}`">
            <span class="absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all duration-300"
              :class="editProfile.allow_email ? 'left-7' : 'left-1'" />
          </button>
        </div>

        <button @click="saveProfile" :disabled="saving"
          class="mt-5 flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all disabled:opacity-50"
          style="background:linear-gradient(135deg,#7b42ff,#a078ff);color:#fff;box-shadow:0 4px 16px rgba(123,66,255,0.3)">
          <Save v-if="!saving" :size="15" />
          <div v-else class="w-4 h-4 rounded-full border-2 border-t-transparent animate-spin border-white/50 border-t-white" />
          {{ saving ? 'Saving...' : 'Save Changes' }}
        </button>
      </GlassCard>

      <!-- === My Topics === -->
      <GlassCard class="p-6" :hover="false">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-bold flex items-center gap-2" style="color:var(--color-on-surface)">
            <BookOpen :size="15" style="color:#4edea3" /> My Topics
          </h3>
          <RouterLink to="/dashboard/topics"
            class="flex items-center gap-1 text-xs font-medium transition-all hover:text-purple-400"
            style="color:var(--color-outline)">
            Manage <ChevronRight :size="13" />
          </RouterLink>
        </div>
        <div v-if="profile.topics.length" class="flex flex-wrap gap-2">
          <span v-for="topic in profile.topics" :key="topic.id"
            class="px-3 py-1.5 rounded-xl text-xs font-semibold"
            style="background:rgba(160,120,255,0.1);border:1px solid rgba(160,120,255,0.15);color:#c4b5fd">
            {{ topic.name }}
          </span>
        </div>
        <p v-else class="text-sm" style="color:var(--color-outline)">
          You haven't selected any topics yet.
          <RouterLink to="/dashboard/topics" class="text-purple-400 underline ml-1">Choose topics</RouterLink>
        </p>
      </GlassCard>

      <!-- === Change Password === -->
      <GlassCard class="p-6" :hover="false">
        <button @click="showPasswordForm = !showPasswordForm"
          class="w-full flex items-center justify-between"
          style="color:var(--color-on-surface)">
          <span class="flex items-center gap-2 text-sm font-bold">
            <Lock :size="15" style="color:#f59e0b" /> Change Password
          </span>
          <ChevronRight :size="16" class="transition-transform"
            :class="showPasswordForm ? 'rotate-90' : ''"
            style="color:var(--color-outline)" />
        </button>

        <div v-if="showPasswordForm" class="mt-5 space-y-4">
          <RouterLink to="/forgot-password"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all"
            style="background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.2);color:#f59e0b">
            <KeyRound :size="14" /> Send Password Reset Email
          </RouterLink>
          <p class="text-xs" style="color:var(--color-outline)">
            This will send a password reset link to <strong style="color:var(--color-on-surface-variant)">{{ profile.email }}</strong>.
          </p>
        </div>
      </GlassCard>

      <!-- === Premium Upsell === -->
      <GlassCard v-if="!auth.isPremium" class="p-6" :hover="false"
        style="border-color:rgba(245,158,11,0.2);background:linear-gradient(135deg,rgba(245,158,11,0.04),rgba(234,88,12,0.02))">
        <div class="flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <Crown :size="22" style="color:#f59e0b" />
            <div>
              <p class="font-bold text-sm" style="color:var(--color-on-surface)">You're on the Free Plan</p>
              <p class="text-xs" style="color:var(--color-outline)">Unlock AI summaries, advanced analytics & priority support.</p>
            </div>
          </div>
          <RouterLink to="/dashboard/upgrade"
            class="px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all"
            style="background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;box-shadow:0 4px 16px rgba(245,158,11,0.3)">
            Upgrade Now
          </RouterLink>
        </div>
      </GlassCard>

      <!-- === Sign Out === -->
      <button @click="handleLogout"
        class="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-sm font-semibold transition-all border"
        style="border-color:rgba(255,180,171,0.2);color:#ffb4ab;background:rgba(255,180,171,0.05)">
        <LogOut :size="16" /> Sign Out of InsightStream
      </button>
    </template>
  </div>
</template>
