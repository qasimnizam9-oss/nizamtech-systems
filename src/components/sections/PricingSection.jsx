import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check, Zap } from 'lucide-react'
import { pricingPlans } from '../../data/pricing'
import { SectionHeader } from '../ui/MotionPrimitives'

export function PricingSection({ onSelectPlan }) {
  const [billing, setBilling] = useState('oneTime')

  return (
    <section id="pricing" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Transparent Pricing"
          title="Flexible Plans Built for"
          highlight="Maximum ROI"
          subtitle="Choose a clear one-time build with full source code ownership, or spread your investment with an all-inclusive managed monthly plan."
        />

        {/* One-time vs Monthly Toggle */}
        <div className="mb-12 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-slate-200/80 bg-white/70 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.03]">
            {[
              { id: 'oneTime', label: 'One-Time Project' },
              { id: 'monthly', label: 'Managed Monthly' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setBilling(opt.id)}
                className={`relative rounded-full px-5 py-2 text-xs font-semibold transition sm:text-sm ${
                  billing === opt.id
                    ? 'text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {billing === opt.id && (
                  <motion.span
                    layoutId="pricing-toggle-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 shadow-glow"
                  />
                )}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <motion.div
              key={plan.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.25 }}
              className={`relative flex flex-col overflow-hidden rounded-3xl p-7 ${
                plan.featured
                  ? 'glass-strong border-2 border-indigo-500/60 shadow-glow'
                  : 'glass'
              }`}
            >
              {plan.featured && (
                <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
              )}

              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{plan.subtitle}</p>
                </div>
                {plan.badge && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                      plan.featured
                        ? 'bg-gradient-to-r from-indigo-600 to-cyan-500 text-white'
                        : 'border border-indigo-500/25 bg-indigo-500/10 text-indigo-600 dark:text-cyan-300'
                    }`}
                  >
                    {plan.featured && <Zap className="h-3 w-3" />}
                    {plan.badge}
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-baseline gap-1.5 border-b border-slate-200/70 pb-5 dark:border-white/[0.08]">
                <span className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
                  PKR {(billing === 'oneTime' ? plan.oneTime : plan.monthly).toLocaleString()}
                </span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {billing === 'oneTime' ? 'starting / one-time' : '/ month · cancel anytime'}
                </span>
              </div>

              <div className="mt-3 font-mono text-[11px] text-indigo-600 dark:text-cyan-300">
                {plan.delivery}
              </div>

              <ul className="mt-5 flex-1 space-y-3 text-sm text-slate-700 dark:text-slate-200">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelectPlan(plan, billing)}
                className={`mt-7 w-full py-3.5 text-sm ${
                  plan.featured ? 'btn-primary' : 'btn-secondary'
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
