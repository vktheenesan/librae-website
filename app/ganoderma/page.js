import Link from 'next/link';
import UpgradedGanodermaPlantationDemo from '@/components/Interactive/UpgradedGanodermaPlantationDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';

export const metadata = {
  title: 'Dr. Ganoderma | Multispectral Basal Stem Rot Early Detection',
  description: 'Saving palm plantations before it is too late. Satellite and drone multispectral AI detecting Ganoderma boninense up to 12 months early.',
};

export default function GanodermaPage() {
  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── 1. Hero Section (First Screen Rule: Memorable headline + max 2 short sentences) ── */}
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
          Dr. Ganoderma · Agricultural Intelligence
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          Saving palm plantations before it is too late.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          Basal Stem Rot quietly destroys oil palms from the inside out, remaining invisible until the canopy suddenly collapses. Developed in close alignment with Malaysian Palm Oil Board (MPOB) pathology priorities, Dr. Ganoderma uses satellite red-edge light to detect fungal stress up to 12 months early, allowing planters to protect neighboring healthy trees.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://drganoderma.librae.work"
            target="_blank"
            rel="noopener noreferrer"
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
            Launch Operating Portal (drganoderma.librae.work) ↗
          </a>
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
            Schedule Plantation Assessment
          </Link>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/dr-ganoderma-palm.jpg"
        altText="Dr. Ganoderma Hyperspectral Palm Plantation Scanning"
        badgeText="DR. GANODERMA · HYPERSPECTRAL DIAGNOSTICS"
        telemetryText="EARLY DETECTION: 12 MONTHS · RED-EDGE NDVI"
        motionType="ganoderma"
        caption="Protecting Southeast Asian agriculture: Dr. Ganoderma isolates Basal Stem Rot (BSR) fungal infections up to 12 months before canopy visual collapse, preventing concession-wide devastation."
      />

      {/* ── 2. Interactive Demonstration ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <UpgradedGanodermaPlantationDemo />
      </section>

      {/* ── 3. Ivory Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#059669' }}>
              The Agricultural Crisis
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              A \$500M annual fungal threat across Southeast Asia.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              *Ganoderma boninense* spreads invisibly through underground root contact. By the time human ground scouts see white fruiting brackets on the trunk, up to 50% of internal tissues are dead and adjacent palms are already infected.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛰️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Multi-Spectral Red-Edge AI
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Calibrated algorithms isolate subtle water-absorption and cellular chlorophyll decline in fronds, identifying internal stress long before human eye detection.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📍</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Tree-by-Tree GPS Mapping
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Every single palm is indexed with sub-meter spatial accuracy, giving estate managers exact coordinates for sanitation trenching and bio-fungicide injection.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📈</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Estate Yield Preservation
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Halting fungal spread preserves mature 15–20 year yield curves and prevents premature replanting costs across commercial plantation blocks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Commercial Engagement Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Protect your estate with Dr. Ganoderma.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Commercial estate subscriptions and sovereign forestry evaluations are available for plantations across Malaysia, Indonesia, and Southeast Asia.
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
              Request Commercial Plantation Pilot
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=Dr.%20Ganoderma%20Commercial%20Inquiry"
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
              Contact Agronomy Lead
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
