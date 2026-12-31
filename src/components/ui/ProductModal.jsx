import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Layers, SlidersHorizontal, X } from 'lucide-react'
import { DynamicIcon } from './IconMap'

export function ProductModal({ product, onClose, onBook, onCustomize }) {
  const [tabIndex, setTabIndex] = useState(0)

  useEffect(() => {
    setTabIndex(0)
  }, [product])

  useEffect(() => {
    if (!product) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [product, onClose])

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-strong relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 shadow-2xl sm:p-8"
          >
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/70 text-slate-600 transition hover:bg-rose-500/10 hover:text-rose-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Header */}
            <div className="flex items-start gap-4 pr-10">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent} text-white shadow-lg`}
              >
                <DynamicIcon name={product.icon} className="h-7 w-7" />
              </div>
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-600 dark:text-cyan-300">
                  <Layers className="h-3 w-3" /> {product.badge} · {product.delivery}
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{product.tagline}</p>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {product.description}
            </p>

            {/* Impact Metrics */}
            <div className="mt-5 grid grid-cols-3 gap-3">
              {Object.entries(product.metrics).map(([key, val]) => (
                <div
                  key={key}
                  className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-3 text-center dark:border-white/[0.06] dark:bg-white/[0.03]"
                >
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {key}
                  </div>
                  <div className="mt-1 text-xs font-bold text-slate-900 dark:text-white sm:text-sm">
                    {val}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Module Tabs */}
            <div className="mt-6">
              <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Included Modules
              </div>
              <div className="flex flex-wrap gap-2">
                {product.modules.map((mod, idx) => (
                  <button
                    key={mod.title}
                    onClick={() => setTabIndex(idx)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      tabIndex === idx
                        ? 'bg-indigo-600 text-white shadow-glow'
                        : 'border border-slate-200 bg-white/60 text-slate-600 hover:border-indigo-400/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300'
                    }`}
                  >
                    {mod.title}
                  </button>
                ))}
              </div>
              <div className="mt-3 rounded-2xl border border-indigo-500/25 bg-indigo-500/5 p-4 text-sm text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-2 font-semibold text-indigo-600 dark:text-cyan-300">
                  <CheckCircle2 className="h-4 w-4" />
                  {product.modules[tabIndex].title} Module
                </div>
                <p className="mt-1.5 leading-relaxed">{product.modules[tabIndex].detail}</p>
              </div>
            </div>

            {/* Footer Price & CTA */}
            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200/80 pt-5 dark:border-white/[0.08] sm:flex-row sm:items-center">
              <div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Starting Investment</div>
                <div className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                  PKR {product.price.toLocaleString()}
                </div>
              </div>
              <div className="flex flex-wrap gap-2.5">
                <button onClick={() => onCustomize(product)} className="btn-secondary px-5 py-2.5 text-xs">
                  <SlidersHorizontal className="h-4 w-4" />
                  Add Custom Features
                </button>
                <button onClick={() => onBook(product)} className="btn-primary px-6 py-2.5 text-xs">
                  Book Now
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
