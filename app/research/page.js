import Link from 'next/link';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

export const metadata = {
  title: 'Librae Research Directorate | Sovereign Scientific Discovery & Biophysics',
  description:
    'Your ambition. Our research. Your next breakthrough. First-principles computational biology, biophysics, agricultural intelligence, and sovereign technology transfer.',
  alternates: {
    canonical: 'https://librae.work/research',
  },
  openGraph: {
    title: 'Librae Research Directorate | Your ambition. Our research. Your next breakthrough.',
    description:
      'First-principles computational biology, molecular simulation, and agricultural formulation discovery.',
    url: 'https://librae.work/research',
    type: 'website',
  },
};

export default function ResearchPage() {
  const researchPillars = [
    {
      title: 'Malaysia & ASEAN Agri Formulations',
      subtitle: '14 Production-Ready Fertiliser & Soil Solutions',
      description: 'Engineered specifically for Southeast Asian tropical soils (ultisols/oxisols), oil palm, durian, and cash crops. Field-proven bio-stimulants, slow-release NPK matrices, and Ganoderma soil suppressors ready for commercial licensing.',
      href: '/research/agricultural#malaysia-asean-formulations',
      tag: '🇲🇾 Ready Formulations',
      color: '#10B981',
      icon: '🌱',
    },
    {
      title: 'Agricultural Research',
      subtitle: 'Crop Nutrition & Blast Resistance',
      description: 'Satellite and drone multi-spectral sensing to detect root diseases, optimize soil micronutrients, and protect national food security across Southeast Asia and India.',
      href: '/research/agricultural',
      tag: 'Remote Agronomy',
      color: '#34D399',
      icon: '🌾',
    },
    {
      title: 'AYUSH & Formulation Discovery',
      subtitle: 'Computational Biophysics & Shastric Medicine',
      description: 'Physiologically-based pharmacokinetic (PBPK) simulations and Hansen solubility modeling to validate classical botanical formulations with institutional partners like AVP Coimbatore.',
      href: '/research/formulations',
      tag: 'Biophysics',
      color: '#D4AF37',
      icon: '🌿',
    },
    {
      title: 'Universal Computational Engine',
      subtitle: 'Cross-Domain Simulation for Any Scientific Field',
      description: 'Our world-class computational engine is domain-agnostic. From transdermal drug delivery and battery chemistry to enzyme kinetics and soil microbiology, we screen physical reality before synthesis.',
      href: '/research#universal-engine',
      tag: 'Cross-Domain AI',
      color: '#38BDF8',
      icon: '⚡',
    },
    {
      title: 'Technology Transfer',
      subtitle: 'Make In India & Sovereign Manufacturing',
      description: 'Bridging fundamental scientific discovery into sovereign industrial manufacturing, pharmaceutical validation, and commercial licensing.',
      href: '/research/transfer',
      tag: 'Tech Transfer',
      color: '#A855F7',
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
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'left', marginBottom: '1.5rem' }}>
          <Breadcrumbs items={[
            { name: 'Home', url: '/' },
            { name: 'Research Directorate', url: '/research' },
          ]} />
        </div>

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
          maxWidth: '960px',
        }}>
          Your ambition. Our research. Your next breakthrough.
        </h1>

        <p style={{
          fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
          color: '#F0D060',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Science guided by first-principles mathematics, molecular physics, and high-performance computation.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          Whether developing production-ready agricultural fertilizers for Southeast Asian soils or simulating transdermal molecular absorption for classical formulations, Librae applies high-performance computation to eliminate costly trial-and-error before physical laboratory synthesis.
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

      {/* ── 2B. Malaysia & ASEAN Agri Formulations Portfolio (14 Ready Formulations) ── */}
      <section id="malaysia-asean-formulations" style={{
        maxWidth: '1200px',
        margin: '0 auto 90px',
        padding: '0 1.5rem',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.25) 0%, rgba(2, 6, 23, 0.8) 100%)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '24px',
          padding: '3rem 2.5rem',
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '2.5rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <div style={{
                display: 'inline-block',
                background: 'rgba(16, 185, 129, 0.2)',
                color: '#34D399',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                padding: '4px 14px',
                borderRadius: '100px',
                fontSize: '0.78rem',
                fontWeight: 800,
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '1rem',
              }}>
                🇲🇾 Malaysian &amp; ASEAN Agricultural Formulations Portfolio
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.2, margin: '0 0 12px', color: '#F8FAFC' }}>
                14 Production-Ready Formulations for Tropical Soils &amp; Cash Crops.
              </h2>
              <p style={{ fontSize: '1rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
                Developed and computationally simulated for Southeast Asian tropical red soils (ultisols and oxisols). Ready for commercial toll manufacturing, estate field deployment, and distribution licensing across Malaysia, Indonesia, Thailand, and Vietnam.
              </p>
            </div>
            <Link
              href="/research/agricultural#all-14-formulations"
              style={{
                background: '#10B981',
                color: '#020611',
                fontWeight: 800,
                fontSize: '0.9rem',
                padding: '12px 22px',
                borderRadius: '8px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                alignSelf: 'center',
              }}
            >
              View All 14 Formulations Specification →
            </Link>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}>
            <div style={{ background: 'rgba(0, 30, 20, 0.5)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#34D399', fontWeight: 800, fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                CATEGORY 01 · 4 FORMULATIONS
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
                Acidic Soil Conditioners &amp; Micronutrient Chelates
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.5, margin: 0 }}>
                Engineered to neutralize aluminum toxicity, solubilize locked phosphorus, and stabilize zinc/boron uptake in hyper-acidic Peninsular &amp; Borneo ultisols.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 30, 20, 0.5)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#34D399', fontWeight: 800, fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                CATEGORY 02 · 4 FORMULATIONS
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
                Slow-Release Organo-Mineral NPK Matrices
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.5, margin: 0 }}>
                Bio-polymer encapsulated matrices preventing high-monsoon nitrogen leaching while maintaining sustained root-zone feeding over 90–120 days.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 30, 20, 0.5)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#34D399', fontWeight: 800, fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                CATEGORY 03 · 3 FORMULATIONS
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
                Ganoderma Soil Antagonists &amp; Bio-Suppressors
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.5, margin: 0 }}>
                Endophytic bacterial and fungal consortiums delivering competitive exclusion against *Ganoderma boninense* basal stem rot in oil palm plantations.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 30, 20, 0.5)', border: '1px solid rgba(16, 185, 129, 0.25)', borderRadius: '16px', padding: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', color: '#34D399', fontWeight: 800, fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                CATEGORY 04 · 3 FORMULATIONS
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px' }}>
                Durian, Cash Crop &amp; Foliar Bio-Stimulants
              </h3>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.5, margin: 0 }}>
                Phyto-hormone precursors and amino acid complexes targeted for flowering synchrony, fruit set retention, and premium brix development in Musang King and Black Thorn estates.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2C. Universal Computational Engine (Cross-Domain Science) ── */}
      <section id="universal-engine" style={{
        maxWidth: '1200px',
        margin: '0 auto 90px',
        padding: '0 1.5rem',
      }}>
        <div style={{
          background: 'linear-gradient(135deg, rgba(14, 116, 144, 0.2) 0%, rgba(2, 6, 23, 0.8) 100%)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          borderRadius: '24px',
          padding: '3rem 2.5rem',
        }}>
          <div style={{ maxWidth: '820px', marginBottom: '2rem' }}>
            <div style={{
              display: 'inline-block',
              background: 'rgba(56, 189, 248, 0.15)',
              color: '#38BDF8',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              padding: '4px 14px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: '1rem',
            }}>
              Cross-Domain Computational Discovery Engine
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 900, lineHeight: 1.2, margin: '0 0 12px', color: '#F8FAFC' }}>
              Any scientific domain. Any physical material. Simulated before synthesis.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#94A3B8', lineHeight: 1.7, margin: 0 }}>
              Librae’s world-class computational engine is not restricted to a single vertical. We operate across Malaysia, India, ASEAN, and international research consortiums—deploying high-dimensional physical solvers to discover, screen, and optimize chemical, biological, and material compounds.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div style={{ background: 'rgba(0, 15, 30, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>💊</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F8FAFC', margin: '0 0 4px' }}>Pharmaceuticals &amp; AYUSH</h4>
              <p style={{ fontSize: '0.82rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
                Molecular docking, Hansen solubility parameters, and PBPK transdermal kinetic simulations.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 15, 30, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🌾</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F8FAFC', margin: '0 0 4px' }}>Agronomy &amp; Soil Chemistry</h4>
              <p style={{ fontSize: '0.82rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
                Macro/micronutrient chelation kinetics, microbial consortia stability, and tropical bio-fertilizers.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 15, 30, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🔋</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F8FAFC', margin: '0 0 4px' }}>Energy &amp; Solid Electrolytes</h4>
              <p style={{ fontSize: '0.82rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
                Dendrite suppression modeling, ionic conductivity barriers, and multi-layer cell simulations.
              </p>
            </div>

            <div style={{ background: 'rgba(0, 15, 30, 0.6)', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '8px' }}>🛰️</div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#F8FAFC', margin: '0 0 4px' }}>Earth Sensor Physics</h4>
              <p style={{ fontSize: '0.82rem', color: '#94A3B8', margin: 0, lineHeight: 1.5 }}>
                Synthetic aperture radar polarimetry, hyperspectral reflectance, and vegetative index modeling.
              </p>
            </div>
          </div>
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
