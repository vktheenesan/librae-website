import Link from 'next/link';
import MerkleVisualizer from '@/components/Blockchain/MerkleVisualizer';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'TARA | Sovereign Cryptographic Proof & Immutable Settlement',
  description:
    "Your business crosses borders. Why shouldn't your financial infrastructure? Mathematical certainty, sensory trade milestone verification, and immutable auditing for global commerce.",
  keywords: [
    'sovereign cryptographic proof',
    'cross-border trade settlement',
    'immutable Merkle ledger',
    'zero knowledge verification trade',
    'smart contract sensory verification',
    'TARA Librae',
    'decentralized trade finance',
  ],
  alternates: {
    canonical: 'https://librae.work/tara',
  },
  openGraph: {
    title: "Librae TARA | Your business crosses borders. Why shouldn't your financial infrastructure?",
    description:
      'Cryptographic settlement and sensory trade verification replacing paper bills of lading with non-repudiable mathematical truth.',
    url: 'https://librae.work/tara',
    type: 'website',
  },
};

export default function TaraPage() {
  const taraSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://librae.work/tara#software',
    name: 'Librae TARA',
    alternateName: 'TARA Cryptographic Settlement Protocol',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Cross-Platform Node, EVM, Substrate, REST API',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Institutional Deployment & Custom Rail Integration',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Sovereign cryptographic settlement protocol linking sensory observation (satellite, IoT, radar) with atomic multi-party escrow release and zero-knowledge privacy.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Infrastructure', url: '/intelligence-overview' },
    { name: 'TARA (Cryptographic Settlement)', url: '/tara' },
  ];

  const taraFaqs = [
    {
      question: 'How does TARA verify real-world trade events without trusting human sign-offs?',
      answer:
        'TARA integrates directly with physical sensory telemetry—such as CAHAYA satellite ship berth tracking, IoT cold-chain tamper monitors, and automated port gate scans. These data points are cryptographically signed at the sensor and hashed into a Merkle root, triggering escrow releases only when physical milestones are mathematically verified.',
    },
    {
      question: 'Does TARA expose commercial prices or counterparty identities?',
      answer:
        'No. TARA uses Zero-Knowledge (ZK) proofs. Counterparties can verify that an invoice is paid, customs clearance is certified, and cargo is received without revealing contract values, margins, or supplier names to competitors or public blockchains.',
    },
    {
      question: 'Can TARA integrate with existing banking settlement rails like SWIFT or RTGS?',
      answer:
        'Yes. TARA functions as a trust and verification layer above existing fiat payment systems, generating cryptographic condition receipts that trigger API calls into ISO 20022 banking rails or central bank digital currencies (CBDCs).',
    },
    {
      question: 'How does TARA prevent data tampering or retroactive revisions?',
      answer:
        'Records are secured via SHA-256 Merkle trees anchored across distributed validator sets. Altering even one byte in a transaction invalidates the entire mathematical tree, making unilateral revisions cryptographically impossible.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(taraSchema) }}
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

        {/* Persuasive Mimetic Desire Headline */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '960px',
        }}>
          Your business crosses borders. Why shouldn&apos;t your financial infrastructure?
        </h1>

        <p style={{
          fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
          color: '#C084FC',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Sovereign cryptographic settlement linking sensory truth with atomic fund release.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          Cross-border trade remains paralyzed by paper bills of lading, multi-day bank delays, and counterparty default risk. TARA bridges physical earth telemetry—satellite berth confirmations, automated port scans, and sensor logs—with cryptographic smart contracts, releasing capital the exact second milestones are physically achieved.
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

      {/* ── 3. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Librae TARA"
        whatIsIt="TARA is a sovereign cryptographic settlement and audit protocol that binds real-world sensory verification with automated financial execution."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="International trade is vulnerable to fraudulent paper bills of lading, double-financing scams, and prolonged escrow lockups that strangle corporate working capital."
        howItWorks="TARA collects verifiable IoT and satellite telemetry (e.g. vessel arrival, container temperature, customs seal integrity), builds SHA-256 Merkle trees, and executes atomic smart contract escrow release."
        whoNeedsIt="Trade finance banks, maritime shipping consortia, commodity exporters, sovereign port authorities, and customs registries."
        commercialBenefits={[
          'Accelerates trade finance settlement from weeks to sub-second finality upon delivery.',
          'Eliminates duplicate invoicing and fraudulent paper documentation via cryptographic non-repudiation.',
          'Preserves competitive privacy using zero-knowledge transaction validity proofs.',
          'Compatible with ISO 20022 banking APIs and institutional escrow rails.',
        ]}
        whatMakesItDifferent="Unlike speculative crypto tokens or closed private ledgers, TARA anchors cryptographic contracts directly to physical, sensory verification of real-world assets."
        currentReadiness="Institutional Sandbox & Cryptographic Pilot Testing."
        howToEngage="Contact the systems architecture team to review technical integration and smart contract sandbox access."
        contactHref="/contact"
      />

      {/* ── 4. Editorial Content Section ── */}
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

      {/* ── 5. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about TARA"
        faqs={taraFaqs}
      />

      {/* ── 6. Commercial Call to Action ── */}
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
