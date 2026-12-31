import { motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  Terminal,
  TrendingUp,
} from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { AnimatedCounter } from '../ui/MotionPrimitives'

export function Hero({ onOpenChat }) {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="section-container">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-semibold text-indigo-600 backdrop-blur-md dark:text-cyan-300"
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>{siteConfig.announcement}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl xl:text-6xl"
            >
              We Build <span className="gradient-text">Business Systems</span>, Websites & Custom AI Software
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg"
            >
              {siteConfig.subTagline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a href="#custom-builder" className="btn-primary px-7 py-3.5 text-sm">
                Build Custom Requirements
                <ArrowRight className="h-4 w-4" />
              </a>
              <button onClick={onOpenChat} className="btn-secondary px-6 py-3.5 text-sm">
                <Bot className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                Try AI Sales Assistant
              </button>
            </motion.div>

            {/* Trust Micro-Checks */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> 100% Source Code Ownership
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Built-In AI Chatbot Ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Fast Delivery & Support
              </span>
            </motion.div>
          </div>

          {/* Right Animated Product Command Center Preview */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            {/* Outer Glow Ring */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-500/30 via-violet-500/20 to-cyan-400/30 blur-2xl" />

            <div className="glass-strong relative overflow-hidden rounded-3xl p-5 shadow-2xl sm:p-6">
              {/* Mock Window Bar */}
              <div className="flex items-center justify-between border-b border-slate-200/70 pb-4 dark:border-white/[0.08]">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    nizamtech-command-center.app
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  AI Live
                </span>
              </div>

              {/* KPI Strip */}
              <div className="mt-5 grid grid-cols-3 gap-3">
                {[
                  { label: 'Sales Lift', value: '+64%', icon: TrendingUp, color: 'text-emerald-500' },
                  { label: 'AI Resolved', value: '78%', icon: Bot, color: 'text-cyan-400' },
                  { label: 'Active Modules', value: '12', icon: Layers, color: 'text-indigo-400' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-white/[0.06] dark:bg-white/[0.03]"
                  >
                    <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
                    <div className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                      {kpi.value}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">{kpi.label}</div>
                  </div>
                ))}
              </div>

              {/* Animated Revenue Bars */}
              <div className="mt-4 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-white/[0.06] dark:bg-white/[0.03]">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    Conversion & Booking Velocity
                  </span>
                  <span className="font-mono text-[11px] text-emerald-500">+28.4% MoM</span>
                </div>
                <div className="flex h-24 items-end gap-2">
                  {[36, 52, 44, 68, 58, 82, 74, 96].map((h, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ duration: 0.7, delay: 0.3 + idx * 0.06, ease: 'easeOut' }}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-indigo-600 via-violet-500 to-cyan-400 opacity-90"
                    />
                  ))}
                </div>
              </div>

              {/* Live AI Assistant Preview Bubble */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-4 flex items-start gap-3 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-3.5"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-900 dark:text-white">
                      NizamTech AI Concierge
                    </span>
                    <span className="font-mono text-[10px] text-indigo-500 dark:text-cyan-300">
                      0.8s
                    </span>
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
                    “Matched your requirements: <span className="font-semibold">SmartTruck AI + SaaS BI + React Storefront</span>. Estimated delivery: 4 weeks.”
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Floating Side Badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-strong absolute -left-4 -bottom-5 hidden items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl sm:flex"
            >
              <ShieldCheck className="h-5 w-5 text-emerald-500" />
              <div className="text-xs">
                <div className="font-semibold text-slate-900 dark:text-white">Enterprise Secure</div>
                <div className="text-slate-500 dark:text-slate-400">99.9% Uptime SLA</div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-strong absolute -right-4 top-12 hidden items-center gap-2.5 rounded-2xl px-4 py-3 shadow-xl xl:flex"
            >
              <Cpu className="h-5 w-5 text-indigo-400" />
              <div className="text-xs">
                <div className="font-semibold text-slate-900 dark:text-white">Custom Modules</div>
                <div className="text-slate-500 dark:text-slate-400">Tailored to Your Spec</div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="mt-16 grid grid-cols-2 gap-4 sm:mt-20 lg:grid-cols-4">
          {siteConfig.stats.map((stat) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-5 text-center transition hover:border-indigo-500/40"
            >
              <div className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                />
              </div>
              <div className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400 sm:text-sm">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trusted By Strip */}
        <div className="mt-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
            Trusted by ambitious businesses worldwide
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 sm:gap-x-12">
            {siteConfig.trustedLogos.map((logo) => (
              <span
                key={logo}
                className="font-display text-base font-semibold tracking-tight text-slate-400 transition hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-200 sm:text-lg"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
