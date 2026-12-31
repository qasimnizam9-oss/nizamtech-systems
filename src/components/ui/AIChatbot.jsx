import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bot, Send, X } from 'lucide-react'
import { siteConfig } from '../../data/siteConfig'
import { BrandLogo } from './BrandLogo'

const QUICK_PROMPTS = [
  'Show real GitHub projects',
  'Add a custom AI chatbot',
  'I need a business website',
  'Estimate custom features',
]

function generateAIReply(raw) {
  const q = raw.toLowerCase()
  if (q.includes('github') || q.includes('portfolio') || q.includes('real') || q.includes('project')) {
    return {
      text: `You can explore **27+ public repos** from **${siteConfig.founder}** on GitHub—including **SmartTruck AI**, **SaaS BI Dashboard**, **Face Recognition Attendance System**, **React E-Commerce Storefront**, and **Brew & Bite Café**.`,
      action: { label: 'View GitHub Portfolio', href: '#projects' },
    }
  }
  if (q.includes('pos') || q.includes('erp') || q.includes('inventory') || q.includes('system')) {
    return {
      text: 'Our **Smart ERP & POS Suite** (PKR 55,000) includes multi-branch inventory, barcode billing, staff roles, profit reports, and WhatsApp receipts. We can also add custom modules tailored to your exact workflow.',
      action: { label: 'Jump to Systems', href: '#solutions' },
    }
  }
  if (q.includes('website') || q.includes('store') || q.includes('ecommerce') || q.includes('shop')) {
    return {
      text: 'Our **Flagship Business Website** starts at **PKR 25,000** (1–2 weeks) and **E-Commerce Storefronts** start at **PKR 45,000**. Both include smooth React animations, SEO, booking funnels, and optional AI sales chat.',
      action: { label: 'View Pricing Plans', href: '#pricing' },
    }
  }
  if (q.includes('ai') || q.includes('bot') || q.includes('whatsapp') || q.includes('automat')) {
    return {
      text: 'Our **AI Chatbot & Workflow Integration** (PKR 20,000) is trained directly on your docs and product catalog. It answers 24/7 on your website & WhatsApp, qualifies leads, recommends systems, and books meetings automatically.',
      action: { label: 'Explore AI Studio', href: '#ai-studio' },
    }
  }
  if (q.includes('price') || q.includes('cost') || q.includes('budget') || q.includes('plan')) {
    return {
      text: 'We offer affordable, transparent one-time or managed monthly plans in PKR:\n• **Launch Website:** PKR 25,000 (or Rs. 4,500/mo)\n• **Smart Business System:** PKR 55,000 (or Rs. 8,500/mo)\n• **Custom Software Suite:** PKR 95,000 (or Rs. 14,500/mo)\nWant a custom quote based on your exact unique features?',
      action: { label: 'Open Custom Builder', href: '#custom-builder' },
    }
  }
  if (q.includes('custom') || q.includes('unique') || q.includes('feature') || q.includes('estimate') || q.includes('software')) {
    return {
      text: 'You can design your exact software scope right now! In our **Custom Builder**, select a base system, toggle smart modules, and type your own unique requirements for an instant price & timeline estimate.',
      action: { label: 'Build Custom Scope', href: '#custom-builder' },
    }
  }
  if (q.includes('book') || q.includes('call') || q.includes('demo') || q.includes('contact')) {
    return {
      text: 'You can book a free 30-minute discovery & demo call right below—no payment required. We will review your requirements and share a clear milestone plan within 24 hours.',
      action: { label: 'Book Free Demo', href: '#booking' },
    }
  }
  return {
    text: `Great question! At **${siteConfig.fullName}**, we build **Business Systems**, **High-Converting Websites**, **Custom Software**, and **AI Chatbot Integrations**. Tell me what you're building or use our Custom Builder to list your unique features!`,
    action: { label: 'Try Custom Builder', href: '#custom-builder' },
  }
}

export function AIChatbot({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      text: `Hi there! I'm the **${siteConfig.brandName} AI Concierge**. Ask me about our systems, websites, AI chatbot integrations, or tell me your custom feature ideas—I'll point you to the best fit.`,
      action: { label: 'Open Custom Builder', href: '#custom-builder' },
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing, isOpen])

  const sendMessage = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const userMsg = { id: `u-${Date.now()}`, role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      const reply = generateAIReply(trimmed)
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', ...reply },
      ])
      setTyping(false)
    }, 600)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendMessage(input)
  }

  const renderBold = (text) =>
    text.split('**').map((part, i) =>
      i % 2 === 1 ? (
        <strong key={i} className="font-semibold text-slate-900 dark:text-white">
          {part}
        </strong>
      ) : (
        part
      )
    )

  return (
    <>
      {/* Floating Launch Button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsOpen(true)}
            aria-label="Open AI Chatbot Assistant"
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-4 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:brightness-110"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-200 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
            </span>
            <Bot className="h-5 w-5" />
            <span className="hidden sm:inline">AI Assistant</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat Drawer Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="glass-strong fixed bottom-4 right-4 z-50 flex h-[540px] max-h-[82vh] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl shadow-2xl sm:bottom-6 sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-indigo-600 via-violet-600 to-cyan-500 px-4 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <BrandLogo idSuffix="chat" className="h-9 w-9 shrink-0" />
                <div>
                  <div className="font-display text-sm font-bold leading-tight">
                    {siteConfig.brandName} AI Concierge
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] text-white/85">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    Online · Interactive Demo Mode
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close AI assistant"
                className="rounded-lg p-1.5 text-white/80 transition hover:bg-white/20 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-3 overflow-y-auto p-4 text-xs leading-relaxed">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'border border-slate-200/80 bg-white/90 text-slate-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200'
                    }`}
                  >
                    <div className="whitespace-pre-line">{renderBold(msg.text)}</div>
                    {msg.action && (
                      <a
                        href={msg.action.href}
                        onClick={() => setIsOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 rounded-lg bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-600 transition hover:bg-indigo-500/25 dark:text-cyan-300"
                      >
                        {msg.action.label}
                        <ArrowRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3 dark:border-white/10 dark:bg-white/[0.06]">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-indigo-400 [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="flex flex-wrap gap-1.5 border-t border-slate-200/70 px-3 pt-2.5 pb-1 dark:border-white/[0.08]">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip}
                  onClick={() => sendMessage(chip)}
                  className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-1 text-[10px] font-semibold text-indigo-600 transition hover:bg-indigo-500/20 dark:text-cyan-300"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <form onSubmit={handleSubmit} className="flex gap-2 p-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about systems, AI, or custom ideas..."
                className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-white/10 dark:bg-surface-950/80 dark:text-white"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white transition hover:bg-indigo-500"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  )
}
