import { motion, useInView, useSpring, useMotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function AnimatedCounter({ value, decimals = 0, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 'some' })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { damping: 28, stiffness: 90 })
  const [display, setDisplay] = useState('0')

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  useEffect(() => {
    const unsub = springValue.on('change', (latest) => {
      setDisplay(latest.toFixed(decimals))
    })
    return () => unsub()
  }, [springValue, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {display}
      {suffix}
    </span>
  )
}

export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Top gradient aurora orbs */}
      <motion.div
        animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-indigo-500/20 blur-[120px] dark:bg-indigo-600/20"
      />
      <motion.div
        animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.06, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-20 -right-24 h-[460px] w-[460px] rounded-full bg-cyan-400/20 blur-[120px] dark:bg-cyan-500/15"
      />
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-10 left-10 h-[420px] w-[420px] rounded-full bg-violet-500/15 blur-[130px] dark:bg-violet-600/15"
      />
      {/* Subtle architectural grid */}
      <div className="bg-grid-pattern mask-radial absolute inset-0" />
    </div>
  )
}

export function SectionHeader({ badge, title, highlight, subtitle, center = true }) {
  return (
    <Reveal className={`mb-12 sm:mb-16 ${center ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl'}`}>
      {badge && (
        <span className="section-badge mb-4">
          <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-cyan-400" />
          {badge}
        </span>
      )}
      <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
