'use client';
import Link from 'next/link';
import UpgradedLiaActionDemo from '@/components/Interactive/UpgradedLiaActionDemo';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';

export default function LIAPage() {
  return (
    <div style={{ background: '#000A1A', color: '#F0F4FF', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* ──────── 1. HERO SECTION ──────── */}
      <section style={{
        position: 'relative',
        paddingTop: '130px',
        paddingBottom: '80px',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(168, 85, 247, 0.2)',
        background: 'radial-gradient(circle at 50% 15%, rgba(168, 85, 247, 0.15) 0%, #000A1A 70%)',
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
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
          }}>
            🛡️ LIBRAE IMMUNE AGENCY (LIA) · AI EXECUTION SECURITY
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4.4rem)',
            fontWeight: 800,
            lineHeight: 1.12,
            marginBottom: '1.25rem',
            fontFamily: 'Outfit, sans-serif',
            maxWidth: '960px',
          }}>
            Even AI needs someone to say no.
          </h1>

          <p style={{
            fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
            color: '#34D399',
            fontWeight: 600,
            marginBottom: '1.25rem',
            fontFamily: 'Outfit, sans-serif',
          }}>
            Your AI. Your rules.
          </p>

          <p style={{
            color: '#A0B0CC',
            fontSize: '1.08rem',
            lineHeight: 1.8,
            maxWidth: '740px',
            marginBottom: '2.5rem',
          }}>
            AI systems can access bank balances, open chemical valves, and execute software code. LIA places an independent, non-bypassable security barrier between what an AI decides and what actually happens in the physical world.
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
            altText="LIA Drone Interdiction"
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

      {/* ──────── 2. WHAT LIA DOES & WHY IT MATTERS ──────── */}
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
                    <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                    <div>
                      <strong style={{ color: '#F0F4FF', display: 'block', fontSize: '0.95rem' }}>{item.title}</strong>
                      <span style={{ color: '#94A3B8', fontSize: '0.82rem' }}>{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Why It Matters */}
            <div>
              <span style={{
                fontSize: '0.74rem',
                fontFamily: 'Space Mono, monospace',
                color: '#D4AF37',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                fontWeight: 700,
              }}>
                THE CRITICAL DIFFERENCE
              </span>
              <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '8px', marginBottom: '1.5rem' }}>
                Why It Matters
              </h2>
              <div style={{
                background: 'rgba(212, 175, 55, 0.06)',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                padding: '1.75rem',
                borderRadius: '14px',
                marginBottom: '1.5rem',
              }}>
                <h4 style={{ color: '#F0D060', fontSize: '1.15rem', marginBottom: '8px' }}>
                  Traditional AI Safety Focuses on What AI Says.
                </h4>
                <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  Content moderation filters attempt to police chatbot words. But in the enterprise, words don&apos;t destroy servers—actions do.
                </p>
              </div>

              <div style={{
                background: 'rgba(16, 185, 129, 0.06)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                padding: '1.75rem',
                borderRadius: '14px',
                marginBottom: '1.5rem',
              }}>
                <h4 style={{ color: '#34D399', fontSize: '1.15rem', marginBottom: '8px' }}>
                  LIA Focuses on What AI is Allowed to Do.
                </h4>
                <p style={{ color: '#CBD5E1', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  An AI system may make a mistake, hallucinate an ID, or get prompt-injected. That does <em>not</em> mean the mistake should ever become a real-world action.
                </p>
              </div>

              <div style={{
                background: 'rgba(0, 20, 50, 0.5)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '1.25rem',
                borderRadius: '12px',
              }}>
                <div style={{ fontSize: '0.74rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', fontWeight: 700, marginBottom: '4px' }}>
                  ⚡ WORLD-RECORD INTERDICTION SPEED
                </div>
                <p style={{ fontSize: '0.85rem', color: '#A0B0CC', lineHeight: 1.5 }}>
                  LIA&apos;s mathematical verification engine operates with sub-millisecond execution interdiction (&lt; 1.2ms *empirical testbed measurement), ensuring zero perceivable latency for high-throughput banking and industrial robotics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── 3. ENTERPRISE APPLICATIONS ──────── */}
      <section style={{ padding: '90px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', background: 'rgba(0, 15, 38, 0.4)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <span style={{
              fontSize: '0.75rem',
              fontFamily: 'Space Mono, monospace',
              color: '#38BDF8',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              MISSION-CRITICAL ENVIRONMENTS
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginTop: '8px' }}>
              Where LIA is Deployed
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem',
          }}>
            {[
              { title: 'Autonomous AI Agents', desc: 'Prevent tool-calling agents from modifying databases or executing unauthorized scripts.', icon: '🤖' },
              { title: 'Banking & Financial Systems', desc: 'Enforce statutory transfer limits, dual-key signatures, and regulatory compliance rules.', icon: '🏦' },
              { title: 'Enterprise Software & ERPs', desc: 'Shield SAP, Salesforce, and internal ERP records against automated manipulation.', icon: '💼' },
              { title: 'Industrial Robotics & Machines', desc: 'Guard physical actuator limits and prevent kinematic over-torque or collision states.', icon: '🦾' },
              { title: 'Connected IoT Fleets', desc: 'Cryptographically verify device firmware calls and block rogue over-the-air commands.', icon: '📡' },
              { title: 'Sensitive Government Systems', desc: 'Air-gapped verification guaranteeing zero exfiltration of classified sovereign datasets.', icon: '🏛️' },
            ].map((app, idx) => (
              <div key={idx} style={{
                background: 'rgba(0, 20, 50, 0.6)',
                padding: '1.5rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}>
                <div style={{ fontSize: '1.6rem', marginBottom: '8px' }}>{app.icon}</div>
                <h4 style={{ fontSize: '1.05rem', color: '#F0F4FF', marginBottom: '6px' }}>{app.title}</h4>
                <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.5 }}>{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── 4. COMMERCIAL OFFERING & ENGAGEMENT ──────── */}
      <section style={{ padding: '90px 0' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(212, 175, 55, 0.05) 100%)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '16px',
            padding: 'clamp(2rem, 4vw, 3.5rem)',
          }}>
            <div style={{
              display: 'inline-flex',
              padding: '4px 14px',
              borderRadius: '100px',
              background: 'rgba(212, 175, 55, 0.12)',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              color: '#F0D060',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.74rem',
              fontWeight: 700,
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
                { step: '02', title: 'Security Policy Formulation', desc: 'Mathematical translation of your organization&apos;s legal and compliance rules into LIA grammar.' },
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
