# County Pages Backup - Pre-Apostrophe Fix

**Date**: August 27, 2025
**Purpose**: Backup before fixing ESLint apostrophe/quote errors for Netlify build
**Issue**: Netlify build failing due to `react/no-unescaped-entities` errors

## Files Backed Up

The following county page files were backed up before applying apostrophe fixes:

1. `flagler-page.tsx` ← `src/app/counties/flagler/page.tsx` (6 apostrophe errors)
2. `highlands-page.tsx` ← `src/app/counties/highlands/page.tsx` (14 apostrophe/quote errors)
3. `lake-page.tsx` ← `src/app/counties/lake/page.tsx` (5 apostrophe/quote errors)
4. `manatee-page.tsx` ← `src/app/counties/manatee/page.tsx` (1 apostrophe error)
5. `okaloosa-page.tsx` ← `src/app/counties/okaloosa/page.tsx` (1 apostrophe error)
6. `orange-page.tsx` ← `src/app/counties/orange/page.tsx` (6 apostrophe errors)
7. `osceola-page.tsx` ← `src/app/counties/osceola/page.tsx` (2 apostrophe errors)
8. `santa-rosa-page.tsx` ← `src/app/counties/santa-rosa/page.tsx` (2 apostrophe errors)
9. `st-johns-page.tsx` ← `src/app/counties/st-johns/page.tsx` (2 apostrophe errors)
10. `st-lucie-page.tsx` ← `src/app/counties/st-lucie/page.tsx` (5 apostrophe errors)
11. `volusia-page.tsx` ← `src/app/counties/volusia/page.tsx` (4 apostrophe/quote errors)

## Error Context

ESLint errors from Netlify build log:
- `'` can be escaped with `&apos;`, `&lsquo;`, `&#39;`, `&rsquo;`
- `"` can be escaped with `&quot;`, `&ldquo;`, `&#34;`, `&rdquo;`

## Fix Strategy

Using JSX expressions (not HTML entities):
- Replace `don't` with `don{"'"}t`
- Replace `county's` with `county{"'"}s`
- Replace `"word"` with `{'"'}word{'"'}`

Reference: `src/app/counties/alachua/page.tsx` (working correctly)

## Restoration Commands

If rollback needed:
```bash
cp flagler-page.tsx ../../src/app/counties/flagler/page.tsx
cp highlands-page.tsx ../../src/app/counties/highlands/page.tsx
cp lake-page.tsx ../../src/app/counties/lake/page.tsx
cp manatee-page.tsx ../../src/app/counties/manatee/page.tsx
cp okaloosa-page.tsx ../../src/app/counties/okaloosa/page.tsx
cp orange-page.tsx ../../src/app/counties/orange/page.tsx
cp osceola-page.tsx ../../src/app/counties/osceola/page.tsx
cp santa-rosa-page.tsx ../../src/app/counties/santa-rosa/page.tsx
cp st-johns-page.tsx ../../src/app/counties/st-johns/page.tsx
cp st-lucie-page.tsx ../../src/app/counties/st-lucie/page.tsx
cp volusia-page.tsx ../../src/app/counties/volusia/page.tsx
```