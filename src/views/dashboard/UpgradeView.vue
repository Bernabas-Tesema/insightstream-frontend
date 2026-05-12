<script setup lang="ts">
import GlassCard from '@/components/GlassCard.vue'
import { Check, Crown, Zap, ArrowRight } from 'lucide-vue-next'
import { RouterLink } from 'vue-router'

const plans = [
  {
    name: 'Free', price: '$0', period: '/month', accent: '#7bd0ff', featured: false,
    features: ['Up to 3 topics', '100 insights/day', 'Real-time trending feed', 'Basic sentiment analysis', 'Email alerts'],
  },
  {
    name: 'Premium', price: '$29', period: '/month', accent: '#d0bcff', featured: true,
    features: ['Unlimited topics', 'Unlimited insights', 'AI Executive Summaries', 'Advanced sentiment analysis', 'Scheduled reports', 'Data export (CSV/JSON)', 'Priority support', 'Webhook integrations'],
  },
  {
    name: 'Enterprise', price: 'Custom', period: '', accent: '#4edea3', featured: false,
    features: ['Everything in Premium', 'Dedicated data pipeline', 'Custom topic models', 'SLA guarantee (99.99%)', 'SSO / SAML', 'On-premise option'],
  },
]
</script>

<template>
  <div class="space-y-8">
    <div class="text-center">
      <span class="badge badge-trending mb-4 inline-flex items-center gap-1"><Crown :size="11" /> Upgrade</span>
      <h1 class="text-3xl font-bold mb-3" style="color:var(--color-on-surface)">Intelligence Without Limits</h1>
      <p class="text-base max-w-lg mx-auto" style="color:var(--color-outline)">
        Unlock AI summaries, unlimited topic monitoring, and automated reports with Premium.
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
      <div v-for="(plan, i) in plans" :key="plan.name"
        v-motion :initial="{ opacity:0, y:24 }" :visibleOnce="{ opacity:1, y:0, transition:{ delay: i * 80 } }"
        class="glass-card rounded-2xl overflow-hidden relative"
        :style="plan.featured ? 'border-color:rgba(160,120,255,0.4);box-shadow:0 0 40px rgba(160,120,255,0.1)' : ''">

        <div class="h-[2px]" :style="{ background: plan.accent }" />

        <div v-if="plan.featured" class="absolute top-4 right-4">
          <span class="badge badge-trending flex items-center gap-1"><Zap :size="9" /> Most Popular</span>
        </div>

        <div class="p-6">
          <p class="text-xs font-bold uppercase tracking-widest mb-2" :style="{ color: plan.accent }">{{ plan.name }}</p>
          <div class="flex items-end gap-1 mb-6">
            <span class="text-4xl font-extrabold" style="color:var(--color-on-surface)">{{ plan.price }}</span>
            <span class="text-sm mb-1" style="color:var(--color-outline)">{{ plan.period }}</span>
          </div>

          <ul class="space-y-2.5 mb-7">
            <li v-for="f in plan.features" :key="f" class="flex items-start gap-2 text-sm" style="color:var(--color-on-surface-variant)">
              <Check :size="15" class="shrink-0 mt-0.5" :style="{ color: plan.accent }" />
              {{ f }}
            </li>
          </ul>

          <button v-if="plan.name === 'Free'"
            class="w-full py-3 rounded-xl text-sm font-semibold border transition-all"
            style="border-color:rgba(255,255,255,0.12);color:var(--color-outline)">
            Current Plan
          </button>
          <button v-else-if="plan.name === 'Enterprise'"
            class="w-full py-3 rounded-xl text-sm font-bold transition-all"
            :style="`background:${plan.accent}15;border:1px solid ${plan.accent}30;color:${plan.accent}`">
            Contact Sales
          </button>
          <button v-else
            class="w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 25px rgba(160,120,255,0.3)">
            Upgrade to Premium <ArrowRight :size="14" />
          </button>
        </div>
      </div>
    </div>

    <p class="text-center text-xs" style="color:var(--color-outline)">
      All plans include a 14-day free trial. No credit card required. Cancel anytime.
    </p>
  </div>
</template>
