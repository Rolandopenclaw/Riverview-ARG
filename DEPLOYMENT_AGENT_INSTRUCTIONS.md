# Deployment Agent Instructions - Riverview Assets Recovery

This document provides specialized instructions for deploying the project to **Vercel** with a **Neon PostgreSQL** database.

## 1. Database Setup (Neon)

1.  **Create a Neon Project:** Sign up at [console.neon.tech](https://console.neon.tech) and create a new project.
2.  **Get Connection Strings:**
    *   **Pooled (Standard):** Copy the connection string with pooling enabled (usually has `-pooler` in the host).
    *   **Unpooled (Admin):** Copy the connection string without pooling for running migrations.
3.  **Run Migrations:**
    *   Use the `DATABASE_URL_UNPOOLED` to execute the SQL migrations located in the `/migrations` folder in order:
        1. `001_create_tables.sql`
        2. `002_create_chat_tables.sql`
        3. `003_enhance_chat_tables.sql`
        4. `004_create_historical_recoveries.sql`
        5. `004_seed_historical_recoveries_simple.sql`

## 2. Vercel Deployment

1.  **Link Project:** Run `vercel link` in the root directory.
2.  **Configure Environment Variables:** Add the following variables in the Vercel Dashboard (Project Settings -> Environment Variables):

### Required Variables
| Name | Description | Example |
| :--- | :--- | :--- |
| `DATABASE_URL` | Neon Pooled Connection String | `postgresql://user:pass@host-pooler.region.neon.tech/neondb?sslmode=require` |
| `DATABASE_URL_UNPOOLED` | Neon Unpooled Connection String | `postgresql://user:pass@host.region.neon.tech/neondb?sslmode=require` |
| `NEXT_PUBLIC_MAIN_DOMAIN` | The main production domain | `riverviewassetsrecoverygroup.com` |
| `NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING` | Set to `true` for state subdomains | `true` |
| `NEXT_PUBLIC_SUPPORTED_STATES` | Comma-separated state codes | `fl:florida,tx:texas,ga:georgia...` |

### Optional Variables
| Name | Description | Example |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 ID | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Microsoft Clarity ID | `your-clarity-id` |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN for error tracking | `https://xxx@sentry.io/xxx` |
| `SENTRY_AUTH_TOKEN` | Sentry auth token | `your-auth-token` |
| `GOOGLE_SITE_VERIFICATION` | Google search console code | `verification-code` |

3.  **Deploy:** Run `vercel --prod` to build and deploy to production.

## 3. Post-Deployment Verification

1.  **Check Homepage:** Ensure the main site loads correctly.
2.  **Test Forms:** Submit a test message through the contact form.
3.  **Check Subdomains:** Verify that state-specific pages (e.g., `florida.riverviewassetsrecoverygroup.com`) are accessible.
4.  **Database Check:** Verify that contact submissions are correctly stored in the `contact_submissions` table.
