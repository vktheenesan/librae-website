import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllPublications, getPublicationBySlug } from '../../publications-data';

export async function generateStaticParams() {
  const publications = getAllPublications().filter((pub) => pub.status === 'published');
  return publications.map((pub) => ({
    slug: pub.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);
  if (!pub || pub.status !== 'published') {
    return {
      title: 'Publication Not Found | Librae Research',
      robots: { index: false, follow: false, nocache: true, noarchive: true },
    };
  }

  return {
    title: `${pub.title} | Librae Research`,
    description: pub.executiveSummary,
    robots: { index: true, follow: true },
    authors: pub.authors.map((a) => ({ name: a.name })),
    alternates: {
      canonical: `https://librae.work/research/publications/${pub.slug}`,
    },
    openGraph: {
      title: pub.title,
      description: pub.executiveSummary,
      url: `https://librae.work/research/publications/${pub.slug}`,
      type: 'article',
      publishedTime: pub.datePublished,
      modifiedTime: pub.dateModified,
      authors: pub.authors.map((a) => a.name),
    },
  };
}

export default async function PublicationDetailPage({ params }) {
  const { slug } = await params;
  const pub = getPublicationBySlug(slug);

  // Strict confidentiality safeguard: Unpublished drafts cannot be accessed via direct URL
  if (!pub || pub.status !== 'published') {
    notFound();
  }

  // Schema.org TechArticle JSON-LD
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `https://librae.work/research/publications/${pub.slug}#article`,
    headline: pub.title,
    description: pub.executiveSummary,
    datePublished: pub.datePublished,
    dateModified: pub.dateModified || pub.datePublished,
    author: pub.authors.map((a) => ({
      '@type': 'Person',
      name: a.name,
      jobTitle: a.role || 'Researcher',
      affiliation: {
        '@type': 'Organization',
        name: a.affiliation,
      },
    })),
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://librae.work/research/publications/${pub.slug}`,
    },
    keywords: pub.tags.join(', '),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://librae.work',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Research',
        item: 'https://librae.work/research',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Publications',
        item: 'https://librae.work/research/publications',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: pub.shortTitle || pub.title,
        item: `https://librae.work/research/publications/${pub.slug}`,
      },
    ],
  };

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '100px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article style={{ maxWidth: '880px', margin: '0 auto', padding: '40px 1.5rem 100px' }}>
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" style={{ marginBottom: '2rem' }}>
          <ol style={{ display: 'flex', listStyle: 'none', padding: 0, margin: 0, gap: '8px', fontSize: '0.85rem', color: '#64748B', flexWrap: 'wrap' }}>
            <li>
              <Link href="/" style={{ color: '#64748B', textDecoration: 'none' }}>Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/research" style={{ color: '#64748B', textDecoration: 'none' }}>Research</Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/research/publications" style={{ color: '#64748B', textDecoration: 'none' }}>Publications</Link>
            </li>
            <li>/</li>
            <li aria-current="page" style={{ color: '#38BDF8', fontWeight: 600 }}>{pub.shortTitle}</li>
          </ol>
        </nav>

        {/* Paper Header */}
        <header style={{ marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '2.5rem' }}>
          {pub.status !== 'published' && (
            <div style={{
              background: 'rgba(239, 68, 68, 0.08)',
              border: '1px solid rgba(239, 68, 68, 0.35)',
              borderRadius: '8px',
              padding: '12px 16px',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}>
              <span style={{ fontSize: '1.2rem' }}>⚠️</span>
              <div>
                <strong style={{ color: '#F87171', fontSize: '0.85rem', display: 'block', fontFamily: 'Space Mono, monospace' }}>
                  CONFIDENTIAL INTERNAL DRAFT · EMBARGOED
                </strong>
                <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#94A3B8', lineHeight: 1.5 }}>
                  This research manuscript is an unpublished working paper currently undergoing internal review, patent clearance, and management authorization. It is not released for public citation, external crawling, or commercial reliance.
                </p>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
            <span style={{
              fontSize: '0.75rem',
              fontFamily: 'Space Mono, monospace',
              background: 'rgba(56, 189, 248, 0.15)',
              color: '#38BDF8',
              padding: '4px 10px',
              borderRadius: '6px',
              fontWeight: 700,
            }}>
              {pub.publicationType.toUpperCase()}
            </span>
            <span style={{
              fontSize: '0.75rem',
              fontFamily: 'Space Mono, monospace',
              background: 'rgba(16, 185, 129, 0.12)',
              color: '#10B981',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              padding: '4px 10px',
              borderRadius: '6px',
            }}>
              VERIFICATION: {pub.verificationLevel}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)', fontWeight: 900, lineHeight: 1.2, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
            {pub.title}
          </h1>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '1.25rem' }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748B', textTransform: 'uppercase', fontFamily: 'Space Mono, monospace' }}>Authors</div>
              <div style={{ fontSize: '0.9rem', color: '#CBD5E1', fontWeight: 600, marginTop: '4px' }}>
                {pub.authors.map((a) => a.name).join(', ')}
              </div>
            </div>
            <div>
              <div style={{ fontSize: '0.75rem', color: '#64748B', textTransform: 'uppercase', fontFamily: 'Space Mono, monospace' }}>Published Date</div>
              <div style={{ fontSize: '0.9rem', color: '#CBD5E1', marginTop: '4px' }}>{pub.datePublished}</div>
            </div>
            {pub.doi && (
              <div>
                <div style={{ fontSize: '0.75rem', color: '#64748B', textTransform: 'uppercase', fontFamily: 'Space Mono, monospace' }}>Identifier (DOI)</div>
                <div style={{ fontSize: '0.85rem', color: '#38BDF8', fontFamily: 'Space Mono, monospace', marginTop: '4px' }}>{pub.doi}</div>
              </div>
            )}
          </div>
        </header>

        {/* Executive Summary */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38BDF8', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Executive Summary
          </h2>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#CBD5E1' }}>
            {pub.executiveSummary}
          </p>
        </section>

        {/* Key Findings */}
        <section style={{ marginBottom: '3rem', background: 'rgba(56, 189, 248, 0.04)', border: '1px solid rgba(56, 189, 248, 0.15)', borderRadius: '14px', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '1.25rem' }}>
            Principal Discoveries &amp; Engineering Metrics
          </h2>
          <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#94A3B8', fontSize: '1rem', lineHeight: 1.8 }}>
            {pub.keyFindings.map((finding, idx) => (
              <li key={idx} style={{ marginBottom: '8px' }}>{finding}</li>
            ))}
          </ul>
        </section>

        {/* Methodology & Verification Rigor */}
        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#38BDF8', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
            Methodology &amp; Verification Boundary
          </h2>
          <p style={{ fontSize: '1.05rem', lineHeight: 1.8, color: '#94A3B8' }}>
            {pub.methodology}
          </p>
        </section>

        {/* Citation & Formal Reference */}
        <section style={{ marginBottom: '3rem', background: 'rgba(0, 0, 0, 0.4)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '1.5rem' }}>
          <div style={{ fontSize: '0.8rem', color: '#64748B', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
            Formal Citation (BibTeX / IEEE Format)
          </div>
          <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.85rem', color: '#A0B0CC', lineHeight: 1.6, wordBreak: 'break-word' }}>
            {pub.citation}
          </div>
        </section>

        {/* Call to Action: Joint Commercial Engagement */}
        <section style={{ background: 'linear-gradient(180deg, rgba(56, 189, 248, 0.08) 0%, rgba(2, 6, 17, 0.9) 100%)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '16px', padding: '2.5rem', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '0.75rem' }}>
            Interested in Joint Verification or Commissioned Research?
          </h3>
          <p style={{ color: '#94A3B8', maxWidth: '600px', margin: '0 auto 1.75rem', lineHeight: 1.6 }}>
            Librae collaborates with academic institutions, state research bodies, and enterprise engineering teams to execute high-throughput computational modeling and field trials.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#38BDF8',
                color: '#020611',
                padding: '12px 26px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Contact Research Directorate →
            </Link>
            <Link
              href="/research/publications"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                color: '#F8FAFC',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                padding: '12px 24px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Browse All Publications
            </Link>
          </div>
        </section>
      </article>
    </div>
  );
}
