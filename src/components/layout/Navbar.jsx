import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bot, Menu, Moon, Sun, X } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { BrandLogo } from '../ui/BrandLogo'

export function Navbar({ theme, onToggleTheme, onOpenChat }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200/80 bg-white/80 py-3 backdrop-blur-xl dark:border-white/[0.08] dark:bg-surface-950/80'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="section-container flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="#top" className="group flex items-center gap-2.5">
          <BrandLogo
            idSuffix="nav"
            className="h-10 w-10 drop-shadow-[0_0_12px_rgba(59,130,246,0.35)] transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <div className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white">
              {siteConfig.brandName}
              <span className="gradient-text">.{siteConfig.brandAccent}</span>
            </div>
            <div className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500 dark:text-slate-400 sm:block">
              Software · Systems · AI
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 rounded-full border border-slate-200/70 bg-white/60 px-2 py-1.5 backdrop-blur-lg dark:border-white/[0.08] dark:bg-white/[0.03] lg:flex">
          {siteConfig.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-200/60 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenChat}
            className="hidden items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-indigo-300 sm:inline-flex"
            title="Ask our AI Assistant"
          >
            <Bot className="h-4 w-4" />
            Ask AI
          </button>

          <button
            onClick={onToggleTheme}
            aria-label="Toggle dark and light theme"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/70 text-slate-700 transition hover:border-indigo-400/50 hover:text-indigo-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 dark:hover:text-cyan-300"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a href="#booking" className="btn-primary hidden px-4 py-2 text-xs sm:inline-flex">
            Book Project
            <ArrowRight className="h-3.5 w-3.5" />
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-white/70 text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-b border-slate-200/80 bg-white/95 backdrop-blur-2xl dark:border-white/10 dark:bg-surface-950/95 lg:hidden"
          >
            <div className="section-container flex flex-col gap-1 py-4">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-indigo-500/10 hover:text-indigo-600 dark:text-slate-200 dark:hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2 border-t border-slate-200/80 pt-3 dark:border-white/10">
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenChat()
                  }}
                  className="btn-secondary w-full"
                >
                  <Bot className="h-4 w-4 text-indigo-400" />
                  Launch AI Assistant
                </button>
                <a
                  href="#booking"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full"
                >
                  Book Consultation
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
