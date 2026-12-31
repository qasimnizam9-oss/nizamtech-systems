import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { useTheme } from './hooks/useTheme'
import { AmbientBackground } from './components/ui/MotionPrimitives'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/sections/Hero'
import { ProductCatalog } from './components/sections/ProductCatalog'
import { GitHubShowcase } from './components/sections/GitHubShowcase'
import { FeatureTabs } from './components/sections/FeatureTabs'
import { AIShowcase } from './components/sections/AIShowcase'
import { CustomBuilder } from './components/sections/CustomBuilder'
import { PricingSection } from './components/sections/PricingSection'
import { ProcessSection } from './components/sections/ProcessSection'
import { TestimonialsFAQ } from './components/sections/TestimonialsFAQ'
import { BookingSection } from './components/sections/BookingSection'
import { Footer } from './components/layout/Footer'
import { AIChatbot } from './components/ui/AIChatbot'
import { Toast } from './components/ui/Toast'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [chatOpen, setChatOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [bookingContext, setBookingContext] = useState(null)

  const [builderState, setBuilderState] = useState({
    baseTypeId: 'business-system',
    selectedFeatureIds: ['ai-chatbot', 'booking-engine'],
    uniqueFeatures: [],
    urgencyId: 'standard',
    notes: '',
  })

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type })
    window.clearTimeout(window.__nizamtechToastTimer)
    window.__nizamtechToastTimer = window.setTimeout(() => setToast(null), 4200)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleBookProduct = (product) => {
    setBookingContext({
      title: product.name,
      estimatedTotal: product.price,
      timeline: product.delivery,
      summary: `Interested in ${product.name} (${product.delivery}).\nKey goals: ${product.tagline}\nPlease share a tailored demo and next steps.`,
    })
    notify(`Selected "${product.name}" — complete your booking below!`)
    scrollTo('booking')
  }

  const handleCustomizeProduct = (product) => {
    const mapCategory = {
      systems: 'business-system',
      websites: 'website',
      software: 'custom-software',
      ai: 'ai-solution',
    }
    setBuilderState((prev) => ({
      ...prev,
      baseTypeId: mapCategory[product.category] || 'business-system',
      selectedFeatureIds:
        product.category === 'ai'
          ? [...new Set([...prev.selectedFeatureIds, 'ai-chatbot', 'ai-voice'])]
          : prev.selectedFeatureIds,
    }))
    notify(`Loaded "${product.name}" into the Custom Feature Builder!`, 'info')
    scrollTo('custom-builder')
  }

  const handleApplyScenario = (scenario) => {
    setBuilderState((prev) => ({
      ...prev,
      uniqueFeatures: [
        ...new Set([...prev.uniqueFeatures, ...scenario.extracted]),
      ],
    }))
    notify(`Added ${scenario.extracted.length} AI-extracted requirements to your builder!`)
    scrollTo('custom-builder')
  }

  const handleSendBuilderToBooking = (summaryObj) => {
    const lines = [
      `Base solution: ${summaryObj.baseType}`,
      `Delivery pace: ${summaryObj.urgency} (${summaryObj.timeline})`,
    ]
    if (summaryObj.selectedFeatures.length) {
      lines.push(`Selected modules: ${summaryObj.selectedFeatures.join(', ')}`)
    }
    if (summaryObj.uniqueFeatures.length) {
      lines.push(`Custom unique requirements:\n- ${summaryObj.uniqueFeatures.join('\n- ')}`)
    }

    setBookingContext({
      title: `Custom Build: ${summaryObj.baseType}`,
      estimatedTotal: summaryObj.estimatedTotal,
      timeline: summaryObj.timeline,
      summary: lines.join('\n'),
    })
    notify('Custom estimate attached to your booking request!')
    scrollTo('booking')
  }

  const handleRequestSimilar = (project) => {
    setBookingContext({
      title: `Custom Build Inspired by ${project.name}`,
      summary: `I saw your real GitHub project "${project.name}" (${project.url}).\nTech stack: ${project.stack.join(', ')}.\nPlease build a customized version for my business with my own branding and unique features.`,
    })
    notify(`Loaded "${project.name}" into your booking request!`)
    scrollTo('booking')
  }

  const handleSelectPlan = (plan, billing) => {
    const amount = billing === 'oneTime' ? plan.oneTime : plan.monthly
    const label = billing === 'oneTime' ? 'One-Time Project' : 'Managed Monthly'
    setBookingContext({
      title: `${plan.name} (${label})`,
      estimatedTotal: amount,
      timeline: plan.delivery,
      summary: `Interested in the ${plan.name} — ${label} (PKR ${amount.toLocaleString()}${
        billing === 'monthly' ? '/mo' : ''
      }).\nDelivery: ${plan.delivery}.\nPlease reach out to confirm scope & kick off.`,
    })
    notify(`Selected "${plan.name}" plan — finish booking below!`)
    scrollTo('booking')
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-surface-950 dark:text-slate-100">
        <AmbientBackground />

        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenChat={() => setChatOpen(true)}
        />

        <main>
          <Hero onOpenChat={() => setChatOpen(true)} />
          <ProductCatalog
            onBookProduct={handleBookProduct}
            onCustomizeProduct={handleCustomizeProduct}
          />
          <GitHubShowcase onRequestSimilar={handleRequestSimilar} />
          <FeatureTabs />
          <AIShowcase
            onOpenChat={() => setChatOpen(true)}
            onApplyScenario={handleApplyScenario}
          />
          <CustomBuilder
            builderState={builderState}
            setBuilderState={setBuilderState}
            onSendToBooking={handleSendBuilderToBooking}
          />
          <PricingSection onSelectPlan={handleSelectPlan} />
          <ProcessSection />
          <TestimonialsFAQ />
          <BookingSection
            bookingContext={bookingContext}
            onClearContext={() => setBookingContext(null)}
            onNotify={notify}
          />
        </main>

        <Footer onNotify={notify} />

        <AIChatbot isOpen={chatOpen} setIsOpen={setChatOpen} />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    </MotionConfig>
  )
}
