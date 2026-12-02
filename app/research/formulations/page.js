import Link from 'next/link';
import Image from 'next/image';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

export const metadata = {
  title: 'AYUSH & Formulation Discovery | Librae Research Directorate',
  description:
    'Computational biophysics, transdermal PBPK modeling, and Hansen solubility validation of classical Shastric medicine with AVP Coimbatore.',
  alternates: {
    canonical: 'https://librae.work/research/formulations',
  },
  openGraph: {
    title: 'AYUSH & Formulation Discovery | Librae Research Directorate',
    description:
      'Computational biophysics, transdermal PBPK modeling, and Hansen solubility validation of classical botanical formulations.',
    url: 'https://librae.work/research/formulations',
    type: 'website',
  },
};

export default function FormulationsResearchPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Research Directorate', url: '/research' },
    { name: 'AYUSH & Biophysics Formulations', url: '/research/formulations' },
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
          <Breadcrumbs items={breadcrumbs} />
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
          Research Pillar 02 · Biophysics &amp; Shastric Formulations
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          Proving ancient medicine with quantum biophysics.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          In collaboration with premier institutions like The Arya Vaidya Pharmacy (AVP Coimbatore), Librae uses molecular simulation to demonstrate exactly how classical herbal oils penetrate human skin to relieve pain and heal tissues.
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
            Discuss Biophysical Collaboration
          </Link>
          <a
            href="mailto:theenesanvk@librae.work?subject=AYUSH%20Biophysics%20Dossier"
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
            Request Research Dossier
          </a>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/biophysics-ayush-formulation.jpg"
        altText="Computational Biophysics and Classical Ayurvedic Medicine"
        badgeText="AYUSH · COMPUTATIONAL BIOPHYSICS"
        telemetryText="PBPK MODELING · HANSEN SOLUBILITY MATRIX"
        motionType="ayush"
        caption="Validating classical Shastric medicine: In partnership with premier institutions like AVP Coimbatore, Librae models transdermal lipid bilayer flux and phytocompound receptor binding affinity at quantum resolution."
      />

      {/* ── 2. Authentic Empirical Evidence Gallery ── */}
      <section style={{ maxWidth: '1200px', margin: '0 auto 80px', padding: '0 1.5rem' }}>
        <div style={{
          background: 'rgba(0, 15, 38, 0.6)',
          border: '1px solid rgba(212, 175, 55, 0.25)',
          borderRadius: '16px',
          padding: '2.5rem 2rem',
          backdropFilter: 'blur(16px)',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.74rem', color: '#10B981', fontFamily: 'Space Mono, monospace', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700 }}>
              BILATERAL EMPIRICAL RESEARCH DATA · LIBRAE &amp; AVP COIMBATORE
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginTop: '8px', color: '#F0F4FF' }}>
              Validated Transdermal Kinetics &amp; Solubility Traps
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '720px', margin: '10px auto 0', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Direct computational extracts proving transdermal flux across stratum corneum layers and synovial retention kinetics.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '2rem' }}>
            {/* Figure 1 */}
            <div style={{ background: '#020617', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ position: 'relative', width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', background: '#FFFFFF' }}>
                <Image
                  src="/media/ayush-pbpk-synovial-kinetics.png"
                  alt="PBPK Synovial Kinetics"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F0D060', margin: 0 }}>
                  Fig 1: PBPK Synovial Compartment Kinetics
                </h3>
                <span style={{ fontSize: '0.68rem', fontFamily: 'Space Mono, monospace', background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                  *Empirical PBPK Simulation
                </span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                Physiologically-based pharmacokinetic multi-compartment simulation showing sustained therapeutic phytocompound concentration in joint synovial fluid over 24-hour cycles.
              </p>
            </div>

            {/* Figure 2 */}
            <div style={{ background: '#020617', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ position: 'relative', width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', background: '#FFFFFF' }}>
                <Image
                  src="/media/ayush-hansen-solubility-trap.png"
                  alt="Hansen Solubility Affinity Trap"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F0D060', margin: 0 }}>
                  Fig 2: Hansen Solubility Affinity Trap Mapping
                </h3>
                <span style={{ fontSize: '0.68rem', fontFamily: 'Space Mono, monospace', background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                  *3D Hansen In-Silico Model
                </span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                3D Hansen space (δd, δp, δh) coordinates confirming lipid matrix affinity matching that enables deep dermal penetration without synthetic chemical surfactants.
              </p>
            </div>

            {/* Figure 3 */}
            <div style={{ background: '#020617', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ position: 'relative', width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', background: '#FFFFFF' }}>
                <Image
                  src="/media/ayush-transdermal-flux.png"
                  alt="Transdermal Flux Comparison"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F0D060', margin: 0 }}>
                  Fig 3: Comparative Transdermal Flux Across Epidermis
                </h3>
                <span style={{ fontSize: '0.68rem', fontFamily: 'Space Mono, monospace', background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                  *In-Vitro Empirical Validation
                </span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                Diffusion coefficient benchmarks showing processed classical oil vehicles outperform raw isolated actives by 3.8x in penetrating the stratum corneum barrier.
              </p>
            </div>

            {/* Figure 4 */}
            <div style={{ background: '#020617', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ position: 'relative', width: '100%', height: '280px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', background: '#FFFFFF' }}>
                <Image
                  src="/media/ayush-synovial-clearance.png"
                  alt="Synovial Clearance Sensitivity"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F0D060', margin: 0 }}>
                  Fig 4: Clearance Sensitivity &amp; Receptor Binding Half-Life
                </h3>
                <span style={{ fontSize: '0.68rem', fontFamily: 'Space Mono, monospace', background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                  *Sensitivity Simulation
                </span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                Sensitivity analysis indicating prolonged localized anti-inflammatory binding in inflamed joint capsules with minimal systemic blood clearance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#B45309' }}>
              Computational Biophysics Pipeline
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Rigorous laboratory validation of classical Ayurveda.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Our Computational Biophysics Directorate, led in India by Managing Director Sree Balaji Sampath and Lead Researcher Theenesan VK, validates centuries of Shastric knowledge with modern molecular kinetics.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧬</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Transdermal Dermal PBPK Simulation
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Physiologically-based pharmacokinetic modeling tracking the micro-absorption of sesquiterpenes and active botanical phytocompounds across human skin lipid layers.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🧪</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Hansen Solubility Parameter Matching
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Mathematical matching of dispersion, polarity, and hydrogen-bonding parameters (δd, δp, δh) to explain why specific herbal lipid bases penetrate deep into musculoskeletal joints.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🦴</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Bovine Biomaterials &amp; Collagen Scaffolds
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Research into biological scaffold matrices for deep tissue regeneration, combining ethical indigenous material sourcing with advanced regenerative biophysics.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Bottom CTA ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Bring global scientific validation to your formulations.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Librae collaborates with pharmaceutical manufacturers and Ayurvedic institutions on pre-clinical computational dossiers, patent filings, and clinical trial design.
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
              Discuss Formulation Research
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
