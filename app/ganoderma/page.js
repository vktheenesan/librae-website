import Link from 'next/link';
import UpgradedGanodermaPlantationDemo from '@/components/Interactive/UpgradedGanodermaPlantationDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'Dr. Ganoderma | Multispectral Basal Stem Rot Early Detection',
  description:
    'Understand the risks you cannot yet see from the ground. Satellite and drone multispectral AI detecting Ganoderma boninense up to 12 months before visual crown collapse.',
  keywords: [
    'Ganoderma boninense detection',
    'Basal Stem Rot early detection Malaysia',
    'oil palm disease satellite AI',
    'MPOB Ganoderma management',
    'hyperspectral red-edge vegetation index',
    'Dr. Ganoderma Librae',
    'precision plantation pathology',
  ],
  alternates: {
    canonical: 'https://librae.work/ganoderma',
  },
  openGraph: {
    title: 'Dr. Ganoderma | Understand the risks you cannot yet see from the ground.',
    description:
      'Early detection of Ganoderma boninense fungal infection in oil palms up to 12 months before visual frond collapse.',
    url: 'https://librae.work/ganoderma',
    type: 'website',
  },
};

export default function GanodermaPage() {
  const ganodermaSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://librae.work/ganoderma#software',
    name: 'Dr. Ganoderma',
    alternateName: 'Dr. Ganoderma Precision Pathology Platform',
    applicationCategory: 'AgriculturalApplication',
    operatingSystem: 'Web Portal (drganoderma.librae.work), GIS Desktop Integration',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Concession Proof of Concept & Commercial Plantation Trial',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Hyperspectral and red-edge satellite/drone artificial intelligence platform detecting Basal Stem Rot (Ganoderma boninense) in oil palms up to 12 months before visual crown collapse.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Agricultural Intelligence', url: '/research/agricultural' },
    { name: 'Dr. Ganoderma', url: '/ganoderma' },
  ];

  const ganodermaFaqs = [
    {
      question: 'How does Dr. Ganoderma detect Basal Stem Rot before symptoms appear on the trunk?',
      answer:
        'When Ganoderma boninense infects the root system, it disrupts internal water uptake and cellular chlorophyll efficiency months before fungal conks emerge. Dr. Ganoderma monitors Sentinel-2 and drone red-edge wavelengths (705nm and 740nm), detecting subtle biophysical stress signatures invisible to human ground scouts.',
    },
    {
      question: 'Is Dr. Ganoderma aligned with Malaysian Palm Oil Board (MPOB) pathology protocols?',
      answer:
        'Yes. The diagnostic thresholds and sanitation recommendations are engineered in close alignment with MPOB pathology priorities, supporting isolation trenching, sanitation, and targeted biological treatment regimens.',
    },
    {
      question: 'What spatial resolution is required for tree-by-tree detection?',
      answer:
        'Regional concession risk heatmaps operate at 10m Sentinel-2 resolution, while high-confidence individual tree diagnostics utilize calibrated multispectral drone orthomosaics with sub-5cm ground sampling distance.',
    },
    {
      question: 'How do estate managers access diagnostic reports?',
      answer:
        'Agronomists and managers log into drganoderma.librae.work to view interactive block maps, export GPS coordinate shapefiles for field crews, and generate yield risk forecasts.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ganodermaSchema) }}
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

        {/* Persuasive Mimetic Desire Headline */}
        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '960px',
        }}>
          Understand the risks you cannot yet see from the ground.
        </h1>

        <p style={{
          fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
          color: '#34D399',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Early detection for Ganoderma boninense up to 12 months before visual crown collapse.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          By the time Basal Stem Rot is visible from the ground, more than half of the palm&apos;s internal vascular system is irreversibly compromised. Dr. Ganoderma delivers sub-meter multispectral red-edge diagnostics directly to plantation agronomists, pinpointing infected root collars before disease spreads across neighboring blocks.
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

      {/* ── 3. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Dr. Ganoderma"
        whatIsIt="Dr. Ganoderma is a predictive agronomic AI platform that detects Basal Stem Rot (BSR) in oil palm estates up to 12 months before visual symptoms appear."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Basal Stem Rot caused by Ganoderma boninense causes over $500 million in annual losses across Southeast Asia. Ground scouting only discovers infected trees when it is too late to save them."
        howItWorks="Dr. Ganoderma evaluates satellite red-edge reflectance bands (705nm/740nm) and drone multispectral data to calculate sub-surface vascular stress, indexing every palm with GPS coordinates."
        whoNeedsIt="Commercial oil palm plantation companies, smallholder cooperatives, agronomic consultants, and sovereign agricultural boards."
        commercialBenefits={[
          'Detects fungal root infection up to 12 months before canopy collapse, allowing effective sanitation trenching.',
          'Preserves 15-to-20 year peak yield cycles on mature plantation blocks.',
          'Eliminates manual scouting guesswork with GPS-tagged mobile mapping.',
          'Full technical alignment with MPOB pathology priorities.',
        ]}
        whatMakesItDifferent="Unlike standard NDVI visual greenness monitoring, Dr. Ganoderma leverages dedicated red-edge and cellular water indices calibrated specifically for tropical monoculture palms."
        currentReadiness="Commercial Platform Active. Available via drganoderma.librae.work."
        howToEngage="Log in to drganoderma.librae.work or request an enterprise block assessment."
        contactHref="/contact"
      />

      {/* ── 4. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#059669' }}>
              The Agricultural Crisis
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              A $500M annual fungal threat across Southeast Asia.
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

      {/* ── 5. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about Dr. Ganoderma"
        faqs={ganodermaFaqs}
      />

      {/* ── 6. Commercial Call to Action ── */}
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
            <Link
              href="/research/publications/hyperspectral-red-edge-ganoderma-detection"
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
              Read Technical Paper →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
