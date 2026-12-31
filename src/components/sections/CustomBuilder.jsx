import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Clock,
  Layers,
  Plus,
  RotateCcw,
  Trash2,
  Wand2,
} from 'lucide-react'
import {
  baseProjectTypes,
  customFeatureOptions,
  urgencyTiers,
} from '../../data/features'
import { SectionHeader } from '../ui/MotionPrimitives'

export function CustomBuilder({ builderState, setBuilderState, onSendToBooking }) {
  const [newCustomInput, setNewCustomInput] = useState('')

  const baseType =
    baseProjectTypes.find((b) => b.id === builderState.baseTypeId) || baseProjectTypes[0]
  const urgency =
    urgencyTiers.find((u) => u.id === builderState.urgencyId) || urgencyTiers[0]

  const toggleFeature = (id) => {
    setBuilderState((prev) => ({
      ...prev,
      selectedFeatureIds: prev.selectedFeatureIds.includes(id)
        ? prev.selectedFeatureIds.filter((x) => x !== id)
        : [...prev.selectedFeatureIds, id],
    }))
  }

  const addUniqueFeature = (e) => {
    e.preventDefault()
    const trimmed = newCustomInput.trim()
    if (!trimmed) return
    if (builderState.uniqueFeatures.includes(trimmed)) return
    setBuilderState((prev) => ({
      ...prev,
      uniqueFeatures: [...prev.uniqueFeatures, trimmed],
    }))
    setNewCustomInput('')
  }

  const removeUniqueFeature = (text) => {
    setBuilderState((prev) => ({
      ...prev,
      uniqueFeatures: prev.uniqueFeatures.filter((x) => x !== text),
    }))
  }

  const resetBuilder = () => {
    setBuilderState({
      baseTypeId: baseProjectTypes[0].id,
      selectedFeatureIds: ['ai-chatbot'],
      uniqueFeatures: [],
      urgencyId: 'standard',
      notes: '',
    })
  }

  const selectedObjects = customFeatureOptions.filter((f) =>
    builderState.selectedFeatureIds.includes(f.id)
  )
  const featuresPrice = selectedObjects.reduce((sum, f) => sum + f.price, 0)
  const featuresWeeks = selectedObjects.reduce((sum, f) => sum + f.weeks, 0)
  const rawTotal = baseType.basePrice + featuresPrice
  const estimatedTotal = Math.round((rawTotal * urgency.multiplier) / 500) * 500
  const speedFactor = urgency.id === 'accelerated' ? 0.72 : urgency.id === 'enterprise' ? 0.65 : 1
  const minWeeks = Math.max(1, Math.round((baseType.baseWeeks + featuresWeeks) * speedFactor))
  const maxWeeks = minWeeks + 2

  const groupedCategories = [...new Set(customFeatureOptions.map((f) => f.category))]

  const handleContinue = () => {
    onSendToBooking({
      baseType: baseType.name,
      selectedFeatures: selectedObjects.map((f) => f.name),
      uniqueFeatures: builderState.uniqueFeatures,
      urgency: urgency.label,
      estimatedTotal,
      timeline: `${minWeeks}–${maxWeeks} weeks`,
      notes: builderState.notes,
    })
  }

  return (
    <section id="custom-builder" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Custom Requirements Builder"
          title="Design Your Own"
          highlight="Unique Feature Scope"
          subtitle="Select a base system, toggle smart modules and AI integrations, and type in any custom unique features your business needs. Get an instant estimate and send it straight to booking."
        />

        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Interactive Configurator */}
          <div className="space-y-8 lg:col-span-8">
            {/* Step 1: Base Project Type */}
            <div className="glass rounded-3xl p-6 sm:p-7">
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  1. Choose Your Base Solution
                </h3>
                <button
                  onClick={resetBuilder}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition hover:text-indigo-500 dark:text-slate-400"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> Reset
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {baseProjectTypes.map((type) => {
                  const selected = builderState.baseTypeId === type.id
                  return (
                    <button
                      key={type.id}
                      onClick={() =>
                        setBuilderState((prev) => ({ ...prev, baseTypeId: type.id }))
                      }
                      className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                        selected
                          ? 'border-indigo-500 bg-indigo-500/10 shadow-glow'
                          : 'border-slate-200/80 bg-white/60 hover:border-indigo-400/50 dark:border-white/[0.08] dark:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          {type.name}
                        </span>
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-indigo-500 bg-indigo-500 text-white'
                              : 'border-slate-300 dark:border-white/20'
                          }`}
                        >
                          {selected && <Check className="h-3 w-3" />}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                        {type.desc}
                      </p>
                      <div className="mt-3 font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                        PKR {type.basePrice.toLocaleString()} · ~{type.baseWeeks} wks
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Step 2: Toggle Pre-Built Smart Features */}
            <div className="glass rounded-3xl p-6 sm:p-7">
              <h3 className="mb-5 font-display text-lg font-bold text-slate-900 dark:text-white">
                2. Add Smart Modules & AI Integrations
              </h3>
              <div className="space-y-6">
                {groupedCategories.map((cat) => (
                  <div key={cat}>
                    <div className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
                      {cat}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {customFeatureOptions
                        .filter((f) => f.category === cat)
                        .map((feat) => {
                          const active = builderState.selectedFeatureIds.includes(feat.id)
                          return (
                            <button
                              key={feat.id}
                              onClick={() => toggleFeature(feat.id)}
                              className={`flex flex-col justify-between rounded-2xl border p-3.5 text-left transition ${
                                active
                                  ? 'border-indigo-500 bg-indigo-500/10'
                                  : 'border-slate-200/80 bg-white/50 hover:border-indigo-400/50 dark:border-white/[0.08] dark:bg-white/[0.02]'
                              }`}
                            >
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <span className="rounded-md bg-slate-200/80 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-white/[0.08] dark:text-slate-300">
                                    {feat.tag}
                                  </span>
                                  <span
                                    className={`flex h-5 w-5 items-center justify-center rounded-md border text-white ${
                                      active
                                        ? 'border-indigo-500 bg-indigo-500'
                                        : 'border-slate-300 dark:border-white/20'
                                    }`}
                                  >
                                    {active && <Check className="h-3 w-3" />}
                                  </span>
                                </div>
                                <div className="mt-2 text-xs font-bold text-slate-900 dark:text-white">
                                  {feat.name}
                                </div>
                                <p className="mt-1 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                                  {feat.desc}
                                </p>
                              </div>
                              <div className="mt-3 font-mono text-[11px] font-semibold text-indigo-600 dark:text-cyan-300">
                                +PKR {feat.price.toLocaleString()}
                              </div>
                            </button>
                          )
                        })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 3: Add Custom Unique Feature Requirements */}
            <div className="glass rounded-3xl p-6 sm:p-7">
              <div className="flex items-center gap-2">
                <Wand2 className="h-5 w-5 text-indigo-500 dark:text-cyan-400" />
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  3. Add Your Own Custom Unique Features
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
                Have a specific workflow, unique AI idea, hardware device, or custom rule? Add each requirement below and we'll include it in your custom engineering quote.
              </p>

              <form onSubmit={addUniqueFeature} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={newCustomInput}
                  onChange={(e) => setNewCustomInput(e.target.value)}
                  placeholder="e.g., Dealer tier pricing + PDF invoice approval via WhatsApp..."
                  className="flex-1 rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                />
                <button type="submit" className="btn-secondary shrink-0 px-5 py-3 text-xs">
                  <Plus className="h-4 w-4" />
                  Add Requirement
                </button>
              </form>

              {/* Quick Suggestion Chips */}
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'Loyalty points & referral engine',
                  'Custom barcode/label printing',
                  'AI contract/PDF reader',
                  'Vendor commission auto-payouts',
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      if (!builderState.uniqueFeatures.includes(chip)) {
                        setBuilderState((prev) => ({
                          ...prev,
                          uniqueFeatures: [...prev.uniqueFeatures, chip],
                        }))
                      }
                    }}
                    className="rounded-lg border border-dashed border-indigo-400/50 bg-indigo-500/5 px-2.5 py-1 text-[11px] font-medium text-indigo-600 transition hover:bg-indigo-500/15 dark:text-cyan-300"
                  >
                    + {chip}
                  </button>
                ))}
              </div>

              {/* Added Unique Features List */}
              {builderState.uniqueFeatures.length > 0 && (
                <div className="mt-4 space-y-2">
                  {builderState.uniqueFeatures.map((feat) => (
                    <motion.div
                      key={feat}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="flex items-center justify-between gap-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2.5 text-sm text-slate-800 dark:text-slate-100"
                    >
                      <span className="flex items-center gap-2">
                        <Layers className="h-3.5 w-3.5 shrink-0 text-indigo-500 dark:text-cyan-400" />
                        {feat}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeUniqueFeature(feat)}
                        aria-label="Remove requirement"
                        className="text-slate-400 transition hover:text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Additional Project Notes */}
              <div className="mt-5">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Delivery Speed
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {urgencyTiers.map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() =>
                        setBuilderState((prev) => ({ ...prev, urgencyId: tier.id }))
                      }
                      className={`rounded-xl border px-3 py-2.5 text-center transition ${
                        builderState.urgencyId === tier.id
                          ? 'border-indigo-500 bg-indigo-500/15 text-indigo-700 dark:text-cyan-300'
                          : 'border-slate-200/80 bg-white/50 text-slate-600 dark:border-white/[0.08] dark:bg-white/[0.02] dark:text-slate-300'
                      }`}
                    >
                      <div className="text-xs font-bold">{tier.label}</div>
                      <div className="text-[10px] opacity-80">{tier.note}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Sticky Estimate Summary */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <div className="glass-strong relative overflow-hidden rounded-3xl p-6 shadow-2xl">
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400" />
              <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-cyan-300">
                Live Project Estimate
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                  PKR {estimatedTotal.toLocaleString()}
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400">est. range</span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                <Clock className="h-3.5 w-3.5" />
                {minWeeks}–{maxWeeks} weeks delivery
              </div>

              <div className="mt-5 space-y-3 border-y border-slate-200/80 py-4 text-xs dark:border-white/[0.08]">
                <div className="flex justify-between gap-2 font-semibold text-slate-900 dark:text-white">
                  <span>{baseType.name}</span>
                  <span className="font-mono">PKR {baseType.basePrice.toLocaleString()}</span>
                </div>
                {selectedObjects.map((f) => (
                  <div
                    key={f.id}
                    className="flex justify-between gap-2 text-slate-600 dark:text-slate-300"
                  >
                    <span>+ {f.name}</span>
                    <span className="font-mono">PKR {f.price.toLocaleString()}</span>
                  </div>
                ))}
                {builderState.uniqueFeatures.length > 0 && (
                  <div className="pt-1">
                    <div className="font-semibold text-indigo-600 dark:text-cyan-300">
                      Unique Requirements ({builderState.uniqueFeatures.length})
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                      Scoped individually during your free blueprint call.
                    </p>
                  </div>
                )}
                {urgency.multiplier > 1 && (
                  <div className="flex justify-between gap-2 font-medium text-amber-600 dark:text-amber-300">
                    <span>{urgency.label} pace</span>
                    <span className="font-mono">×{urgency.multiplier}</span>
                  </div>
                )}
              </div>

              <button onClick={handleContinue} className="btn-primary mt-6 w-full py-3.5 text-sm">
                Lock Estimate & Book Call
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="mt-3 text-center text-[11px] text-slate-500 dark:text-slate-400">
                No payment required today. Receive a detailed proposal & demo link within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
