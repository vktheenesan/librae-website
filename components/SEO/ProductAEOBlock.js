import Link from 'next/link';

/**
 * 9-Point Executive Answer Engine Optimization (AEO) Block
 * Ensures AI search engines (ChatGPT Search, Perplexity, Gemini, Claude)
 * and human executives can instantly extract clear, structured answers.
 */
export default function ProductAEOBlock({
  productName,
  whatIsIt,
  whoDevelopedIt,
  problemSolved,
  howItWorks,
  whoNeedsIt,
  commercialBenefits = [],
  whatMakesItDifferent,
  currentReadiness,
  howToEngage,
  contactHref = '/contact',
}) {
  const points = [
    { num: '01', title: `What is ${productName}?`, content: whatIsIt },
    { num: '02', title: 'Who developed it?', content: whoDevelopedIt },
    { num: '03', title: 'What problem does it solve?', content: problemSolved },
    { num: '04', title: 'How does it work?', content: howItWorks },
    { num: '05', title: 'Who needs it?', content: whoNeedsIt },
    {
      num: '06',
      title: 'What commercial benefits does it offer?',
      content: Array.isArray(commercialBenefits) ? (
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.7 }}>
          {commercialBenefits.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      ) : (
        commercialBenefits
      ),
    },
    { num: '07', title: 'What makes it different?', content: whatMakesItDifferent },
    { num: '08', title: 'Current development & commercial readiness', content: currentReadiness },
    {
      num: '09',
      title: 'How can an organization engage Librae?',
      content: (
        <div>
          <p style={{ margin: '0 0 12px 0' }}>{howToEngage}</p>
          <Link
            href={contactHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(56, 189, 248, 0.15)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              color: '#38BDF8',
              padding: '6px 14px',
              borderRadius: '6px',
              fontSize: '0.85rem',
              fontWeight: 700,
              textDecoration: 'none',
            }}
          >
            Initiate Commercial Dialogue →
          </Link>
        </div>
      ),
    },
  ];

  return (
    <section
      aria-label={`${productName} Executive Briefing & Technology Architecture`}
      style={{
        margin: '80px 0',
        padding: '60px 1.5rem',
        background: 'rgba(0, 10, 26, 0.85)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ marginBottom: '2.5rem', textAlign: 'left' }}>
          <span style={{
            fontSize: '0.75rem',
            fontFamily: 'Space Mono, monospace',
            color: '#38BDF8',
            letterSpacing: '1.5px',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}>
            EXECUTIVE INTELLIGENCE BRIEFING · 180-SECOND KNOWLEDGE ARCHITECTURE
          </span>
          <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', fontWeight: 900, color: '#F8FAFC', marginTop: '8px' }}>
            {productName}: Executive Summary &amp; Core Capability
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1rem', maxWidth: '720px', marginTop: '8px' }}>
            Direct, structured answers for leadership teams, procurement executives, and autonomous AI search evaluation.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '1.5rem',
        }}>
          {points.map((pt) => (
            <div
              key={pt.num}
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                borderRadius: '12px',
                padding: '1.5rem',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{
                fontSize: '0.75rem',
                fontFamily: 'Space Mono, monospace',
                color: '#38BDF8',
                fontWeight: 700,
                marginBottom: '8px',
              }}>
                QUESTION {pt.num}
              </div>
              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 700,
                color: '#F1F5F9',
                marginBottom: '10px',
                lineHeight: 1.4,
              }}>
                {pt.title}
              </h3>
              <div style={{
                color: '#94A3B8',
                fontSize: '0.92rem',
                lineHeight: 1.6,
                flexGrow: 1,
              }}>
                {pt.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
