# Deployment Guide

This guide covers deploying the Riverview Assets Recovery application to production.

## Table of Contents

1. [Pre-Deployment Checklist](#pre-deployment-checklist)
2. [Vercel Deployment (Recommended)](#vercel-deployment-recommended)
3. [Manual Deployment](#manual-deployment)
4. [Environment Variables](#environment-variables)
5. [Database Setup](#database-setup)
6. [Post-Deployment Tasks](#post-deployment-tasks)
7. [Monitoring & Maintenance](#monitoring--maintenance)

---

## Pre-Deployment Checklist

Before deploying to production, ensure:

- [ ] All environment variables are configured
- [ ] Database is set up and migrations are run
- [ ] N8N webhook is configured and tested
- [ ] Analytics tools are set up (Google Analytics, Clarity)
- [ ] Error tracking is configured (Sentry)
- [ ] DNS is configured (if using custom domain)
- [ ] SSL certificate is valid (auto-provided by Vercel)
- [ ] Build succeeds locally: `npm run build`
- [ ] All features are tested: forms, chat, pages
- [ ] Console has zero errors
- [ ] Responsive design tested on mobile

---

## Vercel Deployment (Recommended)

Vercel is the recommended hosting platform for Next.js applications.

### Step 1: Prepare for Deployment

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/your-repo.git
   git push -u origin main
   ```

2. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

### Step 2: Deploy to Vercel

1. **Login to Vercel:**
   ```bash
   vercel login
   ```

2. **Link your project:**
   ```bash
   vercel link
   ```

3. **Set environment variables:**
   ```bash
   # Via CLI
   vercel env add DATABASE_URL
   vercel env add NEXT_PUBLIC_N8N_WEBHOOK_URL

   # Or via Vercel Dashboard:
   # Project Settings → Environment Variables
   ```

4. **Deploy to production:**
   ```bash
   vercel --prod
   ```

### Step 3: Configure Vercel Postgres

1. **Create database:**
   ```bash
   vercel postgres create
   ```

2. **Run migrations:**
   ```bash
   vercel postgres psql < migrations/001_create_tables.sql
   vercel postgres psql < migrations/004_create_historical_recoveries.sql
   vercel postgres psql < migrations/004_seed_historical_recoveries_simple.sql
   ```

3. **Connection details are auto-configured:**
   - `POSTGRES_URL` is automatically set
   - `POSTGRES_PRISMA_URL` is automatically set
   - No manual configuration needed

### Step 4: Configure Custom Domain (Optional)

1. **Go to Vercel Dashboard:**
   - Project → Settings → Domains

2. **Add your domain:**
   ```
   riverviewassetsrecovery.com
   ```

3. **Configure DNS:**
   - Add A record: `76.76.21.21` (Vercel's IPv4)
   - Add AAAA record (optional for IPv6)

4. **Wait for DNS propagation:**
   - Usually takes 5-30 minutes
   - Vercel will auto-provision SSL certificate

### Step 5: Automatic Deployments

Vercel automatically deploys when you push to Git:

```bash
git add .
git commit -m "Update feature"
git push origin main

# Vercel will auto-deploy
```

---

## Manual Deployment

If not using Vercel, you can deploy manually.

### Step 1: Build the Application

```bash
npm run build
```

This creates:
- `.next/` directory (compiled files)
- `public/` directory (static assets)

### Step 2: Choose Hosting Platform

#### Option A: VPS (DigitalOcean, AWS, GCP)

1. **Install Node.js 18+ on server:**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Upload files:**
   ```bash
   rsync -avz ./ user@server:/var/www/riverview-assets-recovery/
   ```

3. **Install dependencies:**
   ```bash
   cd /var/www/riverview-assets-recovery
   npm ci --production
   ```

4. **Set environment variables:**
   ```bash
   # Create .env file
   nano .env

   # Add variables
   DATABASE_URL="postgresql://..."
   NEXT_PUBLIC_N8N_WEBHOOK_URL="https://..."
   ```

5. **Start with PM2:**
   ```bash
   npm install -g pm2
   pm2 start npm --name "riverview" -- start
   pm2 save
   pm2 startup
   ```

#### Option B: Docker Deployment

1. **Create Dockerfile:**
   ```dockerfile
   FROM node:18-alpine AS base

   # Install dependencies
   FROM base AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci

   # Build application
   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build

   # Production image
   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV=production

   COPY --from=builder /app/public ./public
   COPY --from=builder /app/.next/standalone ./
   COPY --from=builder /app/.next/static ./.next/static

   EXPOSE 3000
   CMD ["node", "server.js"]
   ```

2. **Build and run:**
   ```bash
   docker build -t riverview-assets-recovery .
   docker run -p 3000:3000 --env-file .env riverview-assets-recovery
   ```

3. **Use Docker Compose:**
   ```yaml
   version: '3.8'
   services:
     app:
       build: .
       ports:
         - "3000:3000"
       environment:
         - DATABASE_URL=${DATABASE_URL}
       restart: always
   ```

### Step 3: Configure Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name riverviewassetsrecovery.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Step 4: SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d riverviewassetsrecovery.com
```

---

## Environment Variables

### Production Environment Variables

Create `.env.production` or set in hosting dashboard:

```bash
# Database (Required)
DATABASE_URL="postgresql://user:pass@host-pooler.region.aws.neon.tech/db?sslmode=require"
POSTGRES_URL="postgresql://user:pass@host-pooler.region.aws.neon.tech/db?sslmode=require"
POSTGRES_USER="username"
POSTGRES_PASSWORD="password"
POSTGRES_HOST="host-pooler.region.aws.neon.tech"
POSTGRES_DATABASE="database"

# N8N Chat Webhook (Required)
NEXT_PUBLIC_N8N_WEBHOOK_URL="https://n8n.lowcodedesigners.com/webhook/xxx/chat"
NEXT_PUBLIC_ENABLE_N8N_CHAT=true

# Google Analytics (Optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Microsoft Clarity (Optional)
NEXT_PUBLIC_CLARITY_PROJECT_ID=your-clarity-id

# Sentry Error Tracking (Optional)
NEXT_PUBLIC_SENTRY_DSN=https://xxx@sentry.io/xxx
SENTRY_AUTH_TOKEN=your-auth-token

# Multi-State Routing (Optional)
NEXT_PUBLIC_MAIN_DOMAIN=riverviewassetsrecoverygroup.com
NEXT_PUBLIC_ENABLE_SUBDOMAIN_ROUTING=true
NEXT_PUBLIC_SUPPORTED_STATES=fl:florida,tx:texas,ga:georgia

# Google Site Verification (Optional)
GOOGLE_SITE_VERIFICATION=your-verification-code
```

### Securing Environment Variables

1. **Never commit .env files:**
   ```bash
   # Already in .gitignore
   .env.local
   .env.production
   ```

2. **Use different values for dev/prod:**
   - Dev: Use test database
   - Prod: Use production database

3. **Rotate secrets regularly:**
   - Change database passwords quarterly
   - Update webhook URLs if compromised

4. **Use secrets management:**
   - Vercel: Built-in environment variables
   - AWS: AWS Secrets Manager
   - GCP: Secret Manager

---

## Database Setup

### Neon Database (Recommended)

1. **Create Neon account:**
   - Go to [console.neon.tech](https://console.neon.tech)
   - Sign up for free tier

2. **Create database:**
   - Click "Create Project"
   - Choose region closest to your users
   - Copy connection string

3. **Configure pooling:**
   ```bash
   # Production (with pooling)
   DATABASE_URL="postgresql://user:pass@host-pooler.region.aws.neon.tech/db?sslmode=require"

   # Admin/migrations (without pooling)
   DATABASE_URL_UNPOOLED="postgresql://user:pass@host.region.aws.neon.tech/db?sslmode=require"
   ```

4. **Run migrations:**
   ```bash
   psql $DATABASE_URL_UNPOOLED -f migrations/001_create_tables.sql
   psql $DATABASE_URL_UNPOOLED -f migrations/004_create_historical_recoveries.sql
   psql $DATABASE_URL_UNPOOLED -f migrations/004_seed_historical_recoveries_simple.sql
   ```

### Vercel Postgres (Alternative)

1. **Create database:**
   ```bash
   vercel postgres create
   ```

2. **Run migrations:**
   ```bash
   vercel postgres psql < migrations/001_create_tables.sql
   vercel postgres psql < migrations/004_create_historical_recoveries.sql
   vercel postgres psql < migrations/004_seed_historical_recoveries_simple.sql
   ```

3. **Auto-configuration:**
   - Environment variables are set automatically
   - Connection pooling enabled by default

---

## Post-Deployment Tasks

### 1. Verify Deployment

```bash
# Check site is accessible
curl https://your-domain.com

# Check API endpoints
curl -X POST https://your-domain.com/api/employer/contact \
  -H "Content-Type: application/json" \
  -d '{"company_name":"Test","contact_name":"Test","email":"test@example.com","requirements":"Test"}'

# Check chat API
curl -X POST https://your-domain.com/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"test","sessionId":"test"}'
```

### 2. Test All Features

- [ ] Homepage loads
- [ ] Contact form submits successfully
- [ ] Chat widget sends/receives messages
- [ ] All pages are accessible
- [ ] Mobile responsive works
- [ ] No console errors
- [ ] Analytics tracking works

### 3. Configure Analytics

#### Google Analytics 4

1. **Get Measurement ID:**
   - Go to [analytics.google.com](https://analytics.google.com)
   - Create GA4 property
   - Copy Measurement ID (`G-XXXXXXXXXX`)

2. **Add to environment:**
   ```bash
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
   ```

3. **Verify tracking:**
   - Visit your site
   - Go to GA4 → Realtime
   - Should see active users

#### Microsoft Clarity

1. **Get Project ID:**
   - Go to [clarity.microsoft.com](https://clarity.microsoft.com)
   - Create new project
   - Copy Project ID

2. **Add to environment:**
   ```bash
   NEXT_PUBLIC_CLARITY_PROJECT_ID=your-project-id
   ```

### 4. Configure Error Tracking (Sentry)

1. **Create Sentry account:**
   - Go to [sentry.io](https://sentry.io)
   - Create new project (Next.js)

2. **Install Sentry:**
   ```bash
   npm install @sentry/nextjs
   npx @sentry/wizard -i nextjs
   ```

3. **Configure environment variables:**
   ```bash
   NEXT_PUBLIC_SENTRY_DSN=https://xxx@sentry.io/xxx
   SENTRY_AUTH_TOKEN=your-auth-token
   ```

### 5. Set Up Monitoring

#### Uptime Monitoring

Use a service like:
- [UptimeRobot](https://uptimerobot.com) (Free)
- [Pingdom](https://pingdom.com)
- [StatusCake](https://statuscake.com)

Configure to check:
- Homepage every 5 minutes
- API endpoints every 5 minutes
- Alert on downtime via email/Slack

#### Performance Monitoring

- **Google PageSpeed Insights**: [pagespeed.web.dev](https://pagespeed.web.dev)
- **WebPageTest**: [webpagetest.org](https://webpagetest.org)
- **Lighthouse CI**: Automated testing in CI/CD

### 6. Configure Backups

#### Database Backups

Neon automatically backs up, but you can export:

```bash
# Manual backup
pg_dump $DATABASE_URL > backup-$(date +%Y%m%d).sql

# Restore from backup
pssql $DATABASE_URL < backup-20260205.sql
```

#### Automated Backups

Set up cron job on server:

```bash
# Daily backups at 2 AM
0 2 * * * pg_dump $DATABASE_URL > /backups/db-$(date +\%Y\%m\%d).sql
```

---

## Monitoring & Maintenance

### Daily Checks

- [ ] Site is accessible (uptime monitoring)
- [ ] No critical errors in Sentry
- [ ] Database is responsive
- [ ] Chat widget is working
- [ ] Forms are submitting

### Weekly Checks

- [ ] Review analytics data
- [ ] Check for slow queries
- [ ] Review error logs
- [ ] Test all features manually
- [ ] Check database storage usage

### Monthly Maintenance

- [ ] Update dependencies: `npm update`
- [ ] Review and rotate secrets
- [ ] Test backup restoration
- [ ] Review performance metrics
- [ ] Check SSL certificate expiration

### Dependency Updates

```bash
# Check for updates
npm outdated

# Update Next.js and React
npm install next@latest react@latest react-dom@latest

# Update all dependencies
npm update

# Test thoroughly before deploying
npm run build
npm test
```

### Scaling Considerations

When to scale:

- **Database**: > 80% storage or connection limit
- **Server**: > 70% CPU or memory usage
- **Traffic**: > 1000 concurrent users

Scaling options:

1. **Vertical Scaling**: Increase server resources
2. **Horizontal Scaling**: Add more server instances
3. **Database Scaling**: Enable read replicas
4. **CDN**: Use Vercel's edge network

---

## Rollback Procedure

If deployment causes issues:

### Vercel Rollback

1. **Go to Vercel Dashboard:**
   - Deployments → Find last good version
   - Click "Promote to Production"

2. **Or via CLI:**
   ```bash
   vercel rollback
   ```

### Manual Rollback

```bash
# Revert to previous commit
git revert HEAD
git push origin main

# Redeploy
vercel --prod
```

### Database Rollback

```bash
# Restore from backup
psql $DATABASE_URL < backup-20260205.sql

# Or use Neon branching
# Neon Console → Branches → Create from timestamp
```

---

## Security Checklist

### Production Security

- [ ] HTTPS enabled (SSL certificate)
- [ ] Environment variables are set
- [ ] `.env` files in `.gitignore`
- [ ] Database uses SSL connections
- [ ] CORS properly configured
- [ ] Rate limiting enabled (if needed)
- [ ] Error tracking configured
- [ ] Security headers set
- [ ] Dependencies are up to date
- [ ] No secrets in codebase

### Security Headers

Add to `next.config.mjs`:

```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
};
```

---

## Cost Estimation

### Vercel (Hobby Plan - Free)

- ✅ Unlimited deployments
- ✅ Automatic HTTPS
- ✅ Edge network
- ✅ 100GB bandwidth/month

### Neon Database (Free Tier)

- ✅ 0.5GB storage
- ✅ 300 hours of compute/month
- ✅ 3 projects

### N8N (Cloud)

- 💰 Starts at ~$20/month
- Or self-host for free

### Estimated Monthly Cost (Production)

- Vercel Pro: $20/month
- Neon Pro: $19/month
- N8N Cloud: $20/month
- **Total: ~$59/month**

---

## Support Resources

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Neon Docs**: [neon.tech/docs](https://neon.tech/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **N8N Docs**: [docs.n8n.io](https://docs.n8n.io)
