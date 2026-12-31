export const featureTabs = [
  {
    id: 'core',
    label: 'Core Platform',
    icon: 'Cpu',
    headline: 'Engineered for speed, clarity, and daily reliability.',
    summary:
      'Every website, system, and software product we deliver shares a rock-solid foundation so your team can move faster from day one.',
    bullets: [
      'Modular React architecture built for effortless future expansion',
      'Mobile, tablet, and desktop responsive interfaces out of the box',
      'Instant search, keyboard shortcuts, and smart role permissions',
      'Clean dark & light UI themes tailored to your brand identity',
    ],
    metrics: [
      { label: 'Page Speed', value: '98 / 100' },
      { label: 'API Latency', value: '< 85 ms' },
      { label: 'Code Ownership', value: '100%' },
    ],
    previewType: 'dashboard',
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: 'Bot',
    headline: 'Turn passive traffic into booked revenue with built-in AI.',
    summary:
      'Give every customer an instant, intelligent concierge that understands your products, captures requirements, and automates repetitive back-office tasks.',
    bullets: [
      '24/7 AI sales & support chatbot trained on your real business data',
      'Smart requirement extraction & automated instant price estimates',
      'AI-generated daily executive summaries, alerts & anomaly flags',
      'Zero-code workflow triggers to Email, WhatsApp, Slack, and CRM',
    ],
    metrics: [
      { label: 'Auto-Resolved', value: '78%' },
      { label: 'Lead Reply Time', value: '1.2 sec' },
      { label: 'Manual Work Saved', value: '22 hrs/wk' },
    ],
    previewType: 'ai',
  },
  {
    id: 'analytics',
    label: 'Live Analytics',
    icon: 'BarChart3',
    headline: 'Make confident decisions backed by real-time telemetry.',
    summary:
      'Track revenue, inventory velocity, funnel conversions, and customer satisfaction in unified executive dashboards—no spreadsheet wrangling required.',
    bullets: [
      'Live KPI cards with cohort, channel, and branch breakdowns',
      'Automated weekly PDF & email digests for stakeholders',
      'Revenue forecasting powered by historical sales trends',
      'One-click CSV/Excel exports with accounting-ready formatting',
    ],
    metrics: [
      { label: 'Data Refresh', value: 'Real-time' },
      { label: 'Custom Reports', value: 'Unlimited' },
      { label: 'Forecast Accuracy', value: '94%' },
    ],
    previewType: 'analytics',
  },
  {
    id: 'security',
    label: 'Security & Scale',
    icon: 'ShieldCheck',
    headline: 'Enterprise-grade protection built in from line one.',
    summary:
      'Protect your business data and customer trust with hardened authentication, encrypted storage, automated backups, and scalable cloud infrastructure.',
    bullets: [
      'JWT / OAuth2 auth, 2FA, and granular role-based permissions',
      'End-to-end TLS encryption and secure secret management',
      'Automated daily cloud backups with instant point-in-time restore',
      'Complete audit trail of every sensitive action and edit',
    ],
    metrics: [
      { label: 'Uptime SLA', value: '99.9%' },
      { label: 'Encryption', value: 'AES-256' },
      { label: 'Backup Cycle', value: 'Daily' },
    ],
    previewType: 'security',
  },
  {
    id: 'integrations',
    label: 'Integrations',
    icon: 'PlugZap',
    headline: 'Connect seamlessly to the tools your team already loves.',
    summary:
      'Whether you need payment gateways, WhatsApp messaging, accounting sync, or custom hardware APIs, we bridge your entire ecosystem.',
    bullets: [
      'Stripe, PayPal, Razorpay, bank APIs & multi-currency checkout',
      'WhatsApp Business API, Twilio SMS, SendGrid & Google Calendar',
      'QuickBooks, Xero, HubSpot, Salesforce & Shopify connectors',
      'Custom REST & Webhook APIs for ERPs, scanners, and printers',
    ],
    metrics: [
      { label: 'Pre-Built Hooks', value: '45+' },
      { label: 'Webhook Reliability', value: '99.95%' },
      { label: 'Custom APIs', value: 'Included' },
    ],
    previewType: 'integrations',
  },
]

// Data for the Interactive Custom Unique Features & Requirement Builder
export const baseProjectTypes = [
  {
    id: 'business-system',
    name: 'Business System (ERP / POS / CRM)',
    basePrice: 45000,
    baseWeeks: 3,
    desc: 'Operations dashboard, staff roles, billing & reports.',
  },
  {
    id: 'website',
    name: 'Professional Website / Store',
    basePrice: 25000,
    baseWeeks: 2,
    desc: 'Animated React frontend, SEO, booking & lead funnels.',
  },
  {
    id: 'custom-software',
    name: 'Custom Software / SaaS App',
    basePrice: 80000,
    baseWeeks: 5,
    desc: 'Tailored full-stack platform with custom workflows & APIs.',
  },
  {
    id: 'ai-solution',
    name: 'AI Chatbot & Automation Suite',
    basePrice: 18000,
    baseWeeks: 1.5,
    desc: 'Custom-trained AI agent embedded in web & messaging.',
  },
]

