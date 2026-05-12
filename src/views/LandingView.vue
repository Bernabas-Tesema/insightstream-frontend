<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/Footer.vue'
import homeBackground from '@/assets/i2.png'
import ctaBackground from '@/assets/i1.png'
import {
  TrendingUp, Sparkles, BellRing, Network, ArrowRight,
  BarChart3, Globe, Shield, Zap, ChevronDown,
  Twitter, Youtube, Linkedin, Facebook, Radio, Rss, Tv, Mic
} from 'lucide-vue-next'

const ctaEmail = ref('')

const homeBackgroundStyle = {
  backgroundColor: 'var(--color-background)',
  backgroundImage: `linear-gradient(180deg, rgba(11, 19, 38, 0.55) 0%, rgba(11, 19, 38, 0.46) 55%, rgba(11, 19, 38, 0.62) 100%), url(${homeBackground})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
} as const

const ctaCardStyle = {
  backgroundImage: `linear-gradient(180deg, rgba(248, 249, 252, 0.10) 0%, rgba(248, 249, 252, 0.06) 100%), url(${ctaBackground})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
  border: '1px solid var(--color-outline-variant)',
  backdropFilter: 'blur(30px)',
  boxShadow: '0 30px 80px rgba(0,0,0,0.08)',
} as const

const floatingIcons = [
  { icon: Twitter,   label: 'X / Twitter', x: '8%',  y: '20%', color: '#1DA1F2', delay: '0s',    dur: '6s'  },
  { icon: Youtube,   label: 'YouTube',     x: '85%', y: '15%', color: '#FF0000', delay: '1s',    dur: '7s'  },
  { icon: Linkedin,  label: 'LinkedIn',    x: '92%', y: '55%', color: '#0A66C2', delay: '0.5s',  dur: '8s'  },
  { icon: Facebook,  label: 'Facebook',    x: '5%',  y: '65%', color: '#1877F2', delay: '1.5s',  dur: '5s'  },
  { icon: Rss,       label: 'RSS / News',  x: '75%', y: '80%', color: '#f59e0b', delay: '2s',    dur: '9s'  },
  { icon: Globe,     label: 'Web',         x: '20%', y: '82%', color: '#4edea3', delay: '0.8s',  dur: '7s'  },
  { icon: Tv,        label: 'CNN / BBC',   x: '88%', y: '35%', color: '#ff6b6b', delay: '1.2s',  dur: '6.5s'},
  { icon: Mic,       label: 'Podcasts',    x: '12%', y: '42%', color: '#d0bcff', delay: '2.5s',  dur: '8s'  },
  { icon: Radio,     label: 'Radio',       x: '60%', y: '12%', color: '#7bd0ff', delay: '0.3s',  dur: '7s'  },
  { icon: Network,   label: 'Telegram',    x: '40%', y: '85%', color: '#26A5E4', delay: '1.8s',  dur: '6s'  },
]

const features = [
  { icon: TrendingUp, accent: '#4edea3', title: 'Trend Detection',    desc: 'Identify micro-trends 12 hours before mainstream saturation using high-frequency signal monitoring.' },
  { icon: Sparkles,   accent: '#d0bcff', title: 'AI Summaries',       desc: 'LLM-powered synthesis distills thousands of data points into a single executive briefing in seconds.'                           },
  { icon: BellRing,   accent: '#7bd0ff', title: 'Real-time Alerts',   desc: 'Custom triggers for volatility, volume spikes, or keyword clusters delivered via push, Slack, or Webhooks.'                    },
  { icon: Network,    accent: '#f59e0b', title: 'Network Analysis',   desc: 'Map information flow across political, financial, and cultural domains. Trace who is driving the conversation.'                  },
]

const stats = [
  { label: 'Data Points / sec', value: '500M+', icon: BarChart3 },
  { label: 'Global Sources',    value: '40+',   icon: Globe      },
  { label: 'Uptime SLA',        value: '99.99%',icon: Shield     },
  { label: 'Avg Latency',       value: '<2s',   icon: Zap        },
]

const steps = [
  { num: '01', accent: '#d0bcff', title: 'Ingest & Filter',   desc: 'Global crawlers monitor 500M+ data points every 10 seconds.',      icon: Globe    },
  { num: '02', accent: '#4edea3', title: 'Neural Synthesis',  desc: 'Specialized models extract sentiment, authority, and propagation.', icon: BarChart3},
  { num: '03', accent: '#7bd0ff', title: 'Strategic Output',  desc: 'Refined insights delivered to your Command Center instantly.',      icon: Zap      },
]

