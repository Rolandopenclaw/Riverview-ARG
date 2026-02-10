# Troubleshooting Guide

This guide helps you diagnose and fix common issues with the Riverview Assets Recovery application.

## Table of Contents

1. [Database Issues](#database-issues)
2. [API Issues](#api-issues)
3. [Chat Widget Issues](#chat-widget-issues)
4. [Form Issues](#form-issues)
5. [Build & Deployment Issues](#build--deployment-issues)
6. [Performance Issues](#performance-issues)
7. [Styling Issues](#styling-issues)

---

## Database Issues

### Issue: "Connection refused" or "Password authentication failed"

**Symptoms:**
- Error: `Connection refused at localhost:5432`
- Error: `password authentication failed for user`
- Application won't start or API calls fail

**Solutions:**

1. **Verify DATABASE_URL is correct:**
   ```bash
   echo $DATABASE_URL
   ```

2. **Check SSL mode:**
   ```bash
   # Ensure SSL is enabled
   DATABASE_URL="postgresql://user:pass@host/db?sslmode=require"
   ```

3. **Test connection manually:**
   ```bash
   psql $DATABASE_URL -c "SELECT 1"
   ```

4. **Check Neon/Vercel dashboard:**
   - Ensure database is active (not paused)
   - Verify username/password are correct
   - Check IP allowlist (if configured)

5. **Use pooled connection:**
   ```bash
   # Production (with pooling)
   DATABASE_URL="postgres://user:pass@host-pooler.region.db.neon.tech/db?sslmode=require"

   # Admin/migrations (without pooling)
   DATABASE_URL_UNPOOLED="postgres://user:pass@host.region.db.neon.tech/db?sslmode=require"
   ```

---

### Issue: Tables don't exist

**Symptoms:**
- Error: `relation "contact_submissions" does not exist`
- API calls fail with "table not found"

**Solutions:**

1. **Run migrations manually:**
   ```bash
   psql $DATABASE_URL -f migrations/001_create_tables.sql
   psql $DATABASE_URL -f migrations/004_create_historical_recoveries.sql
   psql $DATABASE_URL -f migrations/004_seed_historical_recoveries_simple.sql
   ```

2. **Verify tables exist:**
   ```bash
   psql $DATABASE_URL -c "\dt"
   ```

3. **Check in Vercel Postgres dashboard:**
   - Go to your project in Vercel
   - Click "Storage" → "Postgres"
   - Use the query editor to run migrations

---

### Issue: Connection timeout

**Symptoms:**
- Error: `timeout expired`
- Slow database queries
- API calls hang

**Solutions:**

1. **Check database region:**
   - Ensure database is in same region as deployment
   - US East → US East, not US West

2. **Enable connection pooling:**
   ```bash
   DATABASE_URL="postgres://user:pass@host-pooler.region.neon.tech/db?sslmode=require"
   ```

3. **Add indexes to slow queries:**
   ```sql
   -- Check query performance
   EXPLAIN ANALYZE SELECT * FROM contact_submissions WHERE email = 'user@example.com';

   -- Add index if needed
   CREATE INDEX idx_email ON contact_submissions(email);
   ```

4. **Increase timeout:**
   ```typescript
   // In API route
   const timeout = 30000;  // 30 seconds
   ```

---

## API Issues

### Issue: 404 Not Found on API calls

**Symptoms:**
- Error: `404 Not Found`
- API routes don't respond

**Solutions:**

1. **Check route path:**
   ```
   ✅ Correct: POST /api/employer/contact
   ❌ Wrong:   POST /api/employer/contacts (plural)
   ❌ Wrong:   POST /api/contact (missing prefix)
   ```

2. **Verify file structure:**
   ```
   src/app/api/
   ├── employer/
   │   └── contact/
   │       └── route.ts  ✅ Correct
   └── chat/
       └── route.ts      ✅ Correct
   ```

3. **Restart dev server:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

4. **Check for typos in filename:**
   - Must be `route.ts` or `route.js`
   - NOT `routes.ts` or `api.ts`

---

### Issue: 500 Internal Server Error

**Symptoms:**
- Error: `500 Internal Server Error`
- API calls fail but endpoint exists

**Solutions:**

1. **Check server logs:**
   ```bash
   # Terminal where `npm run dev` is running
   # Look for error messages
   ```

2. **Check browser console:**
   - Open DevTools → Console tab
   - Look for JavaScript errors

3. **Check database connection:**
   ```bash
   # Test DB is accessible
   psql $DATABASE_URL -c "SELECT 1"
   ```

4. **Validate input data:**
   ```typescript
   // Add console.log to debug
   console.log('Received data:', request.body);
   ```

5. **Check environment variables:**
   ```bash
   # Verify all required env vars are set
   echo $DATABASE_URL
   echo $NEXT_PUBLIC_N8N_WEBHOOK_URL
   ```

---

### Issue: CORS errors

**Symptoms:**
- Error: `CORS policy: No 'Access-Control-Allow-Origin' header`
- API calls blocked from frontend

**Solutions:**

1. **For development, ensure same origin:**
   - Frontend: `http://localhost:3000`
   - API: `http://localhost:3000/api`
   - NOT: `http://localhost:3001`

2. **Configure CORS headers (if needed):**
   ```typescript
   // next.config.mjs
   module.exports = {
     async headers() {
       return [
         {
           source: '/api/:path*',
           headers: [
             { key: 'Access-Control-Allow-Origin', value: '*' },
             { key: 'Access-Control-Allow-Methods', value: 'GET,POST,OPTIONS' },
           ],
         },
       ];
     },
   };
   ```

3. **Use relative URLs in fetch:**
   ```typescript
   // ✅ Good
   fetch('/api/chat', { method: 'POST' })

   // ❌ Bad (causes CORS if different port)
   fetch('http://localhost:3000/api/chat', { method: 'POST' })
   ```

---

## Chat Widget Issues

### Issue: Chat button doesn't appear

**Symptoms:**
- Chat widget floating button not visible
- Chat component not rendering

**Solutions:**

1. **Check component is imported:**
   ```tsx
   // In src/app/layout.tsx
   import ChatWidget from '@/components/ChatWidget';

   // In body
   <ChatWidget isEnabled={true} />
   ```

2. **Check environment variable:**
   ```bash
   # In .env.local
   NEXT_PUBLIC_ENABLE_N8N_CHAT=true
   ```

3. **Check browser console for errors:**
   - Open DevTools → Console
   - Look for import errors or missing components

4. **Verify component file exists:**
   ```bash
   ls -la src/components/ChatWidget.tsx
   ```

---

### Issue: Chat sends messages but no response

**Symptoms:**
- Message appears in chat
- Loading indicator shows
- No bot response

**Solutions:**

1. **Check N8N webhook URL:**
   ```bash
   # In .env.local
   NEXT_PUBLIC_N8N_WEBHOOK_URL=https://your-n8n-instance.com/webhook/xxx/chat
   ```

2. **Test webhook manually:**
   ```bash
   curl -X POST $NEXT_PUBLIC_N8N_WEBHOOK_URL \
     -H "Content-Type: application/json" \
     -d '{"message":"test","session_id":"test"}'
   ```

3. **Check N8N workflow:**
   - Is the workflow active?
   - Is the webhook node set to POST?
   - Are there any errors in N8N?

4. **Check API endpoint:**
   ```bash
   # Test chat API directly
   curl -X POST http://localhost:3000/api/chat \
     -H "Content-Type: application/json" \
     -d '{"message":"test"}'
   ```

5. **Check server logs:**
   - Look for `[Chat API]` log messages
   - Check for webhook errors

---

### Issue: Chat widget covers important content

**Symptoms:**
- Chat overlaps footer or forms
- Content is not accessible when chat is open

**Solutions:**

1. **Adjust z-index:**
   ```tsx
   // In ChatWidget.tsx
   <div className="fixed bottom-24 right-8 z-50">
   ```

2. **Add padding to page content:**
   ```tsx
   // In page.tsx
   <main className="pb-32">  // Add padding bottom
   ```

3. **Make chat dismissible:**
   ```tsx
   // Chat can be closed/minimized by user
   <ChatWidget />
   ```

---

## Form Issues

### Issue: Form validation not working

**Symptoms:**
- Form submits with invalid data
- No error messages shown

**Solutions:**

1. **Check validation rules:**
   ```typescript
   // In form component
   const validate = (data) => {
     if (!data.email) return { email: 'Email is required' };
     if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(data.email)) {
       return { email: 'Invalid email' };
     }
     return null;
   };
   ```

2. **Check error display:**
   ```tsx
   {errors.email && (
     <p className="text-red-500">{errors.email}</p>
   )}
   ```

3. **Add HTML5 validation:**
   ```tsx
   <input
     type="email"
     required
     pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
   />
   ```

---

### Issue: Form submission fails silently

**Symptoms:**
- Submit button clicked
- Nothing happens
- No success/error message

**Solutions:**

1. **Check network tab:**
   - Open DevTools → Network tab
   - Submit form
   - Look for failed requests (red)

2. **Check for console errors:**
   - Open DevTools → Console
   - Look for JavaScript errors

3. **Add error handling:**
   ```typescript
   try {
     const response = await fetch('/api/employer/contact', {
       method: 'POST',
       body: JSON.stringify(data)
     });

     if (!response.ok) {
       throw new Error(`HTTP ${response.status}`);
     }

     const result = await response.json();
     // Handle success
   } catch (error) {
     console.error('Submission failed:', error);
     // Show error to user
   }
   ```

4. **Check database:**
   ```bash
   # Verify submission was stored
   psql $DATABASE_URL -c "SELECT * FROM contact_submissions ORDER BY submitted_at DESC LIMIT 5"
   ```

---

## Build & Deployment Issues

### Issue: Build fails with TypeScript errors

**Symptoms:**
- Error: `Type 'X' is not assignable to type 'Y'`
- Build fails during `npm run build`

**Solutions:**

1. **Check TypeScript version:**
   ```bash
   # Should be 5.x
   tsc --version
   ```

2. **Fix type errors:**
   ```bash
   # Check for errors without building
   npx tsc --noEmit
   ```

3. **Add type annotations:**
   ```typescript
   // Explicit types
   interface FormData {
     name: string;
     email: string;
   }

   const data: FormData = { name: '', email: '' };
   ```

4. **Use `// @ts-ignore` sparingly:**
   ```typescript
   // Only when you're sure it's correct
   // @ts-ignore
   const someValue = anyExternalLibrary.getValue();
   ```

---

### Issue: Build succeeds but site doesn't work

**Symptoms:**
- `npm run build` succeeds
- `npm start` shows errors
- Pages not rendering

**Solutions:**

1. **Check Node.js version:**
   ```bash
   # Should be 18+
   node --version
   ```

2. **Clear .next cache:**
   ```bash
   rm -rf .next
   npm run build
   ```

3. **Check for runtime-only code:**
   ```typescript
   // Client-only code needs 'use client'
   'use client';
   import { useState } from 'react';
   ```

4. **Verify environment variables:**
   ```bash
   # Must be set for production
   echo $DATABASE_URL
   echo $NEXT_PUBLIC_N8N_WEBHOOK_URL
   ```

---

### Issue: Vercel deployment fails

**Symptoms:**
- Deployment fails in Vercel
- Build logs show errors

**Solutions:**

1. **Check environment variables in Vercel:**
   - Go to Project Settings → Environment Variables
   - Ensure all required variables are set
   - Use `NEXT_PUBLIC_` prefix for client-side vars

2. **Check build logs:**
   - Vercel → Deployments → Click on failed deployment
   - Look for specific error messages

3. **Local build test:**
   ```bash
   # Build locally to catch errors
   npm run build
   ```

4. **Check Node.js version in Vercel:**
   - Project Settings → General → Node.js Version
   - Set to `18.x` or `20.x`

---

## Performance Issues

### Issue: Slow page load times

**Symptoms:**
- Pages take 3+ seconds to load
- Large bundle sizes
- Slow LCP (Largest Contentful Paint)

**Solutions:**

1. **Check bundle size:**
   ```bash
   npm run build
   # Look for "First Load JS" in output
   ```

2. **Use dynamic imports:**
   ```typescript
   import dynamic from 'next/dynamic';

   const ChatWidget = dynamic(() => import('@/components/ChatWidget'), {
     ssr: false,
     loading: () => <div>Loading...</div>
   });
   ```

3. **Optimize images:**
   ```tsx
   import Image from 'next/image';

   <Image
     src="/images/photo.jpg"
     alt="Description"
     width={800}
     height={600}
     loading="lazy"  // For below-fold images
     priority        // For above-fold images
   />
   ```

4. **Enable compression:**
   ```javascript
   // next.config.mjs
   module.exports = {
     compress: true,  // Gzip compression
   };
   ```

---

### Issue: High memory usage

**Symptoms:**
- Node process uses 1GB+ RAM
- Server crashes or becomes slow

**Solutions:**

1. **Limit concurrent connections:**
   ```typescript
   // Use connection pooling
   DATABASE_URL="postgres://user:pass@host-pooler.region.neon.tech/db?sslmode=require&pgbouncer=true"
   ```

2. **Close database connections:**
   ```typescript
   // Vercel Postgres auto-closes connections
   // No manual closing needed
   ```

3. **Increase Node memory:**
   ```bash
   node --max-old-space-size=4096 node_modules/.bin/next build
   ```

---

## Styling Issues

### Issue: Tailwind classes not working

**Symptoms:**
- Classes like `bg-navy` don't apply
- Styles appear broken

**Solutions:**

1. **Check Tailwind config:**
   ```javascript
   // tailwind.config.js
   module.exports = {
     content: [
       './src/**/*.{js,ts,jsx,tsx,mdx}',
     ],
   };
   ```

2. **Restart dev server:**
   ```bash
   # Stop and restart
   npm run dev
   ```

3. **Clear cache:**
   ```bash
   rm -rf .next node_modules/.cache
   npm run dev
   ```

4. **Verify CSS import:**
   ```tsx
   // In src/app/layout.tsx
   import './globals.css';
   ```

---

### Issue: Dark mode not working

**Symptoms:**
- Dark mode toggle doesn't switch
- Colors don't change

**Solutions:**

1. **Check dark mode config:**
   ```javascript
   // tailwind.config.js
   module.exports = {
     darkMode: 'class',  // or 'media'
   };
   ```

2. **Add dark class to HTML:**
   ```typescript
   // Toggle dark mode
   document.documentElement.classList.toggle('dark');
   ```

3. **Use dark: prefix:**
   ```tsx
   <div className="bg-white dark:bg-navy dark:text-white">
   ```

---

## Getting More Help

If you can't solve the issue:

1. **Check the logs:**
   - Server logs: Terminal where `npm run dev` is running
   - Browser logs: DevTools → Console tab
   - Network logs: DevTools → Network tab

2. **Search existing docs:**
   - `SETUP.md` - Setup and configuration
   - `API_DOCUMENTATION.md` - API endpoints
   - `DATABASE_SCHEMA.md` - Database structure
   - `COMPONENT_GUIDE.md` - Component customization

3. **Check progress notes:**
   - `claude-progress.txt` - Recent changes and issues

4. **Verify environment:**
   ```bash
   node --version   # Should be 18+
   npm --version
   psql --version
   ```

5. **Minimal reproduction:**
   - Create a simple test case
   - Isolate the issue
   - Document steps to reproduce
