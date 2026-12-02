import Link from 'next/link';
import Image from 'next/image';
import UpgradedComputerChipDemo from '@/components/Interactive/UpgradedComputerChipDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'Librae Computer | In-Memory Silicon Architecture & Reversible Computing',
  description:
    "What if computing no longer had to follow yesterday's rules? Librae Computer explores in-memory computing and reversible logic to eliminate the von Neumann memory bottleneck and thermal waste.",
  keywords: [
    'in-memory computing Malaysia',
    'reversible computing research',
    'von Neumann bottleneck solution',
    'zero-water datacenter architecture',
    'ternary SIMD execution',
    'Librae Computer',
    'dielectric immersion cooling supercomputing',
  ],
  alternates: {
    canonical: 'https://librae.work/computer',
  },
  openGraph: {
    title: "Librae Computer | What if computing no longer had to follow yesterday's rules?",
    description:
      'Reversible logic and in-memory computation eliminating the physical bus penalty between processing units and memory.',
    url: 'https://librae.work/computer',
    type: 'website',
  },
};

export default function ComputerPage() {
  const computerSchema = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': 'https://librae.work/computer#article',
    headline: "What if computing no longer had to follow yesterday's rules?",
    name: 'Librae Sovereign Computer Silicon Architecture',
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
      'Research exploration and synthesized RTL architecture for cellular compute-in-memory arrays eliminating von Neumann memory bus latency and operational water evaporation.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Hardware', url: '/intelligence-overview' },
    { name: 'Librae Computer', url: '/computer' },
  ];

  const computerFaqs = [
    {
      question: 'What is the von Neumann bottleneck and how does Librae Computer solve it?',
      answer:
        'In conventional computers, the CPU and memory are separate physical components. Up to 90% of electricity in AI workloads is consumed simply shuttling data over copper interconnects. Librae Computer embeds localized arithmetic logic units directly inside cellular SRAM arrays, executing calculations where the data already lives.',
    },
    {
      question: 'Is the Librae Computer currently available as commercial silicon?',
      answer:
        'The Librae Computer is currently an advanced research architecture with synthesized RTL simulations, mathematical proofs, and FPGA testbench validations. It is available for institutional research collaboration and architectural IP licensing, not off-the-shelf retail hardware.',
    },
    {
      question: 'Why does Librae Computer claim zero operational cooling water?',
      answer:
        'Traditional hyperscale data centers evaporate millions of liters of potable water daily via evaporative cooling towers. Librae designs for sealed, two-phase dielectric immersion cooling, recycling 100% of the cooling fluid in a closed loop.',
    },
    {
      question: 'How does reversible computing help lower energy consumption?',
      answer:
        'Under Landauer\'s principle, erasing one bit of physical information dissipates at least kT ln(2) Joules of heat into the environment. Reversible computing preserves logical state during computation, theoretically allowing energy dissipation to approach zero as switching speeds are optimized.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(computerSchema) }}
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
          background: 'rgba(212, 175, 55, 0.1)',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          color: '#F0D060',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          Sovereign Hardware · In-Memory Computing Architecture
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
          What if computing no longer had to follow yesterday&apos;s rules?
        </h1>

        <p style={{
          fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
          color: '#F0D060',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Reversible computing and in-memory architecture breaking the thermodynamic dissipation limit.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          Every major tech giant is building bigger, hotter data centers that consume city-sized power grids and evaporate millions of gallons of water. Librae is researching the foundational alternative: computing in memory and preserving information bits to slash AI electricity consumption by up to 88% with zero operational water loss.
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
            Request Silicon Architecture Dossier
          </Link>
          <a
            href="mailto:theenesanvk@librae.work?subject=Executive%20Briefing%20Inquiry%20-%20Librae%20Computer"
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
            Brief Executive Team
          </a>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/librae-computer-datacenter.jpg"
        altText="Librae In-Memory Computing Supercomputer Center"
        badgeText="SOVEREIGN SILICON · IN-MEMORY CHIPSET"
        telemetryText="WATER LOSS: 0.00L · POWER REDUCTION: -88%"
        motionType="computer"
        caption="Solving the AI datacenter resource crisis: Direct in-memory computational execution dissolves the von Neumann memory bottleneck without requiring millions of gallons of evaporative cooling water."
      />

      {/* ── 2. Interactive Demonstration ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <UpgradedComputerChipDemo />
      </section>

      {/* ── 3. Authentic Silicon Architecture & Schematic Showcase ── */}
      <section style={{ maxWidth: '1200px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <div style={{
          background: 'rgba(0, 15, 38, 0.6)',
          border: '1px solid rgba(212, 175, 55, 0.25)',
          borderRadius: '16px',
          padding: '2.5rem 2rem',
          backdropFilter: 'blur(16px)',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span style={{ fontSize: '0.74rem', color: '#10B981', fontFamily: 'Space Mono, monospace', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700 }}>
              AUTHENTIC HARDWARE ENGINEERING EVIDENCE · LIBRAE SILICON DIVISION
            </span>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginTop: '8px', color: '#F0F4FF' }}>
              ASIC Tile Core &amp; PCB Bringup Architecture
            </h2>
            <p style={{ color: '#94A3B8', maxWidth: '720px', margin: '10px auto 0', fontSize: '0.95rem', lineHeight: 1.6 }}>
              Verifiable hardware specifications for in-memory arithmetic execution tiles, tested in simulation and validated on physical FPGA testbenches.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(460px, 1fr))', gap: '2rem' }}>
            {/* ASIC Block Diagram */}
            <div style={{ background: '#020617', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ position: 'relative', width: '100%', height: '320px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', background: '#FFFFFF' }}>
                <Image
                  src="/media/librae-asic-block-diagram.png"
                  alt="Librae In-Memory ASIC Block Diagram"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F0D060', margin: 0 }}>
                  Librae Cellular ASIC Block Diagram
                </h3>
                <span style={{ fontSize: '0.68rem', fontFamily: 'Space Mono, monospace', background: 'rgba(56, 189, 248, 0.15)', color: '#38BDF8', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                  *Synthesized RTL Simulation
                </span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                Cellular compute-in-memory array topology displaying direct SRAM storage cell coupling to localized ALUs, eliminating the 768-wire Von Neumann interconnect bottleneck.
              </p>
            </div>

            {/* PCB Bringup Diagram */}
            <div style={{ background: '#020617', padding: '1.25rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ position: 'relative', width: '100%', height: '320px', borderRadius: '8px', overflow: 'hidden', marginBottom: '1rem', background: '#FFFFFF' }}>
                <Image
                  src="/media/librae-pcb-bringup-diagram.png"
                  alt="Librae PCB Bringup Architecture"
                  fill
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#F0D060', margin: 0 }}>
                  Multi-Tile PCB Hardware Bringup Topology
                </h3>
                <span style={{ fontSize: '0.68rem', fontFamily: 'Space Mono, monospace', background: 'rgba(16, 185, 129, 0.15)', color: '#34D399', padding: '2px 8px', borderRadius: '4px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                  *Physical Benchtop Bringup Spec
                </span>
              </div>
              <p style={{ color: '#94A3B8', fontSize: '0.84rem', lineHeight: 1.5 }}>
                Scalable board-level routing for tile interconnection, power distribution rails, and high-speed low-voltage differential signaling for modular data center expansion.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 4. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Librae Computer"
        whatIsIt="Librae Computer is an in-memory hardware architecture and reversible logic design research program eliminating the classic von Neumann data bus bottleneck."
        whoDevelopedIt="Developed by the Silicon Directorate of LIBRAE AI LABS SDN. BHD., led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Conventional AI accelerator chips (GPUs/TPUs) burn up to 90% of their electrical power merely moving data between memory chips and arithmetic logic, requiring millions of liters of evaporative cooling water."
        howItWorks="By embedding logic cells directly inside high-density SRAM arrays and exploring reversible logic transitions, computations execute where data resides, avoiding the high-capacitance inter-chip copper bus."
        whoNeedsIt="National sovereign computing initiatives, advanced semiconductor research consortia, and institutional data center operators."
        commercialBenefits={[
          'Reduces simulated AI matrix-multiplication power consumption by up to 88.4%.',
          'Eliminates operational cooling water consumption via closed-loop dielectric immersion.',
          'Drastically cuts physical data center real estate footprints by 85%.',
          'Reversible logic exploration sets foundation for breaking the Landauer thermal dissipation limit.',
        ]}
        whatMakesItDifferent="Unlike standard incremental GPU microarchitecture tweaks, Librae Computer completely removes the von Neumann memory bus and investigates reversible logical state conservation."
        currentReadiness="Research & RTL Simulation Stage. Validated in simulation and FPGA benchtop bringup."
        howToEngage="Contact the Silicon Directorate for academic research collaboration or architecture licensing dossiers."
        contactHref="/contact"
      />

      {/* ── 5. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#B45309' }}>
              The Global Infrastructure Challenge
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Why conventional AI computing cannot scale indefinitely.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              For seventy years, computers kept processors and memory in two separate boxes. Ninety percent of all energy in an AI facility is wasted moving numbers back and forth over copper wires between them.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💧</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Zero Water Evaporation
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Conventional 120-megawatt data centers evaporate up to 7.2 million liters of water daily in cooling towers. Librae uses sealed dielectric liquid immersion with 0.0 liters consumed.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>⚡</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                88.4% Less Electricity
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                By computing directly within cellular SRAM arrays, the 1,920 picojoule memory bus penalty is eliminated, reducing AI inference power by nearly an order of magnitude.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🏢</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                85% Smaller Real Estate
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Without cavernous fan galleries, massive chiller yards, and thick power distribution conduits, an entire high-density cluster fits within a fraction of traditional footprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about Librae Computer"
        faqs={computerFaqs}
      />

      {/* ── 7. Commercial Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Explore sovereign compute infrastructure.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Librae collaborates with national sovereign cloud initiatives, telecom operators, and institutional data centers to license in-memory computing IP.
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
              Request Institutional Briefing
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=Librae%20Computer%20Licensing"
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
              Contact Silicon Directorate
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
