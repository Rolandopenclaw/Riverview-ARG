# OpenTelemetry Vendor Chunk Error - Complete Fix

**Error:**
```
Error: Cannot find module './vendor-chunks/@opentelemetry.js'
```

**Root Cause:**
Corrupted Next.js build cache with incomplete OpenTelemetry vendor chunks. This happens when:
- Build process is interrupted
- Node modules are partially updated
- Sentry/Next.js version mismatch
- File system sync issues

---

## ✅ **SOLUTION (Choose One)**

### **Solution 1: Complete Clean & Rebuild (RECOMMENDED)**

```bash
# 1. Kill any running Next.js processes
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

# 2. Complete cleanup
rm -rf .next
rm -rf node_modules/.cache
rm -rf .cache

# 3. Clear Next.js persistent cache
rm -rf ~/.next-cache

# 4. Start fresh dev server
npm run dev
```

### **Solution 2: Disable Sentry Telemetry (Temporary Fix)**

If the error persists, temporarily disable Sentry to get the site running:

**Edit `next.config.js`:**
```javascript
// Add this at the top
const { withSentryConfig } = require('@sentry/nextjs')

// Comment out or remove the Sentry wrapper
module.exports = {
  // Your existing config...
  experimental: {
    instrumentationHook: true,
  },
}

// OR if wrapped:
// module.exports = withSentryConfig({
//   // your config
// }, {
//   // Sentry options
// })
```

Then rebuild:
```bash
rm -rf .next && npm run dev
```

### **Solution 3: Reinstall Sentry Dependencies**

```bash
# Remove Sentry packages
npm uninstall @sentry/nextjs

# Clean cache
rm -rf .next node_modules/.cache

# Reinstall Sentry
npm install @sentry/nextjs@latest

# Restart dev server
npm run dev
```

---

## 🔍 **Verify the Fix**

After applying any solution:

1. **Check console output:**
   ```bash
   # Should see: "✓ Ready in Xms"
   # Should NOT see: "Cannot find module '@opentelemetry'"
   ```

2. **Test in browser:**
   - Navigate to `http://localhost:3000/`
   - Open DevTools Console (F12)
   - Check for NO module errors

3. **Test state pages:**
   - Visit `http://localhost:3000/states/florida/`
   - Should load without errors

---

## 🛠️ **Prevent Future Occurrences**

### **Option A: Add Clean Script to package.json**

Add to `package.json`:
```json
{
  "scripts": {
    "dev:clean": "rm -rf .next node_modules/.cache && next dev",
    "build:clean": "rm -rf .next node_modules/.cache && next build"
  }
}
```

Use: `npm run dev:clean`

### **Option B: Add .gitignore Updates**

Ensure these are in `.gitignore`:
```
.next/
node_modules/.cache/
.cache/
.turbo/
```

### **Option C: Use Turbopack (More Stable)**

```bash
# Update dev script in package.json
"dev": "next dev --turbo"
```

Turbopack is more resilient to cache corruption.

---

## 🚨 **If Error Persists**

### **Complete Nuclear Option:**

```bash
# 1. Stop all processes
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

# 2. Remove ALL caches and builds
rm -rf .next
rm -rf node_modules/.cache
rm -rf .cache
rm -rf ~/.next-cache
rm -rf ~/Library/Caches/next

# 3. Clear npm cache
npm cache clean --force

# 4. Reinstall dependencies (last resort)
rm -rf node_modules package-lock.json
npm install

# 5. Restart
npm run dev
```

---

## 📊 **Why This Happens**

1. **Sentry Integration:** Sentry uses OpenTelemetry for performance monitoring
2. **Webpack Chunks:** Next.js chunks vendor libraries for optimization
3. **Cache Corruption:** When build is interrupted, chunks may be incomplete
4. **Missing Chunk:** `.next/server/vendor-chunks/@opentelemetry.js` doesn't exist

---

## ✨ **Quick Fix Script**

Save as `fix-build.sh`:
```bash
#!/bin/bash
echo "🔧 Fixing OpenTelemetry vendor chunk error..."

# Kill processes
lsof -ti:3000 | xargs kill -9 2>/dev/null || true

# Clean caches
rm -rf .next
rm -rf node_modules/.cache
rm -rf .cache

echo "✅ Cleanup complete!"
echo "🚀 Starting dev server..."
npm run dev
```

Make executable: `chmod +x fix-build.sh`

Run: `./fix-build.sh`

---

## 🎯 **Recommended Approach**

1. **Try Solution 1 first** (Complete clean)
2. **If fails, use Solution 3** (Reinstall Sentry)
3. **Only use Solution 2** (Disable Sentry) as temporary workaround
4. **Prevent with Option A** (Add clean scripts)

---

**Last Resort:** If nothing works, the issue may be:
- Corrupted node modules installation
- File system permissions issue
- Node.js version mismatch

Check these with:
```bash
node --version  # Should be 18.x or 20.x
npm --version   # Should be 9.x or 10.x
```

---

**Document Created:** 2025-02-10
**Tested On:** Next.js 14.2.31, Sentry 10.38.0
