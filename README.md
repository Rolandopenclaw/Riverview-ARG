# Riverview Assets Recovery Website

Professional surplus funds recovery services in Florida. This website helps former property owners recover surplus funds from tax deed sales and foreclosures across all 67 Florida counties.

## 🚀 Features

- **SEO-Optimized** - Built with Next.js 14 for maximum search visibility
- **Mobile-First Design** - Responsive across all devices
- **GoHighLevel Integration** - Seamless lead capture and automation
- **Schema Markup** - Rich snippets and structured data
- **Performance Optimized** - Core Web Vitals compliant
- **Accessibility** - WCAG AA compliant

## 📋 Services

- Tax Deed Surplus Recovery
- Foreclosure Surplus Recovery
- Overage Funds Recovery
- County-Specific Assistance (All 67 FL Counties)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form + Zod validation
- **Deployment**: Netlify (Static Export)
- **CRM**: GoHighLevel integration

## 🏗️ Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
git clone <repository-url>
cd riverview-assets-recovery
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

Generates static files in the `out/` directory for Netlify deployment.

## 📊 SEO Strategy

- **Primary Keywords**: surplus funds recovery, florida surplus funds, tax deed surplus
- **Local SEO**: Individual pages for 22 Florida counties
- **Content Strategy**: Educational-first approach with process transparency
- **Schema Markup**: Organization, Service, FAQ, and HowTo schemas

## 🎯 GoHighLevel Integration

Forms are configured to integrate with GoHighLevel for:
- Lead capture and automation
- TCPA compliant consent tracking
- Multi-step eligibility checker
- Follow-up automation

## 📂 Project Structure

```
/app
  /(pages) - Main website pages
  /counties - County-specific landing pages (prepared for multi-state subdomain strategy)
  /api - GoHighLevel integration endpoints
/components - Reusable UI components
/lib - Utilities, validations, and SEO helpers
/research - Competitor and keyword analysis
```

## 🚀 Deployment

This project is configured for Netlify deployment:

1. Connect repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `out`
4. Configure environment variables

## 📈 Performance

- **Lighthouse Score**: 90+ (All categories)
- **Core Web Vitals**: Compliant
- **Image Optimization**: WebP/AVIF with lazy loading
- **Critical CSS**: Inlined for faster rendering

## 🔧 Environment Variables

```bash
NEXT_PUBLIC_SITE_URL=https://florida.riverviewassetsrecoverygroup.com
NEXT_PUBLIC_GHL_WEBHOOK_URL=your-ghl-webhook-url
GOOGLE_SITE_VERIFICATION=your-google-verification-code
```

## 📄 License

Private - Riverview Assets Recovery

## 👨‍💼 About

Founded by Chris Njonjo, Riverview Assets Recovery specializes in helping Florida property owners recover surplus funds from tax deed sales and foreclosures. We provide transparent, professional service with no upfront fees.
