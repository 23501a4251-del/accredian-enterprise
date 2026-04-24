# Accredian Enterprise — Next.js Clone

A production-grade clone of [enterprise.accredian.com](https://enterprise.accredian.com) built with Next 14 (App Router), Tailwind CSS, and TypeScript.

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📦 Tech Stack

| Tech | Purpose |
|------|---------|
| **Next.js 14** | App Router, SSR, API Routes |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Utility-first styling |
| **Lucide React** | Icons |

## 🗂️ Project Structure

```
accredian-enterprise/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts      # Mock contact API
│   ├── layout.tsx             # Root layout + SEO
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles + animations
├── components/
│   ├── Navbar.tsx             # Sticky nav + mobile menu
│   ├── Hero.tsx               # Hero + dashboard mockup
│   ├── StatsSection.tsx       # Animated count-up stats
│   ├── FeaturesSection.tsx    # 8 platform capabilities
│   ├── HowItWorks.tsx         # 4-step interactive process
│   ├── Testimonials.tsx       # Testimonial cards + carousel
│   ├── PartnersSection.tsx    # Infinite marquee logos
│   ├── ContactSection.tsx     # Lead form with validation
│   └── Footer.tsx             # 4-column footer
├── tailwind.config.ts
├── next.config.mjs
└── vercel.json
```

## ✅ Features Implemented

- **Fully responsive** — mobile-first, tested at 375px → 1440px
- **Sticky navbar** with scroll state, dropdown menus, and hamburger mobile menu
- **Animated hero** with floating dashboard card mockup, trust badges, and CTAs
- **Count-up stats** using IntersectionObserver — only trigger when in view
- **Feature grid** with 8 platform capabilities, hover effects
- **Interactive how-it-works** — auto-cycling steps with progress bar + click navigation
- **Testimonial carousel** on mobile, 3-col grid on desktop
- **Infinite partner marquee** — dual rows (academic + industry) scrolling at different speeds
- **Contact form** with client-side validation, loading state, and success state
- **Mock API** at `/api/contact` — ready to wire to real CRM/email
- **Footer** with social links, navigation columns, legal links

## 🤖 AI Collaboration & Manual Improvements

### Where AI Helped
- **Boilerplate & Scaffolding**: Claude assisted in setting up the Next.js 14 App Router structure and initial Tailwind configuration.
- **Component Architecture**: Generated the core logic for the Infinite Marquee and the IntersectionObserver used in the StatsSection.
- **Logic Generation**: Drafted the initial Zod schema for form validation and the mock API response handling in app/api/contact/route.ts.

### What I Modified/Improved Manually
- **Responsive Fine-tuning**: Manually adjusted the Tailwind breakpoints (sm, md, lg) in the Navbar and Hero sections to ensure zero layout shift on mobile devices.
- **Brand Alignment**: Extracted exact hex codes and font-weight values from the original enterprise.accredian.com source to ensure the universal blue and typography matched the official branding.
- **Asset Optimization**: Replaced generic placeholder paths with optimized next/image configurations, ensuring correct aspect ratios and preventing CLS (Cumulative Layout Shift).
- **Navigation Logic**: Debugged and refined the smooth-scroll anchor links in the Navbar to account for the fixed header height.
- **Form UX**: Enhanced the ContactSection by adding custom success/error feedback loops that weren't present in the initial AI draft. 



## 🔌 API Integration

The contact form at `/api/contact` accepts POST requests:

```json
{
  "name": "Priya Sharma",
  "email": "priya@razorpay.com",
  "company": "Razorpay",
  "teamSize": "201 – 500 employees",
  "message": "Looking to upskill our data team"
}
```

To integrate with a real CRM, update `app/api/contact/route.ts` to call SendGrid, HubSpot, Salesforce, etc.

## 📄 License

MIT
