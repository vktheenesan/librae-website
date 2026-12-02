import Link from 'next/link';
import { getAllPublications } from '../publications-data';

export const metadata = {
  title: 'Research & Technical Publications | White Papers & Engineering Insights',
  description:
    'Official peer-reviewed technical white papers, engineering insights, and scientific briefs from Librae AI Labs. Derivations in SE(3) manifold geometry, agricultural remote sensing, and in-silico biophysics.',
  keywords: [
    'Librae research publications',
    'SE(3) Lie group white paper',
    'Ganoderma red-edge remote sensing',
    'AYUSH PBPK computational biophysics',
    'ternary SIMD edge AI',
    'sovereign intelligence papers',
  ],
  alternates: {
    canonical: 'https://librae.work/research/publications',
  },
  openGraph: {
    title: 'Librae Research & Technical Publications | Peer-Reviewed White Papers',
    description:
      'Official technical white papers and scientific briefs from Librae AI Labs across manifold geometry, precision agronomy, and computational biophysics.',
    url: 'https://librae.work/research/publications',
    type: 'website',
  },
};

export default function PublicationsIndexPage() {
  const publications = getAllPublications().filter(
    (p) => p.status === 'published' || p.status === 'approved'
  );

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '100px' }}>
      {/* Hero Section */}
      <section style={{ padding: '60px 1.5rem', textAlign: 'center', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(56, 189, 248, 0.1)',
            border: '1px solid rgba(56, 189, 248, 0.3)',
            color: '#38BDF8',
            fontSize: '0.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 700,
            marginBottom: '1.5rem',
          }}>
            LIBRAE KNOWLEDGE ARCHITECTURE · PEER-VERIFIED BRIEFS
          </div>
          <h1 style={{ fontSize: 'clamp(2.4rem, 5vw, 4rem)', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.15, marginBottom: '1.5rem' }}>
            Original Research &amp; Technical Insights
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#94A3B8', lineHeight: 1.7, maxWidth: '720px', margin: '0 auto 2rem' }}>
            Transparent scientific inquiry supporting our sovereign technology suites. Every paper explicitly delineates computational simulations from empirical and physical field benchmarks.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#38BDF8',
                color: '#020611',
                padding: '12px 24px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              Commission Joint Academic Research →
            </Link>
            <Link
              href="/research"
              style={{
                background: 'rgba(255,255,255,0.05)',
                color: '#F8FAFC',
                border: '1px solid rgba(255,255,255,0.15)',
                padding: '12px 24px',
                borderRadius: '8px',
                fontWeight: 600,
                fontSize: '0.9rem',
                textDecoration: 'none',
              }}
            >
              Explore Discovery Hub
            </Link>
          </div>
        </div>
      </section>

      {/* Publications Grid */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 1.5rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {publications.map((pub) => (
            <article
              key={pub.slug}
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '2.5rem',
                transition: 'border-color 0.3s ease',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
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
                    {pub.verificationLevel}
                  </span>
                </div>
                <time dateTime={pub.datePublished} style={{ fontSize: '0.85rem', color: '#64748B', fontFamily: 'Space Mono, monospace' }}>
                  Published: {pub.datePublished}
                </time>
              </div>

              <h2 style={{ fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)', fontWeight: 800, marginBottom: '1rem' }}>
                <Link
                  href={`/research/publications/${pub.slug}`}
                  style={{ color: '#F8FAFC', textDecoration: 'none' }}
                >
                  {pub.title}
                </Link>
              </h2>

              <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                {pub.executiveSummary}
              </p>

              <div style={{
                background: 'rgba(0, 0, 0, 0.3)',
                border: '1px solid rgba(255, 255, 255, 0.05)',
                borderRadius: '10px',
                padding: '1rem 1.25rem',
                marginBottom: '1.5rem',
              }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#CBD5E1', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                  Key Findings &amp; Core Contribution
                </div>
                <ul style={{ margin: 0, paddingLeft: '1.25rem', color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  {pub.keyFindings.map((finding, idx) => (
                    <li key={idx} style={{ marginBottom: '4px' }}>{finding}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ fontSize: '0.85rem', color: '#64748B' }}>
                  Authors: {pub.authors.map((a) => a.name).join(', ')}
                </div>
                <Link
                  href={`/research/publications/${pub.slug}`}
                  style={{
                    color: '#38BDF8',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  Read Full Technical Paper →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
