import Image from 'next/image';
import Link from 'next/link';
import UpgradedLeiMachineDemo from '@/components/Interactive/UpgradedLeiMachineDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'LEI | 1.58-Bit Ternary Edge AI, Drone & Robotics Intelligence',
  description:
    'Give your machines the independence to think for themselves. LEI delivers sub-20µs ternary SIMD perception and 0.056s multi-modal drone sensor fusion on local edge silicon.',
  keywords: [
    'LEI', 'Librae Edge Intelligence', 'Ternary AI', '1.58-bit BitNet', '400MB Edge AI',
    'Drone AI', 'Robotics Edge AI', 'embedded sensor fusion', 'LiDAR SAR fusion',
    'SIMD edge kernel', 'CAAM CAD 6011', 'autonomous UAV swarm', 'edge computing Malaysia'
  ],
  alternates: {
    canonical: 'https://librae.work/lei',
  },
  openGraph: {
    title: 'Librae LEI | Give your machines the independence to think for themselves.',
    description:
      'Ultra-low-power 1.58-bit SIMD matrix perception kernel for autonomous drones and robotics. Sub-20µs kernel latency on local silicon.',
    url: 'https://librae.work/lei',
    type: 'website',
  },
};

const sensorMatrix = [
  { name: 'Copernicus Sentinel-1 / Onboard SAR', band: 'C-Band Synthetic Aperture Radar (SAR)', res: 'All-Weather Microwave', desc: 'Active microwave radar imaging that penetrates clouds, monsoon rains, and dense canopy to track surface boundary changes and slope shifts.' },
  { name: 'Copernicus Sentinel-2 / Multispectral', band: 'Multi-Spectral Optical (13 Bands)', res: '10m – 20m Resolution', desc: 'Measures chlorophyll absorption, NDWI moisture indices, and vegetative health cycles across large agricultural concessions.' },
  { name: 'Onboard 3D LiDAR Scanner', band: 'Time-of-Flight Laser Telemetry', res: 'Sub-Centimeter Point Clouds', desc: 'Real-time 3D structural voxelization for immediate obstacle avoidance, canopy height modeling, and terrain profile extraction.' },
  { name: 'Ultra-High Resolution RGB / Thermal', band: 'Panchromatic, 4K Optical & FLIR', res: 'Sub-Millimeter Pixel Detail', desc: 'Direct tasking and high-resolution drone orthomosaics for individual tree crowns, crack detection, and thermal inspection.' }
];

