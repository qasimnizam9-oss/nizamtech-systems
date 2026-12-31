import {
  BarChart3,
  Bot,
  CalendarCheck,
  Code2,
  Compass,
  Cpu,
  Globe,
  Layers,
  Palette,
  PlugZap,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Zap,
} from 'lucide-react'

const icons = {
  Layers,
  CalendarCheck,
  Globe,
  ShoppingBag,
  Code2,
  Bot,
  Cpu,
  Sparkles: Zap,
  BarChart3,
  ShieldCheck,
  PlugZap,
  Compass,
  Palette,
  Rocket,
}

export function DynamicIcon({ name, className = 'w-5 h-5' }) {
  const Icon = icons[name] || Zap
  return <Icon className={className} />
}
