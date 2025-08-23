# Syntax Errors Found During Build Testing

## Summary
Found multiple JSX apostrophe syntax errors across county pages created in this session.

## Errors Identified

### 1. Leon County Page (`/src/app/counties/leon/page.tsx`)
- **Line 92**: Unterminated string constant
- **Error**: `description: "We prepare all required forms and gather necessary supporting documents specific to Leon County{"'"}s organized government procedures."`
- **Issue**: JSX apostrophe syntax error - the `{"'"}` construct is malformed
- **Fix needed**: Replace with proper apostrophe handling

### 2. Manatee County Page (`/src/app/counties/manatee/page.tsx`)
- **Line 92**: Unterminated string constant  
- **Error**: `description: "We prepare all required forms and gather necessary supporting documents specific to Manatee County{"'"}s efficient procedures."`
- **Issue**: Same JSX apostrophe syntax error
- **Fix needed**: Replace with proper apostrophe handling

### 3. Monroe County Page (`/src/app/counties/monroe/page.tsx`)
- **Line 143**: Expression expected
- **Error**: Multiple syntax issues in JSX structure
- **Issue**: Malformed JSX or string escaping issues
- **Fix needed**: Review entire file structure

### 4. Osceola County Page (`/src/app/counties/osceola/page.tsx`)
- **Line 92**: Unterminated string constant
- **Error**: `description: "We prepare all required forms and gather necessary supporting documents specific to Osceola County{"'"}s streamlined procedures."`
- **Issue**: Same JSX apostrophe syntax error
- **Fix needed**: Replace with proper apostrophe handling

### 5. Santa Rosa County Page (`/src/app/counties/santa-rosa/page.tsx`)
- **Line 75**: Unterminated string constant
- **Error**: `answer: "Yes, you can claim surplus funds regardless of where you currently live or if you{"'"}re active military stationed elsewhere..."`
- **Issue**: Same JSX apostrophe syntax error
- **Fix needed**: Replace with proper apostrophe handling

## Pattern Analysis
All errors follow the same pattern: incorrect JSX apostrophe escaping using `{"'"}` syntax that is malformed.

## Status
- Found errors but NOT FIXED yet per user request
- Awaiting supervision before applying corrections
- One file (leon/page.tsx) was partially edited before this instruction - may need review

## Proven Fix Strategy (From APOSTROPHE_FIX_SUCCESS_GUIDE.md)
Based on the proven Alachua County success, the fix is to use proper JSX expressions: `{"'"}` 

### Common Replacements Needed:
```jsx
"County{"'"}s"        → "County{\"'\"}s"        // Possessive forms  
"Don{"'"}t"           → "Don{\"'\"}t"           // Contractions
"you{"'"}re"          → "you{\"'\"}re"          // Contractions
```

## Next Steps (Awaiting User Approval)
1. Apply JSX expression fixes using MultiEdit for efficiency
2. Test build immediately: `npm run build`
3. Visual verification: `npm run dev` 
4. Final validation: `npm run lint`
5. Test county pages in browser
6. Commit if all tests pass