const testimonials = [
  { name: 'Sarah K.',  role: 'Editor, TechCrunch',    quote: 'InsightStream lets us catch stories 6 hours before anyone else. It completely changed our editorial workflow.' },
  { name: 'James R.',  role: 'CMO, Finexus',           quote: 'The sentiment analysis alone saved our brand from a PR crisis. We saw the shift before it became a headline.'  },
  { name: 'Amira L.',  role: 'Journalist, Al Jazeera', quote: 'I use the neural summaries every morning. What used to take 2 hours now takes 5 minutes.'                      },
]
</script>

<template>
  <main class="min-h-screen overflow-x-hidden font-sans" style="color: var(--color-on-background)">

    <!-- ═══ SCROLLABLE CONTENT ═══ -->
    <div class="relative z-10" style="background:rgb(248,249,252)">
      <Navbar />

      <!-- HERO SECTION -->
      <section class="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-32 text-center" :style="homeBackgroundStyle">
        <!-- Floating Social Media Icons (hero only) -->
        <div class="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            v-for="(item, i) in floatingIcons" :key="i"
            class="absolute flex flex-col items-center gap-1 opacity-50"
            :style="`left:${item.x}; top:${item.y}; animation: floatIcon ${item.dur} ease-in-out ${item.delay} infinite alternate;`"
          >
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center backdrop-blur-md transition-transform"
              :style="`background:rgba(255,255,255,0.65); border:1px solid ${item.color}33; box-shadow:0 0 18px ${item.color}20, inset 0 0 10px ${item.color}12;`">
              <component :is="item.icon" :size="20" :style="`color:${item.color}`" />
            </div>
          </div>
        </div>

        <div v-motion :initial="{opacity:0,y:-16, scale: 0.95}" :enter="{opacity:1,y:0, scale: 1, transition:{delay:200, duration: 600}}"
          class="relative z-10 inline-flex items-center gap-3 px-6 py-2.5 rounded-full mb-10"
          style="background:rgba(160,120,255,0.1);border:1px solid rgba(160,120,255,0.3);backdrop-filter:blur(20px);box-shadow: 0 0 30px rgba(160,120,255,0.2)">
          <span class="relative flex h-2.5 w-2.5">
            <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#4edea3]"></span>
          </span>
          <span class="text-xs font-black uppercase tracking-widest text-purple-200">Processing 500M+ Signals Daily</span>
        </div>

        <h1 v-motion :initial="{opacity:0,y:28}" :enter="{opacity:1,y:0,transition:{delay:400, duration: 800}}"
          class="relative z-10 text-6xl sm:text-7xl md:text-8xl font-black leading-[1.05] tracking-tighter mb-8 max-w-5xl drop-shadow-2xl">
          Real-time intelligence <br class="hidden sm:block"/> for
          <span style="background:linear-gradient(135deg,#4edea3,#2ecfaa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;"> journalists</span>
          &amp;
          <span style="background:linear-gradient(135deg,#d0bcff,#a078ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;"> marketers</span>
        </h1>

        <p v-motion :initial="{opacity:0,y:20}" :enter="{opacity:1,y:0,transition:{delay:600, duration: 800}}"
          class="relative z-10 text-xl sm:text-2xl mb-14 max-w-2xl mx-auto leading-relaxed font-medium"
          style="color:var(--color-outline)">
          Neural-link sentiment analysis across every major platform.
          Catch narratives <em class="text-[#4edea3] not-italic font-bold">before</em> they become headlines.
        </p>

        <div v-motion :initial="{opacity:0,y:20}" :enter="{opacity:1,y:0,transition:{delay:800, duration: 600}}"
          class="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-5">
          <RouterLink to="/signup"
            class="group relative inline-flex items-center gap-3 font-black px-10 py-4 rounded-2xl text-lg transition-all duration-200 hover:-translate-y-0.5 active:scale-95 overflow-hidden"
            style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 40px rgba(160,120,255,0.4)">
            <div class="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <div class="absolute bottom-0 left-0 h-[2px] w-0 bg-white/80 group-hover:w-full transition-all duration-300"></div>
            <span class="relative z-10 flex items-center gap-2">Start Free <ArrowRight :size="18" class="group-hover:translate-x-1 transition-transform" /></span>
          </RouterLink>
          <a href="#features"
            class="group relative inline-flex items-center gap-2 font-bold px-10 py-4 rounded-2xl text-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/5 active:scale-95 overflow-hidden"
            style="background:rgba(255,255,255,0.7);border:1px solid var(--color-outline-variant);backdrop-filter:blur(20px);color:var(--color-on-background)">
            <div class="absolute bottom-0 left-0 h-[2px] w-0 bg-black/30 group-hover:w-full transition-all duration-300"></div>
            Explore Platform
          </a>
        </div>

        <div class="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          style="color:var(--color-outline)">
          <span class="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <ChevronDown :size="20" class="animate-bounce" />
        </div>
      </section>

      <!-- STATS BAR -->
      <section class="relative z-20" style="background:rgb(248,249,252);border-top:1px solid var(--color-outline-variant)">
        <div class="max-w-6xl mx-auto px-6 py-12">
          <div class="rounded-[2.5rem] overflow-hidden"
            style="background:rgba(255,255,255,0.90);border:1px solid var(--color-outline-variant);backdrop-filter:blur(20px);box-shadow:0 26px 90px rgba(0,0,0,0.12)">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-0 divide-x-0 md:divide-x divide-black/10">
              <div v-for="(s,i) in stats" :key="s.label"
                v-motion :initial="{opacity:0,y:16}" :visibleOnce="{opacity:1,y:0,transition:{delay:i*100}}"
                class="flex flex-col items-center justify-center text-center px-6 py-10 gap-3 transition-colors"
                style="background:transparent">
              <div class="w-14 h-14 rounded-2xl flex items-center justify-center"
                style="background:rgba(208,188,255,0.05);border:1px solid rgba(208,188,255,0.1);box-shadow:inset 0 0 20px rgba(208,188,255,0.05)">
                <component :is="s.icon" :size="24" style="color:#d0bcff" />
              </div>
              <p class="text-4xl md:text-5xl font-black tracking-tight drop-shadow-md" style="color:rgba(0,0,0,0.92)">{{ s.value }}</p>
              <p class="text-[11px] uppercase tracking-widest font-bold" style="color:rgba(0,0,0,0.72)">{{ s.label }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- FEATURES SECTION -->
      <section id="features" class="pt-24 pb-16 relative z-20" style="background:radial-gradient(ellipse at top, rgba(160,120,255,0.08) 0%, transparent 70%), rgb(248,249,252)">
        <div class="max-w-6xl mx-auto px-6">
          <div v-motion :initial="{opacity:0,y:20}" :visibleOnce="{opacity:1,y:0}" class="text-center mb-20">
            <div class="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 text-[11px] font-black uppercase tracking-[0.2em]"
              style="background:rgba(208,188,255,0.08);border:1px solid rgba(208,188,255,0.2);color:#d0bcff;box-shadow:0 0 20px rgba(208,188,255,0.1)">
              Core Modules
            </div>
            <h2 class="text-5xl md:text-6xl font-black tracking-tighter mb-6" style="color:rgba(0,0,0,0.92)">Precision-Engineered<br />Intelligence</h2>
            <p class="max-w-2xl mx-auto text-lg leading-relaxed font-medium" style="color:rgba(0,0,0,0.76)">
              Advanced modules designed to filter noise, detect anomalies, and deliver high-fidelity signals directly to your dashboard.
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div v-for="(f,i) in features" :key="f.title"
              v-motion :initial="{opacity:0,y:28}" :visibleOnce="{opacity:1,y:0,transition:{delay:i*100}}"
              class="group relative rounded-[2.25rem] overflow-hidden transition-all duration-500 hover:-translate-y-2"
              :style="`background:rgba(255,255,255,0.78);border:1px solid var(--color-outline-variant);backdrop-filter:blur(20px);box-shadow:0 22px 70px rgba(0,0,0,0.10)`">
              <!-- Glow effect on hover -->
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                :style="`background:radial-gradient(circle at center, ${f.accent}15 0%, transparent 70%)`"></div>
              
              <div class="absolute top-0 left-0 w-full h-[2px] opacity-50 group-hover:opacity-100 transition-opacity" :style="`background:linear-gradient(90deg,transparent,${f.accent},transparent)`" />
              
              <div class="p-10 relative z-10">
                <div class="flex items-center gap-5 mb-6">
                  <div class="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                    :style="`background:${f.accent}15;border:1px solid ${f.accent}30;box-shadow:0 0 20px ${f.accent}20`">
                    <component :is="f.icon" :size="26" :style="`color:${f.accent}`" />
                  </div>
                  <div>
                    <h3 class="text-2xl font-black tracking-tight" style="color:rgba(0,0,0,0.92)">{{ f.title }}</h3>
                    <p class="text-[11px] font-black uppercase tracking-[0.2em] mt-1" :style="`color:${f.accent}`">Active Module</p>
                  </div>
                </div>
                <p class="text-base leading-relaxed font-medium" style="color:rgba(0,0,0,0.76)">{{ f.desc }}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PIPELINE SECTION -->
      <section id="pipeline" class="pt-20 pb-24 relative z-20"
        style="background:rgb(248,249,252);border-top:1px solid var(--color-outline-variant)">
        <div class="max-w-6xl mx-auto px-6">
          <div v-motion :initial="{opacity:0,y:20}" :visibleOnce="{opacity:1,y:0}" class="text-center mb-14">
            <div class="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 text-[11px] font-black uppercase tracking-[0.2em]"
              style="background:rgba(78,222,163,0.08);border:1px solid rgba(78,222,163,0.2);color:#4edea3;box-shadow:0 0 20px rgba(78,222,163,0.1)">
              Architecture
            </div>
            <h2 class="text-5xl md:text-6xl font-black tracking-tighter mb-6" style="color:rgba(0,0,0,0.92)">The Intelligence Pipeline</h2>
            <p class="max-w-2xl mx-auto text-lg leading-relaxed font-medium" style="color:rgba(0,0,0,0.76)">
              From raw, chaotic noise to pristine, actionable strategy in three highly optimized phases.
            </p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            <!-- connector line -->
            <div class="hidden md:block absolute top-[5.5rem] left-[16.6%] right-[16.6%] h-[2px]" style="background:linear-gradient(90deg,rgba(208,188,255,0.1),rgba(78,222,163,0.3),rgba(123,208,255,0.1))" />
            
            <div v-for="(s,i) in steps" :key="s.num"
              v-motion :initial="{opacity:0,y:28}" :visibleOnce="{opacity:1,y:0,transition:{delay:i*150}}"
              class="group relative rounded-[2.25rem] overflow-hidden p-10 flex flex-col items-center text-center transition-all duration-500 hover:-translate-y-2"
              style="background:rgba(255,255,255,0.78);border:1px solid var(--color-outline-variant);backdrop-filter:blur(20px);box-shadow:0 22px 70px rgba(0,0,0,0.10)">
              <div class="absolute inset-0 opacity-20 pointer-events-none" :style="`background:radial-gradient(circle at top, ${s.accent}20 0%, transparent 70%)`"></div>
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                :style="`background:radial-gradient(circle at center, ${s.accent}18 0%, transparent 65%)`"></div>
              <div class="absolute top-0 left-0 w-full h-[2px] opacity-40 group-hover:opacity-100 transition-opacity"
                :style="`background:linear-gradient(90deg,transparent,${s.accent},transparent)`" />
              
              <div class="relative z-10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110"
                :style="`background:var(--color-surface-bright);border:2px solid ${s.accent}40;box-shadow:0 0 34px ${s.accent}26`">
                <component :is="s.icon" :size="32" :style="`color:${s.accent}`" />
              </div>
              <span class="text-[11px] font-black uppercase tracking-[0.3em] mb-4" :style="`color:${s.accent}`">
                PHASE {{ s.num }}
              </span>
              <h4 class="text-2xl font-black mb-4 tracking-tight" style="color:rgba(0,0,0,0.92)">{{ s.title }}</h4>
              <p class="text-base leading-relaxed font-medium" style="color:rgba(0,0,0,0.76)">{{ s.desc }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- TESTIMONIALS -->
      <section id="testimonials" class="pt-16 pb-32 relative z-20"
        style="background:radial-gradient(ellipse at bottom, rgba(123,208,255,0.08) 0%, transparent 70%), rgb(248,249,252)">
        <div class="max-w-6xl mx-auto px-6">
          <div v-motion :initial="{opacity:0,y:20}" :visibleOnce="{opacity:1,y:0}" class="text-center mb-20">
            <div class="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-6 text-[11px] font-black uppercase tracking-[0.2em]"
              style="background:rgba(123,208,255,0.08);border:1px solid rgba(123,208,255,0.2);color:#7bd0ff;box-shadow:0 0 20px rgba(123,208,255,0.1)">
              Trusted By Operators
            </div>
            <h2 class="text-5xl md:text-6xl font-black tracking-tighter mb-4" style="color:var(--color-on-background)">Commanding the Narrative</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div v-for="(t,i) in testimonials" :key="t.name"
              v-motion :initial="{opacity:0,y:28}" :visibleOnce="{opacity:1,y:0,transition:{delay:i*150}}"
              class="group relative rounded-[2.75rem] p-10 flex flex-col transition-all duration-300 hover:-translate-y-2 overflow-hidden ring-1 ring-black/5 hover:ring-black/10"
              style="background:rgba(255,255,255,0.82);border:1px solid rgba(0,0,0,0.06);backdrop-filter:blur(20px);box-shadow:0 18px 55px rgba(0,0,0,0.10)">
              <div class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style="background:radial-gradient(circle at center, rgba(123,208,255,0.16) 0%, transparent 58%)"></div>
              <div class="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[70px] opacity-40 pointer-events-none transition-opacity duration-300 group-hover:opacity-60"
                style="background:radial-gradient(circle, rgba(160,120,255,0.35), transparent 70%)"></div>
              <div class="absolute inset-0 pointer-events-none opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style="box-shadow:0 34px 110px rgba(0,0,0,0.16)"></div>
              <div class="text-6xl font-serif leading-none mb-4 select-none absolute top-6 left-6 transition-all duration-300"
                style="color:rgba(123,208,255,0.12)"
                :class="'group-hover:opacity-100 group-hover:scale-110'">&ldquo;</div>
              <p class="text-lg leading-relaxed flex-1 mb-8 italic font-medium relative z-10" style="color:rgba(0,0,0,0.82)">{{ t.quote }}</p>
              <div class="flex items-center gap-4 relative z-10">
                <div class="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-black text-lg"
                  style="background:linear-gradient(135deg,#7bd0ff,#006688);color:#fff;box-shadow:0 4px 15px rgba(123,208,255,0.3)">
                  {{ t.name.charAt(0) }}
                </div>
                <div>
                  <p class="text-base font-bold" style="color:rgba(0,0,0,0.92)">{{ t.name }}</p>
                  <p class="text-[12px] font-semibold uppercase tracking-wider" style="color:rgba(0,0,0,0.72)">{{ t.role }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- BOTTOM CTA -->
      <section class="py-32 relative z-20" style="background:rgb(248,249,252);border-top:1px solid var(--color-outline-variant)">
        <div class="max-w-4xl mx-auto px-6">
          <div v-motion :initial="{opacity:0,y:28, scale: 0.98}" :visibleOnce="{opacity:1,y:0, scale:1, transition:{duration: 600}}"
            class="relative rounded-[2.5rem] p-12 md:p-20 text-center overflow-hidden"
            :style="ctaCardStyle">
            <div class="absolute top-0 right-0 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none opacity-40"
              style="background:radial-gradient(circle, rgba(160,120,255,0.4), transparent)" />
            <div class="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none opacity-40"
              style="background:radial-gradient(circle, rgba(78,222,163,0.3), transparent)" />
            
            <div class="relative z-10">
              <h3 class="text-5xl md:text-6xl font-black mb-6 tracking-tighter" style="color:rgba(0,0,0,0.92);text-shadow:0 6px 26px rgba(255,255,255,0.65)">Ready to lead the narrative?</h3>
              <p class="text-xl mb-12 max-w-lg mx-auto font-medium" style="color:rgba(0,0,0,0.78);text-shadow:0 6px 22px rgba(255,255,255,0.55)">
                Join the world's most informed newsrooms and marketing teams. Gain your asymmetric advantage today.
              </p>
              <div class="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <RouterLink to="/signup"
                  class="flex-1 group inline-flex items-center justify-center gap-3 font-black px-8 py-5 rounded-2xl text-lg transition-all active:scale-95"
                  style="background:linear-gradient(135deg,#a078ff,#7b42ff);color:#fff;box-shadow:0 0 40px rgba(160,120,255,0.4)">
                  Get Full Access <ArrowRight :size="18" class="group-hover:translate-x-1 transition-transform" />
                </RouterLink>
              </div>
              <p class="mt-8 text-xs uppercase tracking-widest font-bold" style="color:rgba(0,0,0,0.72);text-shadow:0 6px 22px rgba(255,255,255,0.55)">
                Free tier · No credit card · Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer class="relative z-20" />
    </div>
  </main>
</template>

<style scoped>
@keyframes floatIcon {
  0%   { transform: translateY(0px) rotate(-3deg) scale(1); }
  50%  { transform: translateY(-10px) rotate(0deg) scale(1.05); }
  100% { transform: translateY(-20px) rotate(3deg) scale(1); }
}

.feature-card {
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}
</style>
