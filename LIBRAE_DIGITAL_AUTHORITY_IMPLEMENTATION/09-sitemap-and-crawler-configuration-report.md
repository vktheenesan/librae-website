# Programme LIBRAE-DAI-001: Sitemap & Crawler Configuration Report
**Document ID**: LIBRAE-DAI-DELIV-09  
**Target Environments**: `https://librae.work` · `https://india.librae.work`  
**Execution Branch**: `staging-digital-authority`  

---

## 1. Dynamic Sitemap Architecture (`app/sitemap.js`)
Next.js dynamically serves `/sitemap.xml` with absolute URLs, change frequencies, priority weightings, and deterministic release timestamps (`2026-12-02T00:00:00.000Z`).

### 1.1 Complete Route Inventory
1. `https://librae.work` (Priority 1.0, Daily)
2. `https://librae.work/about` (Priority 0.85, Monthly)
3. `https://librae.work/contact` (Priority 0.90, Monthly)
4. `https://librae.work/docs` (Priority 0.85, Weekly)
5. `https://librae.work/compare` (Priority 0.85, Monthly)
6. `https://librae.work/intelligence-overview` (Priority 0.85, Monthly)
7. `https://librae.work/lia` (Priority 0.95, Weekly)
8. `https://librae.work/lato` (Priority 0.95, Weekly)
9. `https://librae.work/lei` (Priority 0.95, Weekly)
10. `https://librae.work/synapse` (Priority 0.95, Weekly)
11. `https://librae.work/orbit-and-aerial` (Priority 0.85, Monthly)
12. `https://librae.work/cahaya` (Priority 0.95, Weekly)
13. `https://librae.work/lenuda` (Priority 0.95, Weekly)
14. `https://librae.work/ganoderma` (Priority 0.95, Weekly)
15. `https://librae.work/truth-and-seal` (Priority 0.85, Monthly)
16. `https://librae.work/computer` (Priority 0.90, Monthly)
17. `https://librae.work/energy` (Priority 0.90, Monthly)
18. `https://librae.work/tara` (Priority 0.90, Monthly)
19. `https://librae.work/india` (Priority 0.95, Weekly)
20. `https://librae.work/kathir` (Priority 0.90, Weekly)
21. `https://librae.work/research` (Priority 0.90, Weekly)
22. `https://librae.work/research/agricultural` (Priority 0.90, Weekly)
23. `https://librae.work/research/formulations` (Priority 0.90, Weekly)
24. `https://librae.work/research/transfer` (Priority 0.85, Monthly)
25. `https://librae.work/research/publications` (Priority 0.92, Weekly)

---

## 2. Crawler Policy & Classification (`app/robots.js`)

In accordance with official crawler specifications, `app/robots.js` categorizes crawlers by explicit operational function:

### 2.1 Conventional Search Indexers
- **User-Agents**: `Googlebot`, `Bingbot`, `YandexBot`, `Baiduspider`
- **Policy**: `allow: '/'`
- **Objective**: Full standard indexing for web search listings.

### 2.2 Live AI Search & Retrieval Crawlers
- **User-Agents**: `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `Claude-Web`, `Claude-SearchBot`
- **Policy**: `allow: '/'`
- **Objective**: Real-time retrieval during active user prompt sessions in ChatGPT Search, Perplexity, and Claude.

### 2.3 Foundation Model Training Crawlers
- **User-Agents**: `GPTBot`, `ClaudeBot`, `Applebot-Extended`, `Google-Extended`, `CCBot`, `Diffbot`, `Bytespider`
- **Policy**: Allowed for fair-use metadata indexing of public manifests; Disallowed on `/api/`, `/_next/`, and private endpoints.
- **Clarification**: `Applebot-Extended` is specifically classified under training crawlers (not conventional search indexers like `Applebot`). `ClaudeBot` is identified as Anthropic's training crawler, distinct from `Claude-SearchBot` and `Claude-Web`.

---

## 3. Staging & Non-Production Environment Protection
To ensure staging environments are never indexed by commercial search engines, Next.js `middleware.js` inspects incoming host headers (`x-forwarded-host` or `host`):
- Any host matching `*.vercel.app`, `*staging*`, `*preview*`, or `localhost` receives:
  `X-Robots-Tag: noindex, nofollow, noarchive, nosnippet`
- This protection operates at the HTTP header layer, independent of `robots.txt` or `NODE_ENV`.
