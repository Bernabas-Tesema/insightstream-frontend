<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import ThemeToggle from './ThemeToggle.vue'
import { Menu, X, Zap } from 'lucide-vue-next'

const mobileOpen = ref(false)
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50"
    style="background: var(--color-surface-bright); border-bottom: 1px solid var(--color-outline-variant);"
  >
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <!-- Logo -->
      <RouterLink to="/" class="flex items-center gap-2 group">
        <div class="w-8 h-8 rounded-xl flex items-center justify-center"
          style="background: linear-gradient(135deg, #a078ff, #7b42ff); box-shadow: 0 0 20px rgba(160,120,255,0.3);">
          <Zap :size="16" class="text-white" />
        </div>
        <span class="text-lg font-black tracking-tight" style="color: var(--color-on-surface)">
          <span style="color: #d0bcff">Insight</span>Stream
        </span>
      </RouterLink>

      <!-- Desktop nav -->
      <nav class="hidden md:flex items-center gap-6">
        <a href="#features" class="text-sm font-medium opacity-80 hover:opacity-100 hover:underline underline-offset-4"
          style="color:var(--color-outline)">Features</a>
        <a href="#pipeline" class="text-sm font-medium opacity-80 hover:opacity-100 hover:underline underline-offset-4"
          style="color:var(--color-outline)">Pipeline</a>
        <a href="#testimonials" class="text-sm font-medium opacity-80 hover:opacity-100 hover:underline underline-offset-4"
          style="color:var(--color-outline)">Testimonials</a>
      </nav>

      <!-- Actions -->
      <div class="hidden md:flex items-center gap-3">
        <ThemeToggle />
        <RouterLink to="/login"
          class="text-sm font-semibold px-4 py-2 rounded-xl transition-all"
          style="color:var(--color-on-surface-variant); border: 1px solid var(--color-outline-variant);">
          Sign In
        </RouterLink>
        <RouterLink to="/signup"
          class="text-sm font-bold px-5 py-2 rounded-xl transition-all hover:opacity-90 active:scale-95"
          style="background: linear-gradient(135deg, #a078ff, #7b42ff); color: #fff; box-shadow: 0 0 20px rgba(160,120,255,0.3);">
          Get Started
        </RouterLink>
      </div>

      <!-- Mobile hamburger -->
      <button class="md:hidden p-2" style="color: var(--color-on-surface)" @click="mobileOpen = !mobileOpen">
        <X v-if="mobileOpen" :size="20" />
        <Menu v-else :size="20" />
      </button>
    </div>

    <!-- Mobile menu -->
    <Transition name="page">
      <div v-if="mobileOpen"
        class="md:hidden border-t px-6 py-4 space-y-3"
        style="background: var(--color-surface-bright); border-color: var(--color-outline-variant);">
        <a href="#features" class="block text-sm opacity-80 hover:opacity-100 hover:underline underline-offset-4 py-2" style="color: var(--color-on-surface-variant)" @click="mobileOpen = false">Features</a>
        <a href="#pipeline" class="block text-sm opacity-80 hover:opacity-100 hover:underline underline-offset-4 py-2" style="color: var(--color-on-surface-variant)" @click="mobileOpen = false">Pipeline</a>
        <div class="flex gap-3 pt-2">
          <RouterLink to="/login" class="flex-1 text-center text-sm py-2.5 rounded-xl" style="border: 1px solid var(--color-outline-variant); color: var(--color-on-surface-variant)">Sign In</RouterLink>
          <RouterLink to="/signup" class="flex-1 text-center text-sm font-bold py-2.5 rounded-xl text-white"
            style="background: linear-gradient(135deg,#a078ff,#7b42ff)">Get Started</RouterLink>
        </div>
      </div>
    </Transition>
  </header>
</template>
