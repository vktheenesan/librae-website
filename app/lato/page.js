import Link from 'next/link';
import UpgradedLatoIntelligenceDemo from '@/components/Interactive/UpgradedLatoIntelligenceDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';

export const metadata = {
  title: 'LATO | Automated Cyber Intelligence & Attack Surface Reconnaissance',
  description: 'Find digital security weaknesses before attackers do. Automated threat intelligence and perimeter protection.',
};

export default function LatoPage() {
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
          background: 'rgba(56, 189, 248, 0.1)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          color: '#38BDF8',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          LATO · Cyber Intelligence
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '900px',
        }}>
          Find security leaks before attackers do.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '720px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          LATO continuously scans the internet and the dark web to find exposed passwords, open company servers, and forgotten entry points. It alerts your team immediately so problems can be fixed before harm occurs.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href="https://lato.librae.work"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#38BDF8',
              color: '#020611',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Launch LATO Portal (lato.librae.work) ↗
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
            Request Private Briefing
          </Link>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Experience ── */}
      <CinematicVisualHero
        imageSrc="/media/lato-threat-observatory.png"
        altText="LATO Cyber Threat Command Center"
        badgeText="LATO · CYBER OBSERVATORY"
        telemetryText="PACKET INTERDICTION: ACTIVE · 0.04ms"
        motionType="lato"
        caption="Autonomous attack surface reconnaissance: LATO continuously monitors dark web repositories, exposed DNS perimeters, and compromised credentials before adversaries strike."
      />

      {/* ── 2. Interactive Demonstration ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <UpgradedLatoIntelligenceDemo />
      </section>

      {/* ── 3. Ivory Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#0284C7' }}>
              Why It Matters
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Companies don&apos;t get hacked through magic. They get hacked through forgotten doors.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Most serious cyber incidents occur because a former employee left a test server active, an intern shared credentials on a public forum, or a supplier misconfigured a cloud storage folder.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Zero-Intrusion Reconnaissance
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                LATO never attacks or injects dangerous payloads into your networks. It observes your organization exactly as a real adversary sees it from the outside.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Dark Web Intelligence
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Automated scrapers monitor underground forums, paste sites, and encrypted channels for stolen employee emails, leaked VPN keys, and corporate trade secrets.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Clear Action Steps
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Instead of hundreds of pages of confusing security jargon, LATO gives your IT team clear, step-by-step instructions on what to close immediately.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. Commercial Engagement Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Protect your organization with LATO.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Enterprise subscriptions and sovereign agency deployments are customized to your domain perimeter and compliance requirements.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#38BDF8',
                color: '#020611',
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
              href="mailto:theenesanvk@librae.work?subject=LATO%20Enterprise%20Evaluation"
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
