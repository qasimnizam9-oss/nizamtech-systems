import { processSteps } from '../../data/testimonials'
import { DynamicIcon } from '../ui/IconMap'
import { Reveal, SectionHeader } from '../ui/MotionPrimitives'

export function ProcessSection() {
  return (
    <section className="relative py-20 sm:py-24">
      <div className="section-container">
        <SectionHeader
          badge="How We Work"
          title="From Idea to Launch in"
          highlight="4 Structured Steps"
          subtitle="Clear milestones, weekly interactive demos, and zero guesswork from your first requirement note to full go-live."
        />

        <div className="relative grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item, idx) => (
            <Reveal key={item.step} delay={idx * 0.08}>
              <div className="glass relative h-full rounded-3xl p-6 transition hover:-translate-y-1 hover:border-indigo-500/40">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-cyan-400 text-white shadow-glow">
                    <DynamicIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-slate-300 dark:text-white/15">
                    {item.step}
                  </span>
                </div>
                <span className="mt-4 inline-block rounded-full bg-indigo-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:text-cyan-300">
                  {item.duration}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
