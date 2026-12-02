import Link from 'next/link';
import UpgradedLatoIntelligenceDemo from '@/components/Interactive/UpgradedLatoIntelligenceDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'LATO | Cyber Threat Observatory & Attack Surface Reconnaissance',
  description:
    'See the threats others have yet to recognize. LATO is Librae\'s cyber threat observatory continuously analyzing covert channels, leaked credentials, and external attack surfaces.',
  keywords: [
    'cyber threat intelligence Malaysia',
    'sovereign threat observatory',
    'advanced persistent threat detection',
    'graph theoretic network defense',
    'attack surface management',
    'LATO Librae',
    'dark web intelligence monitoring',
  ],
  alternates: {
    canonical: 'https://librae.work/lato',
  },
  openGraph: {
    title: 'Librae LATO | See the threats others have yet to recognize.',
    description:
      'Continuous cyber threat intelligence and external attack surface observatory for sovereign institutions and critical enterprises.',
    url: 'https://librae.work/lato',
    type: 'website',
  },
};

export default function LatoPage() {
  const latoSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://librae.work/lato#software',
    name: 'Librae LATO (Librae Advanced Threat Observatory)',
    alternateName: 'LATO Cyber Threat Observatory',
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Cloud SaaS / On-Premise Sovereign Appliance',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Sovereign Threat Assessment & Enterprise Proof of Concept',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Continuous graph-theoretic cyber threat observatory analyzing network topology, covert channels, external attack surfaces, and zero-day threat telemetry in real time.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Intelligence', url: '/intelligence-overview' },
    { name: 'LATO (Cyber Threat Observatory)', url: '/lato' },
  ];

  const latoFaqs = [
    {
      question: 'Is LATO an airspace radar system or an enterprise cyber platform?',
      answer:
        'LATO is Librae\'s dedicated Cyber Threat Observatory and digital attack surface reconnaissance platform. It is engineered to monitor enterprise networks, exposed server perimeters, and dark-web credential leakages. It is not an aerospace or airspace radar system.',
    },
    {
      question: 'Does LATO perform active penetration testing or intrusive attacks?',
      answer:
        'No. LATO operates using non-intrusive external observation and graph-theoretic topology analysis. It evaluates your organization\'s perimeter exactly as an external adversary views it, without injecting disruptive traffic or risking production downtime.',
    },
    {
      question: 'How quickly does LATO notify security teams of compromised credentials?',
      answer:
        'Telemetry scrapers and dark-web indexing bots process underground forums, paste sites, and threat actor channels in near real time. High-risk compromised credentials trigger instant alerts to your designated SOC team.',
    },
    {
      question: 'Can LATO be deployed on-premise within sovereign or air-gapped data centers?',
      answer:
        'Yes. In addition to our secure cloud portal at lato.librae.work, LATO can be deployed as an on-premise sovereign appliance with localized telemetry ingestion for defense and government ministries.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(latoSchema) }}
      />

      {/* ── 1. Hero Section ── */}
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
          background: 'rgba(56, 189, 248, 0.1)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          color: '#38BDF8',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          LATO · CYBER THREAT OBSERVATORY
        </div>

        {/* Persuasive Mimetic Desire Headline */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '960px',
        }}>
          See the threats others have yet to recognize.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#38BDF8',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Autonomous attack surface reconnaissance &amp; sovereign perimeter intelligence.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          LATO continuously monitors enterprise network topologies, covert channels, and emerging dark-web threat vectors. It maps stealthy lateral movement in real time so your defenders isolate vulnerabilities before adversaries act.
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

      {/* ── 3. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Librae LATO"
        whatIsIt="LATO (Librae Advanced Threat Observatory) is a continuous cyber threat intelligence and external attack surface management platform that identifies vulnerabilities and perimeter leakages."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Organizations suffer severe security breaches because of forgotten subdomains, misconfigured cloud storage, leaked employee credentials on the dark web, and unseen lateral network movement."
        howItWorks="LATO employs continuous graph-theoretic network reconnaissance and dark-web indexing bots to discover external assets, correlate exposure data, and score vulnerability risks."
        whoNeedsIt="Government ministries, telecommunications operators, financial institutions, and critical infrastructure organizations seeking comprehensive sovereign threat visibility."
        commercialBenefits={[
          'Reduces mean time to detect (MTTD) exposed credentials and forgotten internet-facing assets.',
          'Zero-impact passive observation with zero risk of operational disruption.',
          'Actionable executive remediation roadmaps replacing convoluted multi-thousand-page scan reports.',
          'Available as an air-gapped sovereign appliance or secure cloud SaaS (lato.librae.work).',
        ]}
        whatMakesItDifferent="Unlike intrusive vulnerability scanners that alert defenders after network breaches, LATO delivers non-invasive predictive visibility from the attacker's exterior perspective."
        currentReadiness="Commercial Deployment / Operational. Serving enterprise and institutional perimeters."
        howToEngage="Access the live portal at lato.librae.work or request an enterprise perimeter discovery assessment."
        contactHref="/contact"
      />

      {/* ── 4. Editorial Content Section ── */}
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

      {/* ── 5. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about LATO"
        faqs={latoFaqs}
      />

      {/* ── 6. Commercial Call to Action ── */}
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
