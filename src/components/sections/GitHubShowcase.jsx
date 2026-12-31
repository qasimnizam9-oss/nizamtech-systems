import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Code2, Github } from 'lucide-react'
import { githubCategories, githubProjects } from '../../data/githubProjects'
import { siteConfig } from '../../data/siteConfig'
import { SectionHeader } from '../ui/MotionPrimitives'

export function GitHubShowcase({ onRequestSimilar }) {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? githubProjects
      : githubProjects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="section-container">
        <SectionHeader
          badge="Verified GitHub Portfolio"
          title="Real Projects Built by"
          highlight={siteConfig.founder}
          subtitle="Every system below is sourced directly from our public GitHub repositories. Inspect the source code or request a customized version tailored to your business."
        />

        {/* Category Filter Tabs + GitHub Profile Pill */}
        <div className="mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex flex-wrap justify-center gap-2">
            {githubCategories.map((cat) => {
              const active = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                    active
                      ? 'text-white'
                      : 'border border-slate-200/80 bg-white/60 text-slate-600 hover:border-indigo-400/50 hover:text-slate-900 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="github-active-tab"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 shadow-glow"
                    />
                  )}
                  {cat.label}
                </button>
              )
            })}
          </div>

          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/75 px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-indigo-500/60 hover:text-indigo-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
            <span>@{siteConfig.githubUsername} · 27+ Repos</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group glass relative flex flex-col overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-500/40 hover:shadow-card"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.accent} opacity-80 transition-opacity group-hover:opacity-100`}
                />

                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${project.accent} text-white shadow-lg`}
                  >
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="rounded-full border border-indigo-500/25 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-indigo-600 dark:text-cyan-300">
                      {project.badge}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                      Updated {project.updated}
                    </span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {project.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {project.summary}
                </p>

                {/* Tech Stack Chips */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200/80 bg-slate-100/80 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-5 flex gap-2 border-t border-slate-200/70 pt-4 dark:border-white/[0.08]">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-secondary flex-1 px-3 py-2 text-xs"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source Code
                  </a>
                  <button
                    onClick={() => onRequestSimilar(project)}
                    className="btn-primary flex-1 px-3 py-2 text-xs"
                  >
                    Order Similar
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
