export default function FAQAccordion({ title = 'Frequently Answered Questions', faqs = [] }) {
  if (!faqs || faqs.length === 0) return null;

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };

  return (
    <section style={{ margin: '60px 0', padding: '0 1rem' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
          fontWeight: 800,
          color: '#F8FAFC',
          marginBottom: '1.5rem',
          letterSpacing: '-0.02em',
        }}>
          {title}
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {faqs.map((f, i) => (
            <details
              key={i}
              open={i === 0}
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                padding: '1.25rem 1.5rem',
                cursor: 'pointer',
              }}
            >
              <summary style={{
                fontSize: '1.05rem',
                fontWeight: 700,
                color: '#F1F5F9',
                outline: 'none',
                listStyle: 'none',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
                <span>{f.question}</span>
                <span style={{ color: '#38BDF8', fontSize: '1.2rem', marginLeft: '12px' }}>▾</span>
              </summary>
              <div style={{
                marginTop: '1rem',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                color: '#94A3B8',
                fontSize: '0.95rem',
                lineHeight: 1.7,
              }}>
                {f.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
