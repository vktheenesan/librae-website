import Link from 'next/link';

export const metadata = {
  title: 'Scientific Discovery | Librae AI Labs Research Directorate',
  description: 'First-principles computational biology, biophysics, agricultural intelligence, and sovereign technology transfer.',
};

export default function ResearchPage() {
  const researchPillars = [
    {
      title: 'Agricultural Research',
      subtitle: 'Crop Nutrition & Blast Resistance',
      description: 'Satellite and drone multi-spectral sensing to detect root diseases, optimize soil micronutrients, and protect national food security.',
      href: '/research/agricultural',
      tag: 'Agriculture',
      color: '#10B981',
      icon: '🌾',
    },
    {
      title: 'AYUSH & Formulation Discovery',
      subtitle: 'Computational Biophysics & Shastric Medicine',
      description: 'Physiologically-based pharmacokinetic (PBPK) simulations and Hansen solubility modeling to validate classical botanical formulations.',
      href: '/research/formulations',
      tag: 'Biophysics',
      color: '#D4AF37',
      icon: '🌿',
    },
    {
      title: 'Technology Transfer',
      subtitle: 'Make In India & Sovereign Manufacturing',
      description: 'Bridging fundamental scientific discovery into sovereign industrial manufacturing, pharmaceutical validation, and commercial licensing.',
      href: '/research/transfer',
      tag: 'Technology Transfer',
      color: '#38BDF8',
      icon: '🏭',
    },
    {
      title: 'KATHIR Agricultural Intelligence',
      subtitle: 'Sovereign Agronomy for India',
      description: 'The specialized Indian adaptation of the CAHAYA engine, retrained on local soil taxonomy and localized in native vernacular languages.',
      href: '/kathir',
      tag: 'Regional Engine',
      color: '#F59E0B',
      icon: '🛰️',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── 1. Hero Section (First Screen Rule) ── */}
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
          background: 'rgba(212, 175, 55, 0.1)',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          color: '#F0D060',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          Librae Research Directorate
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          Science guided by mathematics, not guesswork.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          From simulating molecular skin absorption for classical medicine to predicting agricultural crop blast from orbit, Librae applies high-performance computation to solve real physical challenges.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/contact"
            style={{
              background: '#D4AF37',
              color: '#020611',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Discuss Research Collaboration
          </Link>
          <a
            href="mailto:theenesanvk@librae.work?subject=Scientific%20Research%20Inquiry"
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
            Contact Directorate
          </a>
        </div>
      </section>

      {/* ── 2. Research Pillars Cards Grid ── */}
      <section style={{ maxWidth: '1200px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '2rem',
        }}>
          {researchPillars.map((p) => (
            <Link
              key={p.title}
              href={p.href}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '2.5rem 2rem',
                textDecoration: 'none',
                color: '#F8FAFC',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s ease',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                  <span style={{ fontSize: '2.4rem' }}>{p.icon}</span>
                  <span style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    fontWeight: 700,
                    color: p.color,
                    background: 'rgba(255,255,255,0.05)',
                    padding: '4px 10px',
                    borderRadius: '100px',
                  }}>
                    {p.tag}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 6px' }}>
                  {p.title}
                </h3>
                <div style={{ fontSize: '0.82rem', color: p.color, fontWeight: 700, marginBottom: '1rem' }}>
                  {p.subtitle}
                </div>
                <p style={{ fontSize: '0.92rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
                  {p.description}
                </p>
              </div>

              <div style={{ marginTop: '2rem', fontSize: '0.88rem', fontWeight: 800, color: p.color, display: 'flex', alignItems: 'center', gap: '6px' }}>
                Explore Dedicated Research Programme →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── 3. Ivory Editorial Philosophy Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#B45309' }}>
              Rigorous Methodology
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Connecting ancient botanical insights with quantum biophysics.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Librae does not treat natural medicines or traditional agriculture as folklore. We apply modern computational thermodynamics, molecular dynamics, and remote sensor physics to discover why they work.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔬</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                First-Principles Thermodynamics
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Calculating molecular interaction energies, free energy perturbations, and barrier permeability before entering wet-lab trials.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🤝</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Institutional Validation
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Partnering with established heritage institutions like The Arya Vaidya Pharmacy (AVP Coimbatore) and top university laboratories.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📜</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Intellectual Property Protection
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Translating verified findings into defensible international patents, clinical trial dossiers, and sovereign manufacturing formulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Commercial CTA ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Initiate a joint scientific program.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Librae undertakes commissioned research programs and technology co-development with pharmaceutical firms, agricultural boards, and universities.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#D4AF37',
                color: '#020611',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Discuss a Research Project
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=Joint%20Research%20Proposal"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                color: '#FFF',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Email Lead Researcher
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