export default function LEIPage() {
  const leiSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://librae.work/lei#software',
    name: 'Librae LEI (Librae Edge Intelligence)',
    alternateName: 'LEI Ternary Edge Kernel',
    applicationCategory: 'RoboticsApplication',
    operatingSystem: 'Embedded Linux, ARM64, RISC-V, Bare-Metal NPU',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'OEM Evaluation Kit & Embedded C/Rust SDK Licensing',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Ultra-low-power 1.58-bit SIMD matrix perception kernel executing multi-modal sensor fusion (LiDAR, SAR, optical) in 0.056s on local silicon without cloud connectivity.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Intelligence', url: '/intelligence-overview' },
    { name: 'LEI (Edge Robotics Intelligence)', url: '/lei' },
  ];

  const leiFaqs = [
    {
      question: 'What is 1.58-bit ternary computing and why does it matter for drones?',
      answer:
        'Standard deep learning models use 16-bit or 32-bit floating-point numbers for neural weights, consuming excessive battery power and generating high heat. 1.58-bit ternary computing constrains weights to {-1, 0, +1}, replacing heavy floating-point multipliers with simple additions and subtractions. This reduces memory by 82% and allows drones to run complex perception locally without draining flight batteries.',
    },
    {
      question: 'Can LEI operate in GPS-denied or electronically jammed environments?',
      answer:
        'Yes. LEI is completely autonomous and air-gapped. It does not rely on GPS satellites, cellular towers, or cloud connections. Its spatial reasoning runs on local LiDAR, optical flow, and inertial sensors, allowing drones to navigate tunnels, dense jungles, and contested zones.',
    },
    {
      question: 'What hardware platforms support the LEI edge kernel?',
      answer:
        'LEI is engineered in pure C and Rust with custom SIMD intrinsics for ARM Cortex-A and Cortex-M cores, Apple Silicon, Raspberry Pi CM4, NVIDIA Jetson, and emerging RISC-V accelerators.',
    },
    {
      question: 'What is the memory footprint of the LEI perception engine?',
      answer:
        'The compiled LEI spatial runtime operates within a memory footprint under 400 MB of RAM, making it suitable for compact micro-UAVs and remote IoT field sensors.',
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(leiSchema) }}
      />

      {/* ──────── 1. HERO SECTION ──────── */}
      <section className="page-hero hero-bg grid-bg" style={{ paddingTop: '100px', paddingBottom: '70px', position: 'relative', textAlign: 'center' }}>
        <div className="glow-orb glow-orb-emerald" style={{ width: '500px', height: '500px', top: '-100px', left: '-100px', zIndex: 0 }} />
        <div className="glow-orb glow-orb-gold" style={{ width: '400px', height: '400px', bottom: '0', right: '-100px', zIndex: 0 }} />

        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            <Breadcrumbs items={breadcrumbs} />
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '100px', color: '#34d399', fontSize: '0.8rem', fontWeight: 700, marginBottom: '1.5rem', textTransform: 'uppercase' }}>
            🛸 LEI · EDGE ROBOTICS &amp; SILICON INTELLIGENCE
          </div>

          {/* Persuasive Mimetic Desire Headline */}
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-1px',
            margin: '0 auto 1.5rem',
            maxWidth: '960px',
          }}>
            Give your machines the independence to think for themselves.
          </h1>

          <p style={{
            fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
            color: '#34D399',
            fontWeight: 600,
            maxWidth: '740px',
            margin: '0 auto 1rem',
            lineHeight: 1.5,
          }}>
            More intelligence. Less power. Sub-20µs latency on local silicon.
          </p>

          <p style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.15rem)',
            color: '#94A3B8',
            maxWidth: '740px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}>
            Autonomous drones, ground robots, and field sensors cannot depend on cloud servers when signals fail or speed is critical. LEI embeds instant physical perception directly into edge silicon, executing multi-modal sensor fusion in 0.056 seconds while consuming a fraction of conventional battery power.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <a href="#interactive-demo" className="btn-primary" style={{ padding: '14px 28px' }}>
              Test Live Drone Telemetry ↓
            </a>
            <Link href="/contact" className="btn-secondary" style={{ padding: '14px 28px' }}>
              Request OEM Evaluation Unit
            </Link>
          </div>

          {/* ── 1B. Cinematic Visual Layer ── */}
          <CinematicVisualHero
            imageSrc="/media/lei-spatial-reasoning.jpg"
            altText="LEI Spatial Reasoning and Autonomous Navigation"
            badgeText="LEI · PHYSICAL REASONING"
            telemetryText="FUSION: LiDAR + SAR + OPTICAL · 0.056s"
            motionType="lei"
            caption="Local silicon spatial perception: LEI synthesizes 3D point clouds and multispectral bands at 20 frames per second using under 400MB of embedded RAM."
          />
        </div>
      </section>

      {/* ── 2. Interactive Drone Simulation ── */}
      <section id="interactive-demo" style={{ maxWidth: '1100px', margin: '0 auto 80px', padding: '0 1.5rem' }}>
        <UpgradedLeiMachineDemo />
      </section>

      {/* ── 3. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Librae LEI"
        whatIsIt="LEI (Librae Edge Intelligence) is an ultra-low-power embedded perception kernel that enables autonomous UAVs, robots, and IoT sensors to perform multi-modal sensor fusion offline."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Drones and field robotics suffer catastrophic mission failure when GPS signals are jammed, cellular connections drop, or cloud latency delays collision-avoidance decisions."
        howItWorks="LEI quantizes deep neural network weights to 1.58-bit ternary values {-1, 0, +1}, executing matrix math with low-power integer additions on ARM64 and RISC-V SIMD vector units in 0.0564 seconds."
        whoNeedsIt="Drone manufacturers, agricultural robotics operators, defense contractors, and industrial inspection teams operating in GPS-denied environments."
        commercialBenefits={[
          'Extends drone flight endurance by cutting onboard AI compute power consumption by up to 65%.',
          'Enables safe high-speed navigation without cellular connectivity or GPS dependence.',
          'Compact <400MB RAM footprint fits on low-cost micro-UAV hardware.',
          'Full compliance with CAAM CAD 6011 and international ISO 21384-3 UAS safety regulations.',
        ]}
        whatMakesItDifferent="Unlike standard edge AI models that require power-hungry GPUs, LEI replaces floating-point multiplications with ternary SIMD addition, delivering sub-20µs kernel latency."
        currentReadiness="Commercial Pilot / Field Tested. Evaluated on commercial drone platforms."
        howToEngage="Request an OEM evaluation unit or download the embedded C/Rust SDK dossier."
        contactHref="/contact"
      />

      {/* ── 4. Sensor Matrix Section ── */}
      <section style={{ padding: '80px 1.5rem', background: '#020611', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '2rem', textAlign: 'center' }}>
            Multi-Modal Sensor Matrix
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
            {sensorMatrix.map((s, idx) => (
              <div key={idx} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', padding: '1.5rem' }}>
                <div style={{ color: '#34d399', fontSize: '0.75rem', fontFamily: 'Space Mono, monospace', fontWeight: 700, marginBottom: '6px' }}>
                  {s.band}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '8px' }}>{s.name}</h3>
                <div style={{ fontSize: '0.8rem', color: '#D4AF37', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
                  {s.res}
                </div>
                <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.6, margin: 0 }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about LEI"
        faqs={leiFaqs}
      />

      {/* ── 6. Commercial Call to Action ── */}
      <section style={{ padding: '80px 1.5rem', background: 'rgba(16,185,129,0.03)', borderTop: '1px solid rgba(16,185,129,0.2)' }}>
        <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '3rem',
            flexWrap: 'wrap'
          }}>
            <div style={{ maxWidth: '650px' }}>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
                <span style={{ padding: '3px 10px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.4)', borderRadius: '100px', fontSize: '0.7rem', color: '#34d399', fontFamily: 'Space Mono, monospace', fontWeight: 700 }}>
                  CAAM CAD 6011 PART (I) &amp; (II)
                </span>
                <span style={{ padding: '3px 10px', background: 'rgba(212,175,55,0.15)', border: '1px solid rgba(212,175,55,0.4)', borderRadius: '100px', fontSize: '0.7rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', fontWeight: 700 }}>
                  ISO 21384-3 UAS STANDARDS
                </span>
              </div>
              <h3 style={{ fontSize: '1.8rem', color: '#F0F4FF', fontWeight: 800, marginBottom: '1rem' }}>
                Deploy Sovereign Edge AI to Your Drone or Robotic Fleet
              </h3>
              <p style={{ color: '#A0B0CC', fontSize: '0.92rem', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Access the LEI Embedded C/Rust SDK, pre-compiled ARM64 SIMD libraries, and empirical benchmark dossiers for immediate deployment into enterprise UAV operations and robotics sandboxes.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/contact"
                  className="btn-primary"
                  style={{ background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', color: '#000A1A', fontWeight: 800, padding: '12px 24px', fontSize: '0.88rem' }}
                >
                  ⚡ Request Hardware Evaluation Unit
                </Link>
                <Link
                  href="/research/publications/sub-20us-ternary-simd-drone-fusion"
                  className="btn-secondary"
                  style={{ borderColor: 'rgba(212,175,55,0.4)', color: '#D4AF37', padding: '12px 24px', fontSize: '0.88rem' }}
                >
                  Read Technical Paper →
                </Link>
              </div>
            </div>

            <div style={{
              background: 'rgba(0,10,26,0.8)',
              border: '1px solid rgba(212,175,55,0.2)',
              borderRadius: '12px',
              padding: '1.5rem 2rem',
              textAlign: 'center',
              minWidth: '240px'
            }}>
              <div style={{ fontSize: '0.72rem', color: '#8090b0', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', fontFamily: 'Space Mono, monospace' }}>
                OPERATING SPECIFICATION
              </div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#34d399', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
                &lt; 400 MB
              </div>
              <div style={{ fontSize: '0.8rem', color: '#CBD5E1', marginBottom: '12px' }}>
                RAM Footprint (Edge AI)
              </div>
              <div style={{ fontSize: '0.72rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace' }}>
                100% Zero-Egress Offline
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
