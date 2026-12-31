import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Quote, Star } from 'lucide-react'
import { faqs, testimonials } from '../../data/testimonials'
import { Reveal, SectionHeader } from '../ui/MotionPrimitives'

export function TestimonialsFAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="relative py-20 sm:py-28">
      <div className="section-container">
        {/* Testimonials */}
        <SectionHeader
          badge="Client Results"
          title="Trusted by Businesses That"
          highlight="Demand Real Outcomes"
          subtitle="Hear how founders and operations leaders use our systems, websites, and AI chatbots to grow faster."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 0.08}>
              <div className="glass flex h-full flex-col justify-between rounded-3xl p-6 transition hover:border-indigo-500/40">
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-amber-400">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <Quote className="h-5 w-5 text-indigo-400/50" />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    “{t.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200/70 pt-4 dark:border-white/[0.08]">
                  <div>
                    <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      {t.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{t.role}</div>
                  </div>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-300">
                    {t.metric}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="mx-auto mt-24 max-w-3xl">
          <div className="mb-10 text-center">
            <span className="section-badge mb-3">Quick Answers</span>
            <h2 className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openIndex === idx
              return (
                <div
                  key={item.q}
                  className="glass overflow-hidden rounded-2xl transition hover:border-indigo-500/35"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                  >
                    <span className="font-display text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-indigo-500 transition-transform duration-200 dark:text-cyan-400 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-200/70 px-5 py-4 text-sm leading-relaxed text-slate-600 dark:border-white/[0.06] dark:text-slate-300 sm:px-6">
                          {item.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
