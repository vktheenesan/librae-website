import Link from 'next/link';

export const metadata = {
  title: 'Agricultural Research | Librae Research Directorate',
  description: 'Precision agronomic intelligence, crop disease forecasting, soil moisture mapping, and blast prevention.',
};

export default function AgriculturalResearchPage() {
  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── 1. Hero Section ── */}
      <section style={{
        padding: '90px 1.5rem 70px',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          borderRadius: '100px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: '#34D399',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          Research Pillar 01 · Agronomy &amp; Food Security
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          Protecting the crops that feed nations.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          By combining satellite synthetic aperture radar, drone multispectral sensors, and plant biophysics, Librae predicts disease outbreaks and soil nutrient exhaustion weeks before yields are harmed.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/kathir"
            style={{
              background: '#10B981',
              color: '#020611',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Explore KATHIR India Agronomy Engine →
          </Link>
          <Link
            href="/contact"
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              color: '#F8FAFC',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Request Agronomy Briefing
          </Link>
        </div>
      </section>

      {/* ── 2. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#059669' }}>
              Active Research Programmes
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              From individual paddy stalks to continental river basins.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Our computational agronomy models run continuously on regional satellite feeds to deliver actionable intelligence for agricultural cooperatives and national ministries.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌾</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Paddy Blast &amp; Sheath Blight Prediction
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Thermal and relative humidity microclimate modeling to forecast *Magnaporthe oryzae* spore germination windows 10–14 days ahead of physical crop damage.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💧</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Root-Zone Moisture &amp; Salinity Mapping
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                L-band microwave radar penetration tracking topsoil vs sub-surface water retention to guide precision drip irrigation across arid agricultural belts.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌱</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Nutrient Deficiency Diagnostics
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Narrow-band spectral reflectance detecting early nitrogen, potassium, and magnesium exhaustion before visual yellowing occurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Bottom CTA ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Partner with our agricultural research team.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Librae collaborates with agricultural universities, state irrigation boards, and Farmer Producer Organizations on sovereign agronomy deployments.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#10B981',
                color: '#020611',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Discuss Agronomy Partnership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
