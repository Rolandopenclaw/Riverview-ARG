# Riverview Assets Recovery - Multi-State Transformation

## 🎯 Project Goal

Transform the current **Florida-only** surplus funds recovery website into a **multi-state, multi-subdomain platform** dominating SEO across 8 states.

---

## 📊 Current Status

### ✅ What You Have
- Next.js 14 website with App Router
- 22 Florida county pages (high quality, SEO optimized)
- Professional design with good component architecture
- Surplus funds recovery content and lead capture
- Located at: `/Users/chrisnjonjo/Documents/riverview-assets-recovery/`

### 🎯 What You're Building
- **Main domain**: riverviewassetsrecoverygroup.com → State selection hub
- **8 state subdomains**: florida.*, texas.*, georgia.*, alabama.*, north-carolina.*, tennessee.*, california.*, colorado.*
- **~120 county pages** total (15 counties × 8 states)
- Courthouse images, maps, and rich local data
- SEO/LLM optimized to dominate search

---

## 📋 Created Features (Backlog)

I've added **7 features** to your project backlog:

1. **Multi-Tenant Subdomain Routing System** (Architecture)
   - Middleware to detect and route subdomains
   - Handle state subdomains vs main domain

2. **Main Domain State Selection Hub** (Frontend)
   - Transform homepage into state selection grid
   - Showcase all 8 states with CTAs

3. **State and County Research Database** (Content Strategy)
   - Research top 15 counties per state
   - Collect courthouse info, laws, deadlines

4. **Multi-Domain SEO Architecture** (SEO)
   - Separate sitemaps per subdomain
   - Schema markup, canonical URLs

5. **Courthouse Images and Maps Integration** (Frontend)
   - Google Maps embeds
   - Courthouse photos for all counties

6. **State-Specific County Page Generator** (Frontend)
   - Template-based county page system
   - Generate pages for all 8 states

7. **LLM and Robot Optimization** (Content)
   - FAQ sections, schema markup
   - Structured content for AI discoverability

**Current Progress**: 1/8 features passing (12.5%)

---

## 🗂️ Documentation Created

### 1. **RESEARCH_TODO.md**
Complete checklist for researching all 8 states:
- Top 15 counties per state with county seats
- Data collection template (JSON structure)
- Research priority order
- Resources for research

**Location**: `/Users/chrisnjonjo/Documents/riverview-assets-recovery/docs/RESEARCH_TODO.md`

### 2. **ARCHITECTURE.md**
Complete technical architecture including:
- Middleware code for subdomain routing
- Directory structure
- State/county data structures
- County page template code
- SEO/sitemap generation code
- Deployment configuration

**Location**: `/Users/chrisnjonjo/Documents/riverview-assets-recovery/docs/ARCHITECTURE.md`

---

## 🚀 Next Steps (What to Do)

### Phase 1: Foundation (Week 1-2)
**You need a coding agent for this:**

1. **Implement Subdomain Routing**
   - Create `middleware.ts` in project root
   - Add state detection logic
   - Test routing between main domain and subdomains

2. **Create State Selection Homepage**
   - Transform current homepage
   - Build state grid component
   - Add state metadata and CTAs

3. **Set Up Directory Structure**
   - Create `/states/[stateCode]/counties/[countySlug]/` structure
   - Move existing Florida pages to `/states/fl/`

### Phase 2: Content Research (Week 3-4)
**You can do this yourself:**

1. **Research Texas Counties** (highest priority after Florida)
   - Collect courthouse addresses, phone numbers
   - Find clerk names
   - Document state-specific laws
   - Note major cities

2. **Source Courthouse Images**
   - Stock photo sites (Unsplash, Shutterstock)
   - County government websites
   - Google Maps street view

3. **Create County Data Files**
   - Use the template in RESEARCH_TODO.md
   - Fill in all metadata for each county
   - Verify addresses and phone numbers

### Phase 3: Implementation (Week 5-8)
**Coding agent needed:**

1. **Build County Page Template**
   - Create reusable county page component
   - Integrate Google Maps
   - Add courthouse image component

2. **Generate Texas County Pages**
   - Use template with collected data
   - Generate 15 county pages
   - Test on `texas.riverviewassetsrecoverygroup.com`

