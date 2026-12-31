import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  CalendarCheck,
  CheckCircle2,
  Layers,
  Mail,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { SectionHeader } from '../ui/MotionPrimitives'

export function BookingSection({ bookingContext, onClearContext, onNotify }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: 'Business System (ERP / POS / CRM)',
    budget: 'PKR 25,000 – 60,000',
    details: '',
  })
  const [submitted, setSubmitted] = useState(null)

  // Auto-populate when user comes from Product Catalog, Pricing, AI Lab, or Custom Builder
  useEffect(() => {
    if (!bookingContext) return
    setSubmitted(null)
    setForm((prev) => ({
      ...prev,
      service: bookingContext.title || prev.service,
      budget: bookingContext.estimatedTotal
        ? `~PKR ${bookingContext.estimatedTotal.toLocaleString()} (est.)`
        : prev.budget,
      details: bookingContext.summary || prev.details,
    }))
  }, [bookingContext])

  const handleSubmit = (e) => {
    e.preventDefault()
    const refId = `NX-${Math.floor(100000 + Math.random() * 900000)}`
    setSubmitted({ ...form, refId })
    onNotify(`Booking request ${refId} saved! We'll reply within 24 hours.`)
  }

  return (
    <section id="booking" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Book Your Build"
          title="Ready to Turn Your Vision Into a"
          highlight="Live Revenue System?"
          subtitle="Reserve a free discovery call or request a tailored demo & proposal. Your selected features and unique requirements travel right into this form."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Direct Contact & Guarantees */}
          <div className="space-y-5 lg:col-span-5">
            <div className="glass-strong rounded-3xl p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-300">
                <CalendarCheck className="h-3.5 w-3.5" />
                Free 30-Min Architecture & AI Demo Call
              </div>
              <h3 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                What happens next?
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                {[
                  'We review your system type & unique custom features',
                  'You get a live interactive demo tailored to your industry',
                  'We send a fixed milestone timeline & transparent quote',
                  'Start building with weekly progress previews',
                ].map((step) => (
                  <li key={step} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 border-t border-slate-200/70 pt-5 text-sm dark:border-white/[0.08]">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/60 p-3 transition hover:border-indigo-400/50 dark:border-white/[0.06] dark:bg-white/[0.03]"
                >
                  <Mail className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {siteConfig.email}
                  </span>
                </a>
                <div className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/60 p-3 dark:border-white/[0.06] dark:bg-white/[0.03]">
                  <Phone className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    {siteConfig.phone}
                  </span>
                </div>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chat Directly on WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Right Smart Booking Form */}
          <div className="lg:col-span-7">
            <div className="glass-strong rounded-3xl p-6 shadow-2xl sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white shadow-lg">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    Booking Request Confirmed!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-600 dark:text-slate-300">
                    Thank you, <strong>{submitted.name}</strong>. Your inquiry for{' '}
                    <strong>{submitted.service}</strong> has been logged locally as a frontend preview.
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-4 py-1.5 font-mono text-xs font-semibold text-indigo-600 dark:text-cyan-300">
                    Reference: {submitted.refId}
                  </div>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmitted(null)
                        onClearContext()
                      }}
                      className="btn-secondary px-5 py-2.5 text-xs"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Attached Context Banner */}
                  {bookingContext && (
                    <div className="flex items-start justify-between gap-3 rounded-2xl border border-indigo-500/35 bg-indigo-500/10 p-3.5 text-xs">
                      <div className="flex items-start gap-2">
                        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500 dark:text-cyan-400" />
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white">
                            Attached: {bookingContext.title}
                          </div>
                          {bookingContext.estimatedTotal && (
                            <div className="text-slate-600 dark:text-slate-300">
                              Estimated scope: PKR {bookingContext.estimatedTotal.toLocaleString()}
                              {bookingContext.timeline ? ` · ${bookingContext.timeline}` : ''}
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onClearContext}
                        className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-slate-900 dark:hover:text-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Full Name *
                      </label>
                      <input
                        required
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Work Email *
                      </label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Business / Brand Name
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Company name"
                        className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+1 555 000 0000"
                        className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Interested Solution
                      </label>
                      <input
                        type="text"
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Estimated Budget
                      </label>
                      <input
                        type="text"
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Project Goals & Custom Unique Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Tell us about your business, what system or website you need, AI chatbot ideas, and any unique custom features..."
                      className="w-full rounded-xl border border-slate-300 bg-white/85 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-surface-950/70 dark:text-white"
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full py-3.5 text-sm">
                    <Send className="h-4 w-4" />
                    Confirm Free Demo & Proposal Request
                  </button>
                  <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                    Frontend demo mode: ready to connect to your backend API, email service, or CRM webhook.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
