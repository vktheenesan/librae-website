// Next.js robots.js — auto-served at /robots.txt
// Program: LIBRAE-DAI-001 (Digital Authority, SEO, AEO, GEO)
// Official crawler categorization:
// 1. Search Indexing: Googlebot, Bingbot, Applebot, DuckDuckBot
// 2. AI Search & Grounded Retrieval: OAI-SearchBot, PerplexityBot, Claude-Web
// 3. User-Initiated Fetching: ChatGPT-User
// 4. Model Training & Discovery: GPTBot, ClaudeBot, Google-Extended, Bytespider, CCBot

export default function robots() {
  const isProduction = process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_IS_STAGING !== 'true';

  // Prevent staging/preview environments from being indexed
  if (!isProduction && process.env.NEXT_PUBLIC_IS_STAGING === 'true') {
    return {
      rules: [
        {
          userAgent: '*',
          disallow: '/',
        },
      ],
    };
  }

  return {
    rules: [
      // ── Standard Search Engine Indexers ─────────────────────────────
      {
        userAgent: ['Googlebot', 'Bingbot', 'Applebot', 'Applebot-Extended', 'YandexBot', 'DuckDuckBot'],
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/', '/downloads/internal/'],
      },

      // ── AI Real-Time Search & Citation Retrieval Engines ───────────
      // OAI-SearchBot: Dedicated crawler for ChatGPT Search / SearchGPT citations
      {
        userAgent: 'OAI-SearchBot',
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },
      // PerplexityBot: Real-time web retrieval for Perplexity citations
      {
        userAgent: 'PerplexityBot',
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },
      // Claude-Web: Anthropic real-time search agent
      {
        userAgent: 'Claude-Web',
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },

      // ── User-Initiated Fetching ────────────────────────────────────
      // ChatGPT-User: User explicitly pastes a URL or asks ChatGPT to visit a page
      {
        userAgent: 'ChatGPT-User',
        allow: '/',
        disallow: ['/api/'],
      },

      // ── Foundation Model Training & Knowledge Indexers ─────────────
      // GPTBot: OpenAI model training crawler
      {
        userAgent: 'GPTBot',
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },
      // ClaudeBot: Anthropic model training crawler
      {
        userAgent: 'ClaudeBot',
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },
      // Google-Extended: Google AI/Gemini training and multimodal ingestion
      {
        userAgent: 'Google-Extended',
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },
      // Other major training & research spiders
      {
        userAgent: ['cohere-ai', 'Meta-ExternalAgent', 'Bytespider', 'CCBot', 'Diffbot'],
        allow: '/',
        disallow: ['/api/', '/_next/', '/downloads/internal/'],
      },

      // ── Default Fallback Rule ──────────────────────────────────────
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/admin/', '/downloads/internal/'],
      },
    ],
    sitemap: 'https://librae.work/sitemap.xml',
    host: 'https://librae.work',
  };
}
