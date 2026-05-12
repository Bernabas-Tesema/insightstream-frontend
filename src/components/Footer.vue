<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { Zap, Twitter, Github, Linkedin } from 'lucide-vue-next'
</script>

<template>
  <footer style="background:rgba(4,10,23,0.98); border-top:1px solid rgba(255,255,255,0.06)">
    <div class="max-w-6xl mx-auto px-6 py-14">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        <!-- Brand -->
        <div class="md:col-span-2">
          <div class="flex items-center gap-2.5 mb-4">
            <div class="w-8 h-8 rounded-xl flex items-center justify-center"
              style="background:linear-gradient(135deg,#a078ff,#7b42ff);box-shadow:0 0 20px rgba(160,120,255,0.3)">
              <Zap :size="15" class="text-white" />
            </div>
            <span class="text-lg font-bold text-white tracking-tight">
              <span style="color:#d0bcff">Insight</span>Stream
            </span>
          </div>
          <p class="text-sm leading-relaxed max-w-xs" style="color:var(--color-outline)">
            Real-time intelligence for journalists and marketers. Catch breaking narratives before they become headlines.
          </p>
          <div class="flex items-center gap-3 mt-5">
            <a href="#" class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/10"
              style="border:1px solid rgba(255,255,255,0.1)"><Twitter :size="14" style="color:var(--color-outline)" /></a>
            <a href="#" class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/10"
              style="border:1px solid rgba(255,255,255,0.1)"><Github :size="14" style="color:var(--color-outline)" /></a>
            <a href="#" class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:bg-white/10"
              style="border:1px solid rgba(255,255,255,0.1)"><Linkedin :size="14" style="color:var(--color-outline)" /></a>
          </div>
        </div>

        <!-- Links -->
        <div>
          <p class="text-xs font-bold uppercase tracking-widest mb-4" style="color:var(--color-outline)">Product</p>
          <div class="space-y-2.5">
            <a v-for="l in ['Features','Pricing','Changelog','API']" :key="l" href="#"
              class="block text-sm transition-colors hover:text-white" style="color:var(--color-outline)">{{ l }}</a>
          </div>
        </div>

        <div>
          <p class="text-xs font-bold uppercase tracking-widest mb-4" style="color:var(--color-outline)">Company</p>
          <div class="space-y-2.5">
            <a v-for="l in ['About','Blog','Careers','Privacy','Terms']" :key="l" href="#"
              class="block text-sm transition-colors hover:text-white" style="color:var(--color-outline)">{{ l }}</a>
          </div>
        </div>
      </div>

      <div class="border-t pt-8 flex flex-col sm:flex-row items-center justify-between gap-4"
        style="border-color:rgba(255,255,255,0.06)">
        <p class="text-xs" style="color:var(--color-outline-variant)">
          © {{ new Date().getFullYear() }} InsightStream Intelligence. All rights reserved.
        </p>
        <div class="flex items-center gap-1.5">
          <span class="w-1.5 h-1.5 rounded-full animate-pulse" style="background:#4edea3;box-shadow:0 0 6px #4edea3" />
          <span class="text-xs font-semibold" style="color:var(--color-outline)">All systems operational</span>
        </div>
      </div>
    </div>
  </footer>
</template>
