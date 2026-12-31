# NizamTech Systems — Official Business Website & AI Solution Showcase

Official React frontend for **NizamTech Systems** by **Muhammad Qasim Nizam** ([github.com/qasimnizam9-oss](https://github.com/qasimnizam9-oss)), featuring a bespoke hexagonal **N** SVG logo, verified GitHub portfolio integration, affordable PKR pricing, interactive feature tabs, AI chatbot concierge, and a custom requirements quote builder.

## Key Features
- **Bespoke Brand Identity**: Custom hexagonal SVG monogram logo (`BrandLogo.jsx`) + matching favicon.
- **Verified GitHub Portfolio**: Showcases real public projects from [`@qasimnizam9-oss`](https://github.com/qasimnizam9-oss) including *SmartTruck AI*, *SaaS BI Enterprise Dashboard*, *Face Recognition Attendance System*, *React E-Commerce Storefront*, *Brew & Bite Café*, *HiveSpace Cohort Retention*, *Online Voting System*, *Travel Sphere*, and *EditingMonkey*.
- **Affordable PKR Pricing**: One-time and managed monthly tiers plus live PKR quote estimation.
- **Solutions Catalog & Module Preview Modal**: Filterable categories (`Business Systems`, `Websites & Stores`, `Custom Software`, `AI & Chatbots`) with interactive module tabs.
- **Interactive Feature Tabs**: `Core Platform`, `AI & Automation`, `Live Analytics`, `Security & Scale`, and `Integrations`.
- **AI Studio Playground & Floating AI Sales Chatbot**: Quick prompts, simulated intent routing, and direct links to the Custom Builder and Booking form.
- **Custom Unique Features Builder**: Choose a base system, toggle smart modules & AI integrations, add custom unique feature ideas, select delivery pace, and send the complete estimate straight to booking.
- **Dark & Light Theme**: Smooth glassmorphic theme toggle persisted in `localStorage`.
- **GitHub Pages Ready**: Includes `.github/workflows/deploy.yml` for automatic deployment on push to `main`.

## Tech Stack
- **React 18** + **Vite 6**
- **Tailwind CSS 3**
- **Framer Motion 11**
- **Lucide React**

## Project Structure
```text
.github/
  workflows/deploy.yml  # Automatic GitHub Pages CI/CD
src/
  data/                 # Centralized brand, products, GitHub repos, pricing & FAQs
    siteConfig.js       # Easy 1-file config (name, email, phone, WhatsApp, GitHub)
    githubProjects.js   # Real public repos from github.com/qasimnizam9-oss
    products.js
    features.js
    pricing.js
    testimonials.js
  components/
    layout/             # Navbar, Footer
    sections/           # Hero, ProductCatalog, GitHubShowcase, FeatureTabs,
                        # AIShowcase, CustomBuilder, PricingSection,
                        # ProcessSection, TestimonialsFAQ, BookingSection
    ui/                 # BrandLogo, AIChatbot, ProductModal, MotionPrimitives,
                        # IconMap, Toast
  hooks/
    useTheme.js
  App.jsx
  main.jsx
  index.css
```

## Quick Start
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages
1. Push this repository to GitHub (e.g. `https://github.com/qasimnizam9-oss/nizamtech-systems`).
2. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. Every push to `main` automatically builds and deploys `dist/` using `.github/workflows/deploy.yml`.

## Customization
Open `src/data/siteConfig.js` to update your phone number, WhatsApp link, email, or brand text in one place.

> Note: The Booking form, Newsletter signup, and AI Chatbot currently run in interactive **frontend demo mode**, ready to connect to your backend API, email provider, CRM webhook, or live LLM endpoint.

## License
MIT © 2027 Muhammad Qasim Nizam
