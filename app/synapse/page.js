import Link from 'next/link';
import UpgradedSynapseDroneDemo from '@/components/Interactive/UpgradedSynapseDroneDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'Librae Synapse | Autonomous Swarm Coordination & Mesh Telemetry',
  description:
    'Imagine machines working together as one intelligence. Librae Synapse enables decentralized autonomous drone and robotics swarms without radio towers or central servers.',
  keywords: [
    'autonomous drone swarm Malaysia',
    'mesh network telemetry',
    'decentralized swarm robotics',
    'GPS-denied swarm coordination',
    'PX4 ArduPilot swarm AI',
    'Librae Synapse',
    'autonomous UAV fleet',
  ],
  alternates: {
    canonical: 'https://librae.work/synapse',
  },
  openGraph: {
    title: 'Librae Synapse | Imagine machines working together as one intelligence.',
    description:
      'Decentralized drone swarm intelligence operating with peer-to-peer spatial consensus even when satellite signals and cellular towers fail.',
    url: 'https://librae.work/synapse',
    type: 'website',
  },
};

export default function SynapsePage() {
  const synapseSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://librae.work/synapse#software',
    name: 'Librae Synapse',
    alternateName: 'Synapse Swarm Mesh Protocol',
    applicationCategory: 'RoboticsApplication',
    operatingSystem: 'Embedded Linux, ROS2, PX4, ArduPilot Autopilots',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Fleet Licensing & Custom Swarm Autopilot Integration',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Decentralized peer-to-peer swarm intelligence protocol allowing autonomous drone and robotics fleets to coordinate spatial formations and search grids without central radio towers or GPS.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Intelligence', url: '/intelligence-overview' },
    { name: 'Synapse (Swarm Intelligence)', url: '/synapse' },
  ];

  const synapseFaqs = [
    {
      question: 'How do drones coordinate in Synapse without a central base station?',
      answer:
        'Synapse uses a lightweight peer-to-peer mesh consensus protocol. Instead of transmitting heavy raw sensor feeds to a central computer, each drone broadcasts compact 3D spatial intent tokens to its immediate neighbors. The swarm reaches mathematical spatial consensus dynamically.',
    },
    {
      question: 'What happens if several drones in the swarm are lost or shot down?',
      answer:
        'Synapse is self-healing. Because there is no central master node, the loss of up to 60% of fleet nodes causes the remaining units to automatically reform and re-partition the remaining search grid without human intervention.',
    },
    {
      question: 'What autopilots and flight software does Synapse support?',
      answer:
        'Synapse connects seamlessly with standard commercial and open-source autopilots including PX4, ArduPilot, and ROS2 via MAVLink and micro-XRCE-DDS.',
    },
    {
      question: 'Can Synapse operate across mixed robot types (ground rovers + aerial drones)?',
      answer:
        'Yes. Synapse treats all units as heterogeneous agents in a unified Lie algebra coordinate manifold, allowing ground rovers, fixed-wing survey planes, and multi-rotor quadcopters to collaborate on complex tasks.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(synapseSchema) }}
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
          color: '#10B981',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          Librae Synapse · Swarm Intelligence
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
          Imagine machines working together as one intelligence.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#34D399',
          fontWeight: 600,
          maxWidth: '740px',
          margin: '0 auto 1rem',
          lineHeight: 1.5,
        }}>
          Drones that think together without central towers or fragile radio relays.
        </p>

        <p style={{
          fontSize: '1.05rem',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.7,
        }}>
          When autonomous fleets lose GPS or face electronic interference, central coordination collapses. Librae Synapse enables heterogeneous drones and robots to synchronize spatially, share live telemetry, and execute unified search or agricultural missions through decentralized peer-to-peer consensus.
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
            Deploy Swarm Architecture
          </Link>
          <a
            href="#interactive-demo"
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
            View Live Swarm Telemetry ↓
          </a>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/synapse-drone-swarm.jpg"
        altText="Synapse Autonomous Swarm Coordination"
        badgeText="SYNAPSE · SWARM CONSENSUS"
        telemetryText="FORMATION: V-VECTOR · NODES: 8 · PACKET LOSS: 0.00%"
        motionType="synapse"
        caption="Peer-to-peer spatial synchronization: Synapse drones coordinate flight vectors and survey grids without central ground towers or cloud communication."
      />

      {/* ── 2. Interactive Demonstration ── */}
      <section id="interactive-demo" style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <UpgradedSynapseDroneDemo />
      </section>

      {/* ── 3. 9-Point Executive AEO Block ── */}
      <ProductAEOBlock
        productName="Librae Synapse"
        whatIsIt="Librae Synapse is a decentralized peer-to-peer swarm intelligence and coordination protocol designed for autonomous drone fleets and mobile ground robotics."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Traditional drone swarms rely on fragile central radio towers or cloud dispatchers. If the central connection is jammed or terrain blocks the signal, the entire fleet stops or crashes."
        howItWorks="Synapse replaces central control with ad-hoc mesh networking and spatial consensus algorithms. Nodes share short intent tokens and solve dynamic collision and formation geometry locally."
        whoNeedsIt="Large agricultural plantations, defense and tactical reconnaissance units, search and rescue services, and infrastructure surveying teams."
        commercialBenefits={[
          'Eliminates need for multimillion-dollar field cellular infrastructure or mobile command vehicles.',
          'Self-healing network ensures continuous mission completion even if multiple drones drop offline.',
          'Cuts radio transmission noise by up to 78%, reducing electronic signature and interference.',
          'Seamless integration with standard PX4, ArduPilot, and ROS2 autopilots.',
        ]}
        whatMakesItDifferent="Unlike centralized ground-control software, Synapse has zero single point of failure and executes dynamic formation geometry directly across decentralized edge nodes."
        currentReadiness="Field Simulation & Benchtop Tested. Autopilot bridge ready."
        howToEngage="Contact Librae AI Labs to arrange a hardware-in-the-loop (HIL) simulation test or commercial swarm pilot."
        contactHref="/contact"
      />

      {/* ── 4. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#059669' }}>
              Autonomous Operations
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Why individual drones struggle, and why swarms win.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Today, managing twenty drones requires twenty human operators or a fragile radio tower. When terrain blocks the signal, operations stop. Synapse changes this fundamentally.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>📡</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                78% Less Radio Noise
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Instead of blasting raw high-bandwidth video back to a distant station, drones compress and share concise spatial intent tokens with each other locally.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌲</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Zero Infrastructure Required
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Deploy across remote palm plantations, deep jungle valleys, or offshore platforms with zero cellular towers or satellite terminals.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🔄</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Self-Healing Formations
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                If one drone experiences mechanical failure or returns home to charge, the remaining swarm automatically adjusts its flight paths to cover the gap.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. FAQ Accordion ── */}
      <FAQAccordion
        title="Frequently Answered Questions about Synapse"
        faqs={synapseFaqs}
      />

      {/* ── 6. Commercial Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Bring swarm autonomy to your fleet.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Synapse software bridges directly with standard autopilot hardware (PX4, ArduPilot, ROS2) for commercial agriculture, surveying, and defense.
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
              Request Commercial Partnership
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=Synapse%20Commercial%20Evaluation"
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
              Contact Engineering Lead
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