3. **SEO Implementation**
   - Generate sitemaps for each subdomain
   - Add schema markup (Organization, LocalBusiness, FAQPage)
   - Configure robots.txt files

4. **Launch Texas Subdomain**
   - Deploy to production
   - Configure DNS
   - Submit to Google Search Console

### Phase 4: Scale (Week 9+)
**Repeat for remaining states:**

1. Georgia + North Carolina
2. California + Tennessee
3. Alabama + Colorado

---

## 🛠️ Technical Requirements

### Development Tools Needed
- **Next.js 14+** (already installed)
- **TypeScript** (already installed)
- **Tailwind CSS** (already installed)
- **Google Maps API key** (for maps)
- **Image hosting** (Next.js Image optimization or CDN)

### Deployment Options
1. **Vercel** (recommended for Next.js)
   - Supports subdomains natively
   - Easy deployment
   - Automatic HTTPS

2. **Netlify** (also good option)
   - Subdomain support
   - Simple configuration

3. **Custom VPS** (more control)
   - Nginx reverse proxy
   - More complex setup

---

## 📈 Expected Results

### SEO Impact
- **120+** new pages indexed by Google
- **8** subdomains with geo-targeted content
- **Dominance** for "surplus funds [state] [county]" keywords
- **Featured snippets** for FAQ content

### LLM Discoverability
- ChatGPT/Claude will find your content for:
  - "How to recover surplus funds in [county]"
  - "[county] courthouse address for surplus claims"
  - "Surplus fund deadline in [state]"

### Business Impact
- **8x** more geographic coverage
- **State-specific** authority positioning
- **Higher conversion** with local courthouse info
- **Competitive advantage** over single-state competitors

---

## 💰 Investment Required

### Time
- **Planning**: 1 week (done ✅)
- **Development**: 4-6 weeks (coding agent)
- **Research**: 2-3 weeks (you or research agent)
- **Content**: 2-3 weeks (coding agent)
- **Total**: 10-13 weeks to full launch

### Costs
- **Development**: Coding agent hours (estimate 80-120 hours)
- **Images**: $200-500 for stock courthouse photos
- **Google Maps API**: Free tier (~$200 credit/month)
- **Hosting**: $20-50/month (Vercel Pro)
- **Domains**: Already owned ✅

---

## 🎯 Success Metrics

### KPIs to Track
1. **Organic Traffic**: 5-10x increase within 6 months
2. **Keyword Rankings**: Top 10 for 500+ keywords
3. **Lead Generation**: 8-10x more leads (8 states vs 1)
4. **Domain Authority**: Increase from current baseline
5. **County Page Traffic**: Average 50-100 visits/month per county

### Google Search Console
- Submit all subdomains separately
- Monitor indexing for each county page
- Track impressions for state-specific keywords

---

## 📞 What You Need Now

### Immediate Actions
1. ✅ **Review this plan** (you're here)
2. **Choose a coding agent** to implement the architecture
3. **Start Texas research** (highest ROI after Florida)
4. **Set up subdomain DNS** for testing

### Questions to Answer
- Do you want to use Vercel or Netlify for deployment?
- Should we prioritize Texas launch or build all 8 states simultaneously?
- Do you have a Google Maps API key?
- Budget for stock courthouse images?

---

## 📚 Resources

### Files Created
```
/Users/chrisnjonjo/Documents/riverview-assets-recovery/
├── docs/
│   ├── RESEARCH_TODO.md       (State research checklist)
│   ├── ARCHITECTURE.md        (Technical implementation guide)
│   └── PROJECT_SUMMARY.md     (This file)
└── (existing site structure)
```

### Backlog Features
- 7 features created in project management system
- View with: `npm run features` (if set up) or check your PM tool

---

## 🏁 Ready to Build?

Your vision is **crystal clear**:
1. Professional multi-state surplus recovery platform
2. Subdomain-based architecture for scalability
3. SEO/LLM domination through quality local content
4. High-end design leveraging saas-starter template

**Everything is planned. Ready for implementation.** 🚀

---

*Created by Claude (Project Assistant)*
*Date: 2025-02-04*
