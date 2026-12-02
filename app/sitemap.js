// Next.js dynamic sitemap — auto-served at /sitemap.xml
// Program: LIBRAE-DAI-001
// Comprehensive XML sitemap covering all 30+ canonical routes and publication records

import { getAllPublications } from './research/publications-data.js';

export default function sitemap() {
  const baseUrl = 'https://librae.work';
  // Use verifiable release date rather than volatile execution timestamp
  const releaseDate = '2026-12-02T00:00:00.000Z';

  const staticRoutes = [
    // ── Primary Corporate & Sovereign Identity ───────────────────────
    { url: `${baseUrl}`, priority: 1.0, changeFrequency: 'daily', lastModified: releaseDate },
    { url: `${baseUrl}/about`, priority: 0.85, changeFrequency: 'monthly', lastModified: releaseDate },
    { url: `${baseUrl}/contact`, priority: 0.90, changeFrequency: 'monthly', lastModified: releaseDate },
    { url: `${baseUrl}/docs`, priority: 0.85, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/compare`, priority: 0.85, changeFrequency: 'monthly', lastModified: releaseDate },
    { url: `${baseUrl}/intelligence-overview`, priority: 0.85, changeFrequency: 'monthly', lastModified: releaseDate },

    // ── Sovereign Intelligence & Autonomous Systems ─────────────────
    { url: `${baseUrl}/lia`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/lato`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/lei`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/synapse`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/orbit-and-aerial`, priority: 0.85, changeFrequency: 'monthly', lastModified: releaseDate },

    // ── Geospatial, Natural Assets & Agronomy ────────────────────────
    { url: `${baseUrl}/cahaya`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/lenuda`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/ganoderma`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/truth-and-seal`, priority: 0.85, changeFrequency: 'monthly', lastModified: releaseDate },

    // ── Advanced Silicon & Computational Physics ─────────────────────
    { url: `${baseUrl}/computer`, priority: 0.90, changeFrequency: 'monthly', lastModified: releaseDate },
    { url: `${baseUrl}/energy`, priority: 0.90, changeFrequency: 'monthly', lastModified: releaseDate },
    { url: `${baseUrl}/tara`, priority: 0.90, changeFrequency: 'monthly', lastModified: releaseDate },

    // ── Regional Sovereign Directorates ──────────────────────────────
    { url: `${baseUrl}/india`, priority: 0.95, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/kathir`, priority: 0.90, changeFrequency: 'weekly', lastModified: releaseDate },

    // ── Scientific Research & Technology Transfer Hubs ───────────────
    { url: `${baseUrl}/research`, priority: 0.90, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/research/agricultural`, priority: 0.90, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/research/formulations`, priority: 0.90, changeFrequency: 'weekly', lastModified: releaseDate },
    { url: `${baseUrl}/research/transfer`, priority: 0.85, changeFrequency: 'monthly', lastModified: releaseDate },
    { url: `${baseUrl}/research/publications`, priority: 0.92, changeFrequency: 'weekly', lastModified: releaseDate },
  ];

  // Dynamic publication routes
  let publicationRoutes = [];
  try {
    const publications = getAllPublications();
    publicationRoutes = publications
      .filter((pub) => pub.status === 'published' || pub.status === 'approved')
      .map((pub) => ({
        url: `${baseUrl}/research/publications/${pub.slug}`,
        priority: 0.88,
        changeFrequency: 'monthly',
        lastModified: pub.dateModified || pub.datePublished || releaseDate,
      }));
  } catch (e) {
    // Fallback if data loader in build phase
  }

  return [...staticRoutes, ...publicationRoutes];
}
