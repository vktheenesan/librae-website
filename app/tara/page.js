import Link from 'next/link';
import MerkleVisualizer from '@/components/Blockchain/MerkleVisualizer';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';

export const metadata = {
  title: 'TARA | Sovereign Cryptographic Proof & Immutable Settlement',
  description: 'Proof that cannot be altered or rewritten. Mathematical certainty and immutable auditing for global contracts and finance.',
};

export default function TaraPage() {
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
          background: 'rgba(168, 85, 247, 0.1)',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          color: '#C084FC',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          TARA · Cryptographic Infrastructure
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '900px',
        }}>
          Proof that cannot be altered or rewritten.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          TARA creates permanent mathematical proofs for trade finance, land registry, and carbon credits. Once sealed, no administrator, court, or hacker can ever tamper with or forge the record.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/contact"
            style={{
              background: '#A855F7',
              color: '#FFFFFF',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Deploy TARA Network
          </Link>
          <a
            href="mailto:theenesanvk@librae.work?subject=TARA%20Settlement%20Inquiry"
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
            Request Institutional Briefing
          </a>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/tara-coastal-drone.jpg"
        altText="TARA Coastal Drone and Cryptographic Settlement Network"
        badgeText="TARA · MARITIME & CRYPTOGRAPHIC TELEMETRY"
        telemetryText="MERKLE PROOF: ZERO-KNOWLEDGE SEALED · ALL-WEATHER"
        motionType="tara"
        caption="Sovereign border, coastal, and trade auditing: TARA binds coastal patrol radar telemetry and shipping bills of lading into permanent zero-knowledge cryptographic proofs."
      />

      {/* ── 2. Interactive Demonstration ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <MerkleVisualizer />
      </section>

      {/* ── 3. Ivory Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#7E22CE' }}>
              Institutional Integrity
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Trust should come from mathematics, not human promises.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Billions of dollars are lost every year to double-invoicing, counterfeit land titles, and disputed supply chain shipments. TARA replaces paper signatures with mathematical immutability.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📜</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Zero Knowledge Verification
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Prove that an invoice was paid, a shipment arrived, or a compliance audit passed without revealing confidential prices or customer names.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🏛️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Sovereign Registry Integration
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Designed for central bank settlement rails, land registry departments, and port customs agencies requiring legal non-repudiation.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Sub-Second Finality
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Unlike wasteful proof-of-work blockchains, TARA generates instant mathematical proofs with negligible computational overhead.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Commercial Engagement Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Bring absolute certainty to your transactions.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Speak directly with our cryptographic architecture team to evaluate enterprise and sovereign settlement pilot frameworks.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#A855F7',
                color: '#FFFFFF',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Request Commercial Evaluation
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=TARA%20Private%20Briefing"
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
              Email Executive Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
