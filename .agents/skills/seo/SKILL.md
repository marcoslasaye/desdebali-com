---
name: seo
description: >
  Deterministic LLM-first SEO audits for websites, React SPAs, blog posts, and online services.
  Use this when the user asks to "perform SEO analysis", "run SEO audit", "analyze SEO",
  "check technical SEO", "review schema", "Core Web Vitals", "E-E-A-T", "Open Graph", "sitemap",
  "robots.txt", or search discoverability.
---

# Agentic SEO Skill

LLM-first SEO analysis framework based on the open standard by `Bhanunamikaze/Agentic-SEO-Skill`.

## Deterministic Trigger Mapping

When an SEO task is requested:
- **Full Website / Single Page Audit:** Analyze HTML structure, meta tags, schema markup, headings, internal linking, and mobile-readiness.
- **Artifacts to generate on deep audits:**
  - `FULL-AUDIT-REPORT.md` (detailed findings with impact and evidence)
  - `ACTION-PLAN.md` (prioritized technical fixes)

---

## Core SEO Audit Areas

### 1. Technical SEO & Indexability
- **SPA & Dynamic Rendering:** Check client-side vs prerendered HTML, canonical tags (`<link rel="canonical">`), meta robots (`index, follow`).
- **Sitemap & Crawlability:** Validate `sitemap.xml` presence, route coverage, and `robots.txt` directives.
- **Semantic HTML & Hierarchy:** Ensure strict single `<h1>` per view, logical `<h2>`-`<h4>` progression, meaningful `alt` attributes on images, and descriptive anchor text.

### 2. Metadata & Social Sharing (Open Graph / Twitter)
- **Title Tags:** 50–60 characters, brand-aligned, keyword-optimized.
- **Meta Descriptions:** 120–160 characters, clear value proposition and call to action.
- **Open Graph / Twitter Cards:** `og:title`, `og:description`, `og:image` (1200x630), `og:url`, `og:type`, `twitter:card`.

### 3. Structured Data & Schema.org (JSON-LD)
- **Entity Types:** Implement and validate rich snippets for `ProfessionalService`, `LocalBusiness`, `Organization`, `FAQPage`, `BreadcrumbList`, `Article`.
- **Validation:** Ensure valid JSON-LD syntax without missing required fields (`@context`, `@type`, `name`, `url`, `description`, etc.).

### 4. Content Quality & E-E-A-T
- **Experience, Expertise, Authoritativeness, Trustworthiness:** Author information, trust badges, verifiable claims, legal compliance, clear direct contact channels.
- **Search Intent & Keyword Relevance:** Align content with real user search intent for target topics (e.g. consulting, relocation, investment in Bali).

### 5. Performance & Core Web Vitals
- **LCP (Largest Contentful Paint):** Fast hero image loading, font preloading, critical CSS.
- **CLS (Cumulative Layout Shift):** Explicit dimensions on images and banners.
- **INP (Interaction to Next Paint):** Lightweight bundle size and efficient JS event handling.

---

## Audit Workflow

1. **Inspect Target Routes & Components:** Read target pages and layout components.
2. **Evaluate Against SEO Rubric:** Check title, meta description, JSON-LD, headings, image alt tags, internal links.
3. **Generate Actionable Fixes:** Provide concrete code implementations and diffs for every issue identified.
