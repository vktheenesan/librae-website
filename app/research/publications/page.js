import Link from 'next/link';
import { getAllPublications } from '../publications-data';

export const metadata = {
  title: 'Research & Technical Publications | Scientific Preprints & Architecture Briefs',
  description:
    'Technical white papers, engineering insights, and scientific research registry from Librae AI Labs. Derivations in SE(3) manifold geometry, agricultural remote sensing, ternary SIMD quantization, and in-silico biophysics.',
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
    title: 'Librae Research & Technical Publications | Scientific White Papers',
    description:
      'Official technical white papers and scientific briefs from Librae AI Labs across manifold geometry, precision agronomy, and computational biophysics.',
    url: 'https://librae.work/research/publications',
    type: 'website',
  },
};

export default function PublicationsIndexPage() {
  const allPubs = getAllPublications();
  const publishedPubs = allPubs.filter((p) => p.status === 'published');
  const draftPubs = allPubs.filter((p) => p.status !== 'published');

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
            LIBRAE KNOWLEDGE ARCHITECTURE · RESEARCH REGISTRY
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
              Request Institutional Research Briefing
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
              Explore Discovery Directorate
            </Link>
          </div>
        </div>
      </section>

      {/* Publications Grid */}
      <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '60px 1.5rem 100px' }}>
        {/* Published Section if any */}
        {publishedPubs.length > 0 && (
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '2rem', color: '#38BDF8' }}>
              Published White Papers &amp; Benchmarks
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
              {publishedPubs.map((pub) => (
                <article
                  key={pub.slug}
                  style={{
                    background: 'rgba(255, 255, 255, 0.02)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '16px',
                    padding: '2.5rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
                      <span style={{ fontSize: '0.75rem', fontFamily: 'Space Mono, monospace', background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', padding: '4px 10px', borderRadius: '6px', fontWeight: 700 }}>
                        {pub.publicationType.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '0.75rem', fontFamily: 'Space Mono, monospace', background: 'rgba(16, 185, 129, 0.12)', color: '#10B981', border: '1px solid rgba(16, 185, 129, 0.25)', padding: '4px 10px', borderRadius: '6px' }}>
                        {pub.verificationLevel}
                      </span>
                    </div>
                    <time dateTime={pub.datePublished} style={{ fontSize: '0.85rem', color: '#64748B', fontFamily: 'Space Mono, monospace' }}>
                      Published: {pub.datePublished}
                    </time>
                  </div>
                  <h3 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1rem' }}>
                    <Link href={`/research/publications/${pub.slug}`} style={{ color: '#F8FAFC', textDecoration: 'none' }}>
                      {pub.title}
                    </Link>
                  </h3>
                  <p style={{ color: '#94A3B8', fontSize: '1rem', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                    {pub.executiveSummary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Forthcoming / Under Disclosure Review Section */}
        <div>
          <div style={{
            background: 'rgba(212, 175, 55, 0.05)',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            borderRadius: '12px',
            padding: '20px 24px',
            marginBottom: '2.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}>
            <div style={{ fontSize: '1.5rem' }}>🔬</div>
            <div style={{ flex: 1, minWidth: '260px' }}>
              <div style={{ color: '#F0D060', fontWeight: 700, fontSize: '0.95rem', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
                RESEARCH DISCLOSURE PIPELINE · EDITORIAL &amp; PEER REVIEW
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: 0, lineHeight: 1.6 }}>
                The following technical white papers and empirical briefs represent active research programs within Librae AI Labs. Full manuscripts are undergoing internal patent clearance, management authorization, and journal review. Institutional researchers and partners may request pre-publication executive summaries under mutual non-disclosure agreements.
              </p>
            </div>
            <Link
              href="/contact?interest=research_access"
              style={{
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                color: '#F0D060',
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '0.82rem',
                fontFamily: 'Space Mono, monospace',
                fontWeight: 700,
                textDecoration: 'none',
                whiteSpace: 'nowrap',
              }}
            >
              Request Access under NDA →
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {draftPubs.map((pub) => (
              <article
                key={pub.slug}
                style={{
                  background: 'rgba(255, 255, 255, 0.015)',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                  borderRadius: '14px',
                  padding: '2rem',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', marginBottom: '1rem' }}>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{
                      fontSize: '0.72rem',
                      fontFamily: 'Space Mono, monospace',
                      background: 'rgba(245, 158, 11, 0.12)',
                      color: '#FBBF24',
                      border: '1px solid rgba(245, 158, 11, 0.3)',
                      padding: '3px 8px',
                      borderRadius: '4px',
                      fontWeight: 700,
                    }}>
                      UNDER REVIEW
                    </span>
                    <span style={{
                      fontSize: '0.72rem',
                      fontFamily: 'Space Mono, monospace',
                      background: 'rgba(148, 163, 184, 0.1)',
                      color: '#94A3B8',
                      padding: '3px 8px',
                      borderRadius: '4px',
                    }}>
                      {pub.verificationLevel}
                    </span>
                  </div>
                  <span style={{ fontSize: '0.78rem', color: '#64748B', fontFamily: 'Space Mono, monospace' }}>
                    Registry Code: {pub.citation.split(' ').pop()}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.75rem', color: '#F8FAFC' }}>
                  {pub.title}
                </h3>

                <p style={{ color: '#94A3B8', fontSize: '0.95rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                  {pub.executiveSummary}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', borderTop: '1px solid rgba(255, 255, 255, 0.04)', paddingTop: '1rem' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {pub.tags.map((tag) => (
                      <span key={tag} style={{ fontSize: '0.72rem', color: '#64748B', background: 'rgba(255,255,255,0.03)', padding: '2px 8px', borderRadius: '4px' }}>
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <Link
                      href="/contact?interest=research_access"
                      style={{
                        fontSize: '0.82rem',
                        color: '#F0D060',
                        textDecoration: 'none',
                        fontFamily: 'Space Mono, monospace',
                      }}
                    >
                      Request Executive Briefing under NDA →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
