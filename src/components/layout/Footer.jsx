import { useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone, Send } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { BrandLogo } from '../ui/BrandLogo'

export function Footer({ onNotify }) {
  const [email, setEmail] = useState('')

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    onNotify(`Subscribed ${email} for product updates & AI demos!`)
    setEmail('')
  }

  return (
    <footer className="relative border-t border-slate-200/80 bg-white/60 pt-16 pb-10 backdrop-blur-xl dark:border-white/[0.08] dark:bg-surface-950/80">
      <div className="section-container">
        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <BrandLogo
                idSuffix="footer"
                className="h-9 w-9 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]"
              />
              <span className="font-display text-lg font-bold text-slate-900 dark:text-white">
                {siteConfig.brandName}
                <span className="gradient-text">.{siteConfig.brandAccent}</span>
              </span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {siteConfig.tagline}. Tailored digital products designed to attract customers, automate operations, and scale with AI.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              {siteConfig.availability}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Solutions
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><a href="#solutions" className="transition hover:text-indigo-500 dark:hover:text-cyan-300">Smart ERP & POS Systems</a></li>
              <li><a href="#projects" className="transition hover:text-indigo-500 dark:hover:text-cyan-300">Verified GitHub Projects</a></li>
              <li><a href="#solutions" className="transition hover:text-indigo-500 dark:hover:text-cyan-300">Bespoke Custom Software</a></li>
              <li><a href="#ai-studio" className="transition hover:text-indigo-500 dark:hover:text-cyan-300">AI Chatbots & Automation</a></li>
              <li><a href="#custom-builder" className="transition hover:text-indigo-500 dark:hover:text-cyan-300">Custom Feature Builder</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-400">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
                <a href={`mailto:${siteConfig.email}`} className="transition hover:text-indigo-500 dark:hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-indigo-500 dark:text-cyan-400" />
                <span>{siteConfig.location}</span>
              </li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {siteConfig.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-medium text-slate-600 transition hover:border-indigo-400/50 hover:text-indigo-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-white"
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-slate-900 dark:text-white">
              AI & Product Insights
            </h4>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
              Get monthly demos of our latest systems, website kits, and AI automation templates.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-white/10 dark:bg-white/[0.04] dark:text-white"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-3.5 text-white transition hover:bg-indigo-500"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-6 text-xs text-slate-500 dark:border-white/[0.08] dark:text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with React · Tailwind CSS · Framer Motion · AI-Ready Architecture</p>
        </div>
      </div>
    </footer>
  )
}
