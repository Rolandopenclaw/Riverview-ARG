# Riverview Assets Recovery Website

Professional surplus funds recovery services. This website helps former property owners recover surplus funds from tax deed sales and foreclosures.

## 📚 Documentation

| Document | Description |
|----------|-------------|
| **[SETUP.md](./SETUP.md)** | Getting started guide - installation, environment setup, database configuration |
| **[DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md)** | Complete database schema documentation with tables, indexes, and migrations |
| **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** | API endpoint documentation with request/response examples |
| **[COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md)** | Component customization guide for colors, branding, and forms |
| **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** | Common issues and solutions for debugging |
| **[DEPLOYMENT.md](./DEPLOYMENT.md)** | Production deployment guide for Vercel and manual hosting |
| **[BROWSER_SUPPORT.md](./BROWSER_SUPPORT.md)** | Browser compatibility and testing guidelines |

## 🚀 Features

- **AI-Powered Chat Widget** - N8N Chat CDN integration (direct browser-to-N8N connection)
- **Multi-State Routing** - Automatic geolocation-based redirects
- **Contact Forms** - Employer and individual form submission
- **Eligibility Checker** - Multi-step wizard for surplus funds
- **County Pages** - 131 county pages across 12 states with dynamic content
- **PostgreSQL Database** - Vercel Postgres integration for contact submissions
- **Analytics Ready** - Google Analytics 4, Microsoft Clarity
- **Error Tracking** - Sentry integration
- **SEO-Optimized** - Built with Next.js 14 for maximum search visibility
- **Mobile-First Design** - Responsive across all devices
- **Accessibility** - WCAG AA compliant

## 📋 Services

- Tax Deed Surplus Recovery
- Foreclosure Surplus Recovery
- Overage Funds Recovery
- Multi-state coverage (Florida, Texas, Georgia, etc.)

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 3.4
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod validation
- **Animations**: Framer Motion

### Backend
- **Runtime**: Node.js 18+
- **API Routes**: Next.js API routes
- **Database**: PostgreSQL (Vercel Postgres / Neon)
- **ORM**: Raw SQL with `@vercel/postgres`

### Integration
- **Chat/AI**: N8N Chat CDN (direct browser-to-N8N connection, no database storage)
- **Analytics**: Google Analytics 4, Microsoft Clarity
- **Error Tracking**: Sentry
- **Deployment**: Vercel

## 🏗️ Development

### Prerequisites

- Node.js 18+
- npm or pnpm
- PostgreSQL database (Neon or Vercel Postgres)

### Installation

```bash
git clone <repository-url>
cd riverview-assets-recovery
npm install
```

### Environment Setup

```bash
cp .env.example .env.local
```

Configure your environment variables (see [SETUP.md](./SETUP.md)):

```bash
# Database (Required)
DATABASE_URL="postgresql://user:pass@host-pooler.region.aws.neon.tech/db?sslmode=require"

# N8N Chat Widget
NEXT_PUBLIC_N8N_WEBHOOK_URL="https://n8n.example.com/webhook/xxx/chat"
NEXT_PUBLIC_ENABLE_N8N_CHAT=true

# Analytics (Optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_CLARITY_PROJECT_ID=your-clarity-id

# Error Tracking (Optional)
NEXT_PUBLIC_SENTRY_DSN=https://xxx@sentry.io/xxx
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
npm start
```

## 📂 Project Structure

```
riverview-assets-recovery/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── api/               # API routes
│   │   │   ├── contact/       # Contact form endpoint
│   │   │   └── geolocation/   # IP geolocation
│   │   ├── (pages)/           # Main pages
│   │   ├── layout.tsx         # Root layout
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── chat/              # Chat widget (N8N CDN integration)
│   │   ├── forms/             # Form components
│   │   └── ui/                # UI components (Radix UI)
│   ├── lib/                   # Utility functions
│   │   └── db.ts              # Database utilities
│   └── styles/                # Additional styles
├── migrations/                # Database migrations
├── public/                    # Static assets
├── docs/                      # Additional documentation
└── *.md                       # Documentation files
```

## 🗄️ Database

The application uses PostgreSQL with the following main tables:

1. **contact_submissions** - Stores employer and individual contact form submissions
2. **historical_recoveries** - Historical surplus funds recovery data by county

See [DATABASE_SCHEMA.md](./DATABASE_SCHEMA.md) for complete schema documentation.

### Running Migrations

```bash
# Using psql
psql $DATABASE_URL -f migrations/001_create_tables.sql
psql $DATABASE_URL -f migrations/004_create_historical_recoveries.sql
psql $DATABASE_URL -f migrations/004_seed_historical_recoveries_simple.sql
```

## 🔌 API Endpoints

### Contact Form

```
POST /api/contact
```

Submit employer or individual contact forms.

### Geolocation

```
GET /api/geolocation
```

Get user's location based on IP address for state routing.

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API documentation.

## 🎨 Customization

### Brand Colors

The application uses a two-color palette:

```css
/* Navy - Primary */
#001A33

/* Electric Yellow - Accent */
#F8FF00
```

To customize, see [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md).

### Component Customization

The chat widget is implemented via N8N Chat CDN and can be customized via environment variables:

```bash
NEXT_PUBLIC_N8N_WEBHOOK_URL=your-webhook-url
NEXT_PUBLIC_ENABLE_N8N_CHAT=true
```

See [COMPONENT_GUIDE.md](./COMPONENT_GUIDE.md) for detailed customization options.

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel --prod
```

See [DEPLOYMENT.md](./DEPLOYMENT.md) for complete deployment guide.

### Manual Deployment

```bash
npm run build
# Upload .next/ and public/ to your hosting provider
```

## 🔧 Troubleshooting

### Common Issues

**Database connection fails:**
- Verify `DATABASE_URL` is correct
- Check SSL mode: `?sslmode=require`
- Ensure database allows connections from your IP

**Chat widget not loading:**
- Check `NEXT_PUBLIC_N8N_WEBHOOK_URL` is set correctly
- Verify `NEXT_PUBLIC_ENABLE_N8N_CHAT=true`
- Check browser console for CDN loading errors
- Ensure N8N webhook URL is accessible from browser

**Form submission fails:**
- Validate all required fields
- Check API endpoint is correct
- Verify database connection

See [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) for detailed troubleshooting guide.

## 📊 Performance

- **Lighthouse Score**: 90+ (All categories)
- **Core Web Vitals**: Compliant
- **Image Optimization**: WebP/AVIF with lazy loading
- **Code Splitting**: Automatic with Next.js

## 🔐 Security

- **SSL Required**: All database connections use SSL
- **Input Validation**: All inputs validated before processing
- **SQL Injection Prevention**: Parameterized queries
- **CORS**: Configured for production
- **Security Headers**: X-Frame-Options, CSP, etc.

## 📄 License

Private - Riverview Assets Recovery

## 👨‍💼 About

Founded by Chris Njonjo, Riverview Assets Recovery specializes in helping property owners recover surplus funds from tax deed sales and foreclosures. We provide transparent, professional service with no upfront fees.

---

**Last Updated**: February 10, 2026
**Version**: 1.0.0
