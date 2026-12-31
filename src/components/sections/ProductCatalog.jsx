import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, Eye, SlidersHorizontal } from 'lucide-react'
import { productCategories, products } from '../../data/products'
import { DynamicIcon } from '../ui/IconMap'
import { SectionHeader } from '../ui/MotionPrimitives'
import { ProductModal } from '../ui/ProductModal'

export function ProductCatalog({ onBookProduct, onCustomizeProduct }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProduct, setSelectedProduct] = useState(null)

  const filtered =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory)

  return (
    <section id="solutions" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Systems & Products"
          title="Everything You Need to"
          highlight="Sell, Automate & Scale"
          subtitle="Explore ready-to-deploy business systems, flagship websites, bespoke software, and intelligent AI chatbots. Pick a product to preview modules, customize features, or book directly."
        />

        {/* Animated Category Filter Tabs */}
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {productCategories.map((cat) => {
            const active = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? 'text-white'
                    : 'border border-slate-200/80 bg-white/60 text-slate-600 hover:border-indigo-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="catalog-active-tab"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 shadow-glow"
                  />
                )}
                {cat.label}
              </button>
            )
          })}
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="group glass relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:shadow-card"
              >
                {/* Hover top accent line */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${product.accent} opacity-70 transition-opacity group-hover:opacity-100`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${product.accent} text-white shadow-lg`}
                  >
                    <DynamicIcon name={product.icon} className="h-6 w-6" />
                  </div>
                  <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-[11px] font-semibold text-indigo-600 dark:text-cyan-300">
                    {product.badge}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {product.name}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                  {product.tagline}
                </p>

                {/* Price + Delivery */}
                <div className="mt-5 flex items-baseline justify-between border-y border-slate-200/70 py-3.5 dark:border-white/[0.08]">
                  <div>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Starting from
                    </span>
                    <div className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                      PKR {product.price.toLocaleString()}
                    </div>
                  </div>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:bg-white/[0.06] dark:text-slate-300">
                    {product.delivery}
                  </span>
                </div>

                {/* Highlights */}
                <ul className="mt-4 flex-1 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Actions */}
                <div className="mt-6 flex flex-col gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="btn-secondary flex-1 px-3 py-2.5 text-xs"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Preview Modules
                    </button>
                    <button
                      onClick={() => onCustomizeProduct(product)}
                      className="btn-secondary flex-1 px-3 py-2.5 text-xs"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                      Customize
                    </button>
                  </div>
                  <button
                    onClick={() => onBookProduct(product)}
                    className="btn-primary w-full py-2.5 text-xs"
                  >
                    Book This Solution
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Rich Quick-View Product Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onBook={(p) => {
          setSelectedProduct(null)
          onBookProduct(p)
        }}
        onCustomize={(p) => {
          setSelectedProduct(null)
          onCustomizeProduct(p)
        }}
      />
    </section>
  )
}