export const customFeatureOptions = [
  {
    id: 'ai-chatbot',
    category: 'AI & Smart Automation',
    name: '24/7 AI Sales & Support Chatbot',
    price: 12000,
    weeks: 0.7,
    tag: 'Unique',
    desc: 'Trained on your docs, recommends packages & books calls.',
  },
  {
    id: 'ai-voice',
    category: 'AI & Smart Automation',
    name: 'AI Voice / WhatsApp Auto-Responder',
    price: 15000,
    weeks: 1,
    tag: 'Unique',
    desc: 'Handles customer inquiries and order status over WhatsApp.',
  },
  {
    id: 'ai-analytics',
    category: 'AI & Smart Automation',
    name: 'AI Insights & Demand Forecasting',
    price: 16000,
    weeks: 1,
    tag: 'Smart',
    desc: 'Predicts sales trends, churn risks, and restock needs.',
  },
  {
    id: 'payments',
    category: 'Commerce & Booking',
    name: 'Online Payments & Subscriptions',
    price: 10000,
    weeks: 0.5,
    tag: 'Popular',
    desc: 'Stripe/PayPal checkout, recurring plans & auto invoices.',
  },
  {
    id: 'booking-engine',
    category: 'Commerce & Booking',
    name: 'Live Calendar Booking & Reminders',
    price: 9000,
    weeks: 0.5,
    tag: 'Popular',
    desc: 'Slot scheduling, deposits, SMS/email reminders.',
  },
  {
    id: 'multi-branch',
    category: 'Operations & Scale',
    name: 'Multi-Branch / Multi-Tenant Support',
    price: 18000,
    weeks: 1.2,
    tag: 'Scale',
    desc: 'Separate workspaces, permissions & consolidated reporting.',
  },
  {
    id: 'mobile-pwa',
    category: 'Operations & Scale',
    name: 'Installable Mobile App (PWA)',
    price: 12000,
    weeks: 0.8,
    tag: 'Mobile',
    desc: 'App-like mobile experience with push notifications & offline mode.',
  },
  {
    id: 'custom-api',
    category: 'Operations & Scale',
    name: 'Third-Party API & Legacy Sync',
    price: 14000,
    weeks: 0.9,
    tag: 'Integration',
    desc: 'Two-way sync with existing CRM, ERP, accounting, or hardware.',
  },
  {
    id: 'multilingual',
    category: 'Experience & Design',
    name: 'Multi-Language & RTL Support',
    price: 8000,
    weeks: 0.5,
    tag: 'Global',
    desc: 'Reach global markets with instant locale switching.',
  },
]

export const urgencyTiers = [
  { id: 'standard', label: 'Standard', multiplier: 1, note: 'Balanced pace & QA' },
  { id: 'accelerated', label: 'Fast-Track', multiplier: 1.2, note: 'Priority sprint (-30% time)' },
  { id: 'enterprise', label: 'Dedicated Squad', multiplier: 1.35, note: 'Full-time engineers + SLA' },
]

export const aiPlaygroundScenarios = [
  {
    id: 'sales',
    label: 'Sales Concierge',
    prompt: 'I run a 3-branch retail store and need POS + online store + WhatsApp updates.',
    response:
      'Great fit! I recommend our **Smart ERP & POS Suite** paired with the **E-Commerce Storefront** and **AI WhatsApp Auto-Responder**. That gives you unified stock across all 3 branches, live online orders, and automated customer receipts.\n\nEstimated build: **PKR 75,000 · 4–6 weeks** including team training.',
    extracted: ['Multi-branch POS', 'E-Commerce Sync', 'WhatsApp AI Alerts', 'Unified Inventory'],
  },
  {
    id: 'booking',
    label: 'Clinic Booking Bot',
    prompt: 'Can a patient book a dental checkup, ask pricing, and reschedule automatically?',
    response:
      'Yes! Your custom **AI Booking Assistant** handles FAQs from your clinic fee sheet, checks live doctor availability, collects optional deposits, and lets patients reschedule via a verified link—reducing front-desk calls by up to **70%**.',
    extracted: ['Live Calendar Sync', 'Fee Sheet RAG', 'Deposit Checkout', 'Auto Reschedule'],
  },
  {
    id: 'custom',
    label: 'Custom Spec Parser',
    prompt: 'We need a B2B dealer portal with tiered pricing, PDF quotes, and approval workflows.',
    response:
      'Blueprint generated! I structured a **Bespoke Custom Software** build with dealer auth tiers, dynamic price books, 1-click branded PDF quote generation, and multi-level manager approval logs.\n\nClick "Build This Quote" to send these modules straight to our estimator.',
    extracted: ['Tiered B2B Auth', 'Dynamic Price Books', 'PDF Quote Engine', 'Approval Workflow'],
  },
]
