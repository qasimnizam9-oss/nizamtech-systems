import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Lock,
  PlugZap,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react'
import { featureTabs } from '../../data/features'
import { DynamicIcon } from '../ui/IconMap'
import { SectionHeader } from '../ui/MotionPrimitives'

function TabVisualPreview({ type }) {
  if (type === 'ai') {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="font-mono">ai-agent://sales-concierge</span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-500">
            Active 24/7
          </span>
        </div>
        <div className="rounded-2xl border border-slate-200/70 bg-white/80 p-3.5 text-xs dark:border-white/10 dark:bg-white/[0.04]">
          <span className="font-semibold text-slate-400">Visitor:</span>{' '}
          <span className="text-slate-800 dark:text-slate-100">
            “Do you build custom POS systems with WhatsApp receipts?”
          </span>
        </div>
        <div className="flex gap-2.5 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-3.5 text-xs">
          <Bot className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
          <div className="text-slate-700 dark:text-slate-200">
            “Yes! Our Smart ERP & POS Suite includes WhatsApp invoicing, multi-branch stock & AI insights. Want me to add it to your custom quote?”
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded-lg bg-indigo-600 px-2 py-1 text-[10px] font-semibold text-white">
                Add to Quote
              </span>
              <span className="rounded-lg border border-indigo-400/40 px-2 py-1 text-[10px] font-semibold text-indigo-600 dark:text-cyan-300">
                Book Demo
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'analytics') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs text-slate-500 dark:text-slate-400">Monthly Recurring Growth</div>
            <div className="font-display text-2xl font-bold text-slate-900 dark:text-white">PKR 485,000</div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-500">
            <TrendingUp className="h-3.5 w-3.5" /> +32.8%
          </span>
        </div>
        <div className="flex h-32 items-end gap-2 rounded-2xl border border-slate-200/70 bg-white/60 p-4 dark:border-white/[0.06] dark:bg-white/[0.03]">
          {[32, 48, 41, 63, 59, 77, 88, 95].map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-600 to-cyan-400"
            />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
          <div className="rounded-xl bg-white/70 p-2 dark:bg-white/[0.04]">
            <div className="font-bold text-slate-900 dark:text-white">4.9%</div>
            <div className="text-slate-500">Conv. Rate</div>
          </div>
          <div className="rounded-xl bg-white/70 p-2 dark:bg-white/[0.04]">
            <div className="font-bold text-slate-900 dark:text-white">1.2s</div>
            <div className="text-slate-500">Reply Time</div>
          </div>
          <div className="rounded-xl bg-white/70 p-2 dark:bg-white/[0.04]">
            <div className="font-bold text-slate-900 dark:text-white">94%</div>
            <div className="text-slate-500">Forecast</div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'security') {
    return (
      <div className="space-y-2.5">
        {[
          { label: 'AES-256 Encrypted Storage', status: 'Verified' },
          { label: 'Role-Based Access Control (RBAC)', status: 'Enabled' },
          { label: 'Automated Daily Cloud Backups', status: '02:00 UTC' },
          { label: 'Audit Logs & 2FA Authentication', status: 'Protected' },
        ].map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-white/75 px-4 py-3 text-xs dark:border-white/[0.06] dark:bg-white/[0.03]"
          >
            <span className="flex items-center gap-2.5 font-medium text-slate-800 dark:text-slate-200">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              {row.label}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-600 dark:text-emerald-300">
              <Lock className="h-2.5 w-2.5" /> {row.status}
            </span>
          </div>
        ))}
      </div>
    )
  }

  if (type === 'integrations') {
    const tools = ['Stripe', 'WhatsApp API', 'OpenAI / Gemini', 'Google Calendar', 'QuickBooks', 'Slack', 'Twilio SMS', 'Shopify', 'Webhooks']
    return (
      <div className="grid grid-cols-3 gap-2.5">
        {tools.map((tool, i) => (
          <motion.div
            key={tool}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="flex flex-col items-center justify-center gap-1.5 rounded-2xl border border-slate-200/70 bg-white/80 p-3 text-center text-xs font-semibold text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-200"
          >
            <PlugZap className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
            <span>{tool}</span>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Core Modules', val: 'Ready', sub: 'Plug & play UI' },
          { label: 'Responsive', val: '100%', sub: 'Web · Tablet · Mobile' },
          { label: 'Speed Score', val: '98/100', sub: 'Optimized bundle' },
          { label: 'Architecture', val: 'Modular', sub: 'Easy to extend' },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-200/70 bg-white/80 p-3.5 dark:border-white/[0.06] dark:bg-white/[0.04]"
          >
            <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
              {card.label}
            </div>
            <div className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {card.val}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400">{card.sub}</div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-indigo-500/25 bg-indigo-500/10 px-4 py-3 text-xs font-medium text-indigo-700 dark:text-cyan-200">
        Clean React + modular API foundation ensures adding new unique features takes days—not months.
      </div>
    </div>
  )
}

export function FeatureTabs() {
  const [activeId, setActiveId] = useState(featureTabs[0].id)
  const activeTab = featureTabs.find((t) => t.id === activeId) || featureTabs[0]

  return (
    <section id="features" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Platform Feature Tabs"
          title="Explore Every"
          highlight="Capability & Advantage"
          subtitle="Switch between interactive tabs to see how our websites, systems, and custom software outperform generic templates and attract more bookings."
        />

        {/* Interactive Tab Selector */}
        <div className="mx-auto mb-8 flex max-w-4xl flex-wrap justify-center gap-2 rounded-2xl border border-slate-200/80 bg-white/60 p-2 backdrop-blur-xl dark:border-white/[0.08] dark:bg-white/[0.03]">
          {featureTabs.map((tab) => {
            const isActive = tab.id === activeId
            return (
              <button
                key={tab.id}
                onClick={() => setActiveId(tab.id)}
                className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'text-white'
                    : 'text-slate-600 hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="feature-tab-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 shadow-glow"
                  />
                )}
                <DynamicIcon name={tab.icon} className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Content Panel */}
        <div className="glass-strong mx-auto max-w-6xl overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="grid items-center gap-10 lg:grid-cols-12"
            >
              {/* Left Text */}
              <div className="lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                  <DynamicIcon name={activeTab.icon} className="h-3.5 w-3.5" />
                  {activeTab.label}
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                  {activeTab.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {activeTab.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeTab.bullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 grid grid-cols-3 gap-3">
                  {activeTab.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 dark:border-white/[0.06] dark:bg-white/[0.03]"
                    >
                      <div className="font-display text-lg font-bold text-indigo-600 dark:text-cyan-300 sm:text-xl">
                        {m.value}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                <a href="#custom-builder" className="btn-primary mt-7 px-6 py-3 text-xs">
                  Add These Features to My Build
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              {/* Right Interactive Visual */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-slate-200/80 bg-slate-100/80 p-5 dark:border-white/[0.08] dark:bg-surface-950/70 sm:p-6">
                  <TabVisualPreview type={activeTab.previewType} />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
