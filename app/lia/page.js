import Link from 'next/link';
import UpgradedLiaActionDemo from '@/components/Interactive/UpgradedLiaActionDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export const metadata = {
  title: 'LIA | Autonomous AI Execution Security & Deterministic Firewall',
  description:
    'Hardware-anchored deterministic execution firewall preventing autonomous AI agent rogue execution and prompt hijacking. The organizations that lead with AI should never lose control of it.',
  keywords: [
    'autonomous AI execution security',
    'AI agent firewall',
    'deterministic execution sandbox',
    'LLM guardrail software',
    'Bank Negara Malaysia RMiT compliance',
    'LIA Librae',
    'eBPF AI security',
  ],
  alternates: {
    canonical: 'https://librae.work/lia',
  },
  openGraph: {
    title: 'Librae LIA | The organizations that lead with AI should never lose control of it.',
    description:
      'Deterministic execution firewall intercepting unauthorized autonomous agent actions in sub-milliseconds before production APIs are touched.',
    url: 'https://librae.work/lia',
    type: 'website',
  },
};

export default function LIAPage() {
  const liaSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': 'https://librae.work/lia#software',
    name: 'Librae LIA (Librae Interdiction Architecture)',
    alternateName: 'LIA Immune Agency',
    applicationCategory: 'SecurityApplication',
    operatingSystem: 'Linux (eBPF), macOS, Windows, Bare-Metal Micro-Gateways',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
      description: 'Enterprise Proof of Concept & Security Sandbox Evaluation',
    },
    publisher: {
      '@type': 'Organization',
      name: 'LIBRAE AI LABS SDN. BHD.',
      url: 'https://librae.work',
    },
    description:
      'Hardware-anchored deterministic execution firewall that intercepts unauthorized autonomous agent actions before execution, enforcing Bank Negara Malaysia RMiT compliance and mathematical safety invariants.',
  };

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Sovereign Intelligence', url: '/intelligence-overview' },
    { name: 'LIA (AI Execution Security)', url: '/lia' },
  ];

  const liaFaqs = [
    {
      question: 'How is LIA different from OpenAI Guardrails, NeMo Guardrails, or prompt filters?',
      answer:
        'Standard guardrails are probabilistic: they use another LLM to evaluate text, meaning they suffer from latency, hallucination, and can be bypassed using adversarial jailbreak prompts. LIA is deterministic and operates at the binary and OS execution layer (eBPF/WASM). It enforces strict mathematical invariants that cannot be altered or persuaded by prompt injections.',
    },
    {
      question: 'Does LIA add noticeable latency to AI agent workflows?',
      answer:
        'No. LIA evaluates security invariants in less than 1.2 milliseconds (*empirical benchtop benchmark on standard x86_64 and ARM64 servers), introducing zero noticeable delay into autonomous operations.',
    },
    {
      question: 'Can LIA protect legacy banking and enterprise systems?',
      answer:
        'Yes. LIA deploys as an air-gapped micro-gateway, sidecar container, or eBPF kernel hook, acting as an immutable proxy between any AI framework (LangChain, AutoGen, CrewAI, custom LLM pipelines) and your existing core APIs and databases.',
    },
    {
      question: 'Does LIA help with Bank Negara Malaysia (BNM) RMiT compliance?',
      answer:
        'Yes. LIA produces non-repudiable cryptographic audit receipts for every agent invocation and denied action, directly satisfying BNM RMiT standards for technology risk management, third-party AI governance, and automated system fail-safes.',
    },
  ];

  return (
    <div style={{ background: '#000A1A', color: '#F0F4FF', minHeight: '100vh', overflowX: 'hidden' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(liaSchema) }}
      />

      {/* ──────── 1. HERO SECTION ──────── */}
      <section style={{
        position: 'relative',
        paddingTop: '120px',
        paddingBottom: '80px',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
        background: 'radial-gradient(circle at 50% 15%, rgba(168, 85, 247, 0.15) 0%, #000A1A 70%)',
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <Breadcrumbs items={breadcrumbs} />

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 16px',
            background: 'rgba(168, 85, 247, 0.12)',
            border: '1px solid rgba(168, 85, 247, 0.4)',
            borderRadius: '100px',
            color: '#C084FC',
            fontSize: '0.74rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 700,
            marginBottom: '1.5rem',
            marginTop: '1rem',
          }}>
            🛡️ LIBRAE IMMUNE AGENCY (LIA) · AUTONOMOUS EXECUTION DEFENSE
          </div>

          {/* Persuasive Mimetic Desire Headline */}
          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            marginBottom: '1.25rem',
            fontFamily: 'Outfit, sans-serif',
            maxWidth: '1020px',
          }}>
            The organizations that lead with AI should never lose control of it.
          </h1>

          <p style={{
            fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
            color: '#34D399',
            fontWeight: 600,
            marginBottom: '1.25rem',
            fontFamily: 'Outfit, sans-serif',
          }}>
            Give your enterprise autonomous speed with deterministic certainty.
          </p>

          <p style={{
            color: '#A0B0CC',
            fontSize: '1.08rem',
            lineHeight: 1.8,
            maxWidth: '780px',
            marginBottom: '2.5rem',
          }}>
            Autonomous agents can access treasury balances, adjust chemical valves, and execute software deployments. LIA places an independent, non-bypassable security barrier between what an AI decides and what actually happens in the physical and financial world.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3.5rem' }}>
            <a
              href="#interactive-demo"
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, #10B981, #059669)',
                color: '#000A1A',
                fontWeight: 800,
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.9rem',
              }}
            >
              Test Live Interdiction ↓
            </a>
            <Link
              href="/contact"
              style={{
                background: 'rgba(255, 255, 255, 0.05)',
                color: '#F0F4FF',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                fontWeight: 700,
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.9rem',
              }}
            >
              Protect Your Enterprise AI
            </Link>
          </div>

          {/* ── 1B. Cinematic Visual Layer ── */}
          <CinematicVisualHero
            imageSrc="/media/lia-interdiction.jpg"
            altText="LIA Autonomous Drone and Execution Interdiction"
            badgeText="LIA · AUTONOMOUS INTERDICTION"
            telemetryText="INTERDICTION LATENCY: 12ms · SUB-FRAME LOCK"
            motionType="lia"
            caption="World-record execution barrier: LIA stops rogue or unverified physical actuation commands in 12ms before flight surfaces, actuators, or industrial valves can be compromised."
          />

          {/* Interactive LIA Demonstration Component */}
          <div id="interactive-demo">
            <UpgradedLiaActionDemo />
          </div>
        </div>
      </section>

      {/* ──────── 2. 9-POINT AEO EXECUTIVE BRIEFING BLOCK ──────── */}
      <ProductAEOBlock
        productName="Librae LIA"
        whatIsIt="LIA (Librae Interdiction Architecture) is a hardware-anchored, zero-latency execution firewall that deterministically intercepts unauthorized autonomous agent actions before execution."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Autonomous AI agents and LLM tool-calling systems are vulnerable to prompt injections, malicious hallucinations, memory manipulation, and lateral privilege escalation into corporate databases and physical hardware."
        howItWorks="LIA sits between the AI reasoning layer and target production APIs/actuators. Using compile-time mathematical invariants and eBPF/WASM micro-gateways, it evaluates execution permissions in under 1.2ms without calling another LLM."
        whoNeedsIt="Financial institutions, national defense organizations, critical infrastructure operators, and enterprise technology teams deploying production AI agents."
        commercialBenefits={[
          'Eliminates unauthorized wire transfers, database drops, and API abuse by autonomous agents.',
          'Full compliance with Bank Negara Malaysia RMiT and global AI risk frameworks.',
          'Enables fearless deployment of autonomous workflows without fear of catastrophic agent mistakes.',
          'Immutable cryptographic audit logs for statutory compliance and forensic review.',
        ]}
        whatMakesItDifferent="Unlike probabilistic LLM guardrails that can be bypassed by creative jailbreak prompts, LIA enforces deterministic binary invariants that cannot be negotiated away."
        currentReadiness="Commercial Deployment / Production Ready. Evaluated in sandbox environments."
        howToEngage="Contact Librae AI Labs to arrange an enterprise security sandbox evaluation or API gateway integration."
        contactHref="/contact"
      />

      {/* ──────── 3. WHAT LIA DOES & WHY IT MATTERS ──────── */}
      <section style={{ padding: '90px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}>
            {/* Left: What LIA Does */}
            <div>
              <span style={{
                fontSize: '0.74rem',
                fontFamily: 'Space Mono, monospace',
                color: '#34D399',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}>
                HOW IT WORKS
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '8px', marginBottom: '1.5rem' }}>
                What LIA Does
              </h2>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', padding: 0 }}>
                {[
                  { title: 'Checks AI actions before they are executed', desc: 'No tool call or API request reaches production systems without passing the gate.' },
                  { title: 'Applies rules defined by your organization', desc: 'Your compliance, risk, and data immutability policies mathematically enforced.' },
                  { title: 'Blocks actions that are not permitted', desc: 'Sub-millisecond interdiction freezes anomalous or unauthorized attempts instantly.' },
                  { title: 'Allows approved actions to continue', desc: 'Authorized workflows execute seamlessly with near-zero latency penalty (< 1.2ms *empirical benchtop benchmark).' },
                  { title: 'Controlled AI integration', desc: 'Safely connect LLMs, autonomous agents, and MCP tools into core enterprise pipelines.' },
                  { title: 'Cryptographic audit receipts', desc: 'Every security decision is permanently logged for statutory and regulatory review.' },
                ].map((item, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    gap: '12px',
                    background: 'rgba(0, 20, 50, 0.4)',
                    padding: '14px 16px',
                    borderRadius: '10px',
                    border: '1px solid rgba(255, 255, 255, 0.05)',
                  }}>
                    <span style={{ color: '#34D399', fontWeight: 800, fontFamily: 'Space Mono, monospace' }}>✓</span>
                    <div>
                      <strong style={{ color: '#F0F4FF', fontSize: '0.95rem', display: 'block', marginBottom: '4px' }}>{item.title}</strong>
                      <span style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.5 }}>{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Why This Matters */}
            <div>
              <span style={{
                fontSize: '0.74rem',
                fontFamily: 'Space Mono, monospace',
                color: '#D4AF37',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}>
                ENTERPRISE PROTECTION
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '8px', marginBottom: '1.5rem' }}>
                Why This Matters
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {[
                  { title: 'Autonomous agents can make unintended moves', desc: 'Even frontier LLMs produce hallucinated or malicious code paths when parsing unstructured real-world inputs.' },
                  { title: 'Connecting AI to real systems introduces risk', desc: 'The moment an AI touches your database, messaging platform, or control valves, software bugs become existential balance-sheet liabilities.' },
                  { title: 'Security cannot depend on AI self-policing', desc: 'Asking an AI model to evaluate whether its own output is safe is mathematically flawed. An external barrier is non-negotiable.' },
                  { title: 'Regulators require deterministic oversight', desc: 'Central banks, defense ministries, and healthcare authorities require auditable, repeatable guardrails with zero tolerance for probabilistic guesswork.' },
                ].map((item, idx) => (
                  <div key={idx} style={{
                    background: 'rgba(212, 175, 55, 0.04)',
                    border: '1px solid rgba(212, 175, 55, 0.15)',
                    padding: '16px 18px',
                    borderRadius: '10px',
                  }}>
                    <strong style={{ color: '#F0D060', fontSize: '1rem', display: 'block', marginBottom: '6px' }}>{item.title}</strong>
                    <p style={{ color: '#94A3B8', fontSize: '0.85rem', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── 4. FAQ ACCORDION WITH FAQPAGE SCHEMA ──────── */}
      <FAQAccordion
        title="Frequently Answered Questions about LIA"
        faqs={liaFaqs}
      />

      {/* ──────── 5. COMMERCIAL ENGAGEMENT ──────── */}
      <section style={{ padding: '80px 0 100px', background: 'rgba(0, 10, 26, 0.9)' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(180deg, rgba(212, 175, 55, 0.08) 0%, rgba(0, 20, 50, 0.6) 100%)',
            border: '1px solid rgba(212, 175, 55, 0.25)',
            borderRadius: '16px',
            padding: '2.5rem',
            position: 'relative',
          }}>
            <div style={{
              display: 'inline-block',
              padding: '4px 12px',
              background: 'rgba(212, 175, 55, 0.15)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              borderRadius: '4px',
              color: '#F0D060',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '1px',
              marginBottom: '1rem',
            }}>
              COMMERCIAL ENGAGEMENT
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginBottom: '1rem' }}>
              LIA Enterprise AI Security Programme
            </h2>

            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '800px', marginBottom: '2rem' }}>
              We offer structured institutional engagements for organizations preparing to deploy autonomous AI agents into production environments:
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}>
              {[
                { step: '01', title: 'Paid Technology Evaluation', desc: 'Defined proof-of-concept testing against your specific agent workflows and threat models.' },
                { step: '02', title: 'Security Policy Formulation', desc: 'Mathematical translation of your organization\'s legal and compliance rules into LIA grammar.' },
                { step: '03', title: 'Enterprise Integration', desc: 'Seamless deployment via on-premise air-gapped binaries, micro-gateways, or SDK containers.' },
                { step: '04', title: 'Licensing & Ongoing Support', desc: 'Continuous immune rulebook updates, audit verification, and dedicated support.' },
              ].map((item, idx) => (
                <div key={idx} style={{
                  background: 'rgba(0, 15, 38, 0.6)',
                  padding: '1.25rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.06)',
                }}>
                  <div style={{ color: '#D4AF37', fontFamily: 'Space Mono, monospace', fontSize: '0.8rem', fontWeight: 800, marginBottom: '4px' }}>
                    {item.step}
                  </div>
                  <div style={{ color: '#F0F4FF', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>{item.title}</div>
                  <div style={{ color: '#94A3B8', fontSize: '0.8rem', lineHeight: 1.45 }}>{item.desc}</div>
                </div>
              ))}
            </div>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8', fontFamily: 'Space Mono, monospace' }}>
                Technology Status: Internally benchmarked execution architecture. Deployment qualification confirmed per enterprise.
              </span>
              <a
                href="mailto:theenesanvk@librae.work?subject=LIA%20Enterprise%20Security%20Evaluation"
                style={{
                  background: 'linear-gradient(135deg, #10B981, #059669)',
                  color: '#000A1A',
                  fontWeight: 800,
                  padding: '12px 24px',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.85rem',
                }}
              >
                Discuss LIA Deployment ✉
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
