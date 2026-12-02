import Link from 'next/link';
import UpgradedBatteryLayersDemo from '@/components/Interactive/UpgradedBatteryLayersDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'Librae Energy | Non-Flammable Solid-State Battery Research & Grid Storage',
  description:
    "Tomorrow's energy breakthroughs begin with better questions today. Librae Energy investigates computational solid-state electrolyte screening and non-flammable mineral batteries.",
  keywords: [
    'solid-state battery research Malaysia',
    'computational battery chemistry',
    'non-flammable grid storage',
    'zero cobalt battery architecture',
    'dendrite suppression simulation',
    'Librae Energy',
    'solid electrolyte ion transport',
  ],
  alternates: {
    canonical: 'https://librae.work/energy',
  },
  openGraph: {
    title: "Librae Energy | Tomorrow's energy breakthroughs begin with better questions today.",
    description:
      'In-silico solid-state battery chemistry screening and earth-abundant electrolyte simulation for high-density stationary energy storage.',
    url: 'https://librae.work/energy',
    type: 'website',
  },
};

export default function EnergyPage() {
  const energySchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': 'https://librae.work/energy#article',
    headline: "Tomorrow's energy breakthroughs begin with better questions today.",
    name: 'Librae Energy Solid-State Computational Chemistry Division',
    author: {
      '@type': 'Person',
      name: 'Theenesan VK Kunjaayappan',
      jobTitle: 'Founder & System Architect',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Computational modeling and atomistic simulation of earth-abundant solid-state battery electrolytes, ion diffusion pathways, and dendrite-suppression kinetics.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Research', url: '/intelligence-overview' },
    { name: 'Librae Energy', url: '/energy' },
  ];

  const energyFaqs = [
    {
      question: 'Is Librae Energy currently manufacturing commercial physical battery packs?',
      answer:
        'No. Librae Energy operates as a computational energy physics and molecular simulation division. Our computational chemistry models screen novel crystalline electrolyte compounds and simulate lithium/sodium dendrite kinetics in-silico, collaborating with university laboratories and industrial cell manufacturers for benchtop synthesis.',
    },
    {
      question: 'Why does Librae prioritize zero-cobalt and earth-abundant minerals?',
      answer:
        'Cobalt extraction entails severe geopolitical vulnerability, supply chain volatility, and human rights concerns. Earth-abundant mineral matrices (such as iron phosphates, silicates, and sodium compounds) ensure sovereign supply chains and lower materials cost for massive grid-scale deployment.',
    },
    {
      question: 'What makes solid-state electrolytes safer than conventional lithium-ion batteries?',
      answer:
        'Conventional lithium-ion batteries use volatile, organic liquid electrolytes that can catch fire or explode during thermal runaway or mechanical puncture. Solid-state ceramic and polymer electrolytes are completely non-flammable, enabling safer high-temperature operations.',
    },
    {
      question: 'How do computational simulations accelerate battery commercialization?',
      answer:
        'Synthesizing and testing a single novel electrolyte formulation in a wet lab can take months. Atomistic DFT and molecular dynamics simulations evaluate thousands of candidate crystal lattices per week, identifying the highest ion-conductivity structures before researchers enter the laboratory.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(energySchema) }}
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
          Librae Energy · Solid-State Chemistry Research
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
          Tomorrow&apos;s energy breakthroughs begin with better questions today.
        </h1>

        <p style={{
          fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
          color: '#34D399',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Computational energy physics accelerating solid-state electrolytes and grid storage chemistry.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          Today&apos;s green transition is constrained by flammable liquid electrolytes and scarce, fragile supply chains. Librae conducts computational materials research to model non-flammable, earth-abundant solid-state battery electrolytes—helping clean energy scale safely without geopolitical bottleneck or environmental catastrophe.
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
            Explore Energy Research Partnerships
          </Link>
          <a
            href="mailto:theenesanvk@librae.work?subject=Librae%20Energy%20Partnership"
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
        imageSrc="/media/librae-energy-facility.jpg"
        altText="Librae Solid-State Energy Research and Computational Chemistry Facility"
        badgeText="LIBRAE ENERGY · SOLID-STATE BATTERY RESEARCH"
        telemetryText="ZERO COBALT · NON-FLAMMABLE MINERAL FORMULATION"
        motionType="energy"
        caption="Computational energy breakthroughs: In-silico simulation of solid-state ceramic electrolytes accelerates the development of non-combustible grid storage."
      />

      {/* ── 2. Interactive Demonstration ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <UpgradedBatteryLayersDemo />
      </section>

      {/* ── 3. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Librae Energy"
        whatIsIt="Librae Energy is a computational energy physics and molecular simulation division developing in-silico models for solid-state battery electrolytes and non-flammable grid storage."
        whoDevelopedIt="Developed by the Energy & Materials Division of LIBRAE AI LABS SDN. BHD., led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Commercial lithium-ion batteries rely on flammable liquid electrolytes and scarce minerals like cobalt, creating severe fire hazards and precarious geopolitical supply chains."
        howItWorks="Librae applies quantum chemistry and atomistic lattice simulations to evaluate ion-diffusion coefficients, interface resistances, and dendrite-suppression boundaries in common earth minerals."
        whoNeedsIt="Grid storage operators, renewable energy developers, electric mobility manufacturers, and materials science research institutes."
        commercialBenefits={[
          'Simulates non-flammable solid-state electrolytes that completely eliminate thermal runaway.',
          'Eliminates dependency on conflict cobalt by focusing on abundant mineral matrices.',
          'Cuts laboratory discovery timelines from years to computational days.',
          'Collaborative IP licensing and research models for industrial battery manufacturers.',
        ]}
        whatMakesItDifferent="Unlike battery cell assemblers, Librae focuses purely on foundational computational screening and predictive molecular physics to discover novel formulations before costly wet-lab synthesis."
        currentReadiness="Research & Molecular Simulation Phase. In-silico models and academic collaboration."
        howToEngage="Contact the Energy Directorate to explore joint research programs and computational electrolyte screening."
        contactHref="/contact"
      />

      {/* ── 4. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#059669' }}>
              The Materials Dilemma
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Why batteries must move beyond liquid chemistry.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Today&apos;s lithium-ion batteries carry inherent fire hazards and degrade rapidly across deep charge cycles. Computational solid-state chemistry offers a non-combustible, long-life path forward for global clean energy.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🛡️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Zero Fire Risk
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Solid ceramic electrolytes cannot ignite, leak, or enter thermal runaway even under physical puncture or extreme temperature variations.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌍</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Zero Cobalt Architecture
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Simulating earth-abundant iron, silicon, and sodium matrices avoids human rights crises and price volatility inherent in artisanal mining.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔋</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Multi-Decade Grid Life
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Eliminating parasitic liquid electrolyte breakdown theoretically extends cycle life past 10,000 cycles for stationary municipal grid storage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about Librae Energy"
        faqs={energyFaqs}
      />

      {/* ── 6. Commercial Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Collaborate on clean energy breakthroughs.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Librae partners with institutional energy developers, academic laboratories, and materials research groups worldwide.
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
              Request Institutional Briefing
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=Librae%20Energy%20Collaboration"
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
              Contact Research Directorate
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
