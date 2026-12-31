import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Bot, Cpu, MessageSquare, Terminal, Wand2, Zap } from 'lucide-react'
import { aiPlaygroundScenarios } from '../../data/features'
import { SectionHeader } from '../ui/MotionPrimitives'

export function AIShowcase({ onOpenChat, onApplyScenario }) {
  const [scenarioId, setScenarioId] = useState(aiPlaygroundScenarios[0].id)
  const scenario = aiPlaygroundScenarios.find((s) => s.id === scenarioId) || aiPlaygroundScenarios[0]

  return (
    <section id="ai-studio" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Unique AI Integration"
          title="Supercharge Your Business With"
          highlight="AI Chatbots & Automation"
          subtitle="We don't just bolt on a generic chat bubble—we engineer intelligent AI assistants trained on your real catalog, docs, and workflows so they sell, qualify, and book 24/7."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left 3 Pillars */}
          <div className="space-y-4 lg:col-span-5">
            {[
              {
                icon: Bot,
                title: 'Custom RAG Sales Chatbot',
                desc: 'Answers product, pricing, and policy questions accurately from your PDFs and database—zero hallucinations.',
                color: 'from-indigo-500 to-violet-500',
              },
              {
                icon: MessageSquare,
                title: 'Omnichannel Sync',
                desc: 'Deploy one smart brain across your website widget, WhatsApp Business, Instagram DMs, and internal Slack.',
                color: 'from-cyan-500 to-blue-500',
              },
              {
                icon: Zap,
                title: 'Action-Taking Workflows',
                desc: 'Goes beyond chat: generates instant project quotes, checks stock, creates CRM tickets, and books calls.',
                color: 'from-emerald-500 to-teal-500',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass group flex gap-4 rounded-3xl p-5 transition hover:border-indigo-500/40"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${item.color} text-white shadow-lg`}
                >
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}

            <button onClick={onOpenChat} className="btn-primary w-full py-3.5 text-sm">
              <Terminal className="h-4 w-4" />
              Open Live Interactive AI Chatbot
            </button>
          </div>

          {/* Right Live AI Scenario Lab */}
          <div className="lg:col-span-7">
            <div className="glass-strong flex h-full flex-col overflow-hidden rounded-3xl p-6 shadow-2xl sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-4 dark:border-white/[0.08]">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white">
                    <Wand2 className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-slate-900 dark:text-white">
                      Live AI Integration Playground
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Preview how AI understands customer requirements
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-indigo-600 dark:text-cyan-300">
                  <Cpu className="h-3 w-3" /> Simulated Preview
                </span>
              </div>

              {/* Scenario Switch Tabs */}
              <div className="mt-5 flex flex-wrap gap-2">
                {aiPlaygroundScenarios.map((sc) => (
                  <button
                    key={sc.id}
                    onClick={() => setScenarioId(sc.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      scenarioId === sc.id
                        ? 'bg-indigo-600 text-white shadow-glow'
                        : 'border border-slate-200 bg-white/60 text-slate-600 hover:border-indigo-400/50 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>

              {/* Simulated Prompt -> Response */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="mt-5 flex flex-1 flex-col gap-4"
                >
                  <div className="rounded-2xl border border-slate-200/70 bg-slate-50/90 p-4 dark:border-white/[0.06] dark:bg-white/[0.03]">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      Customer Input
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-white">
                      “{scenario.prompt}”
                    </p>
                  </div>

                  <div className="flex-1 rounded-2xl border border-indigo-500/30 bg-indigo-500/10 p-4">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-indigo-600 dark:text-cyan-300">
                      <Bot className="h-3.5 w-3.5" />
                      NizamTech AI Response
                    </div>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {scenario.response.split('**').map((part, i) =>
                        i % 2 === 1 ? (
                          <strong key={i} className="font-semibold text-slate-900 dark:text-white">
                            {part}
                          </strong>
                        ) : (
                          part
                        )
                      )}
                    </p>

                    <div className="mt-4">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-indigo-500 dark:text-cyan-300">
                        Auto-Extracted Requirements
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {scenario.extracted.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-indigo-500/30 bg-white/70 px-2.5 py-1 text-xs font-medium text-slate-800 dark:bg-surface-900/70 dark:text-slate-100"
                          >
                            + {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onApplyScenario(scenario)}
                    className="btn-secondary w-full py-3 text-xs sm:text-sm"
                  >
                    Build This Quote in Custom Builder
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
