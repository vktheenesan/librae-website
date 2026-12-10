'use client';
import Link from 'next/link';
import EarthHorizonCanvas from '@/components/Cinematic/EarthHorizonCanvas';
import LiaSimulator from '@/components/Interactive/LiaSimulator';
import LeiSpatialVisualizer from '@/components/Interactive/LeiSpatialVisualizer';
import SynapseVisualizer from '@/components/Interactive/SynapseVisualizer';
import LibraeComputerVisualizer from '@/components/Interactive/LibraeComputerVisualizer';
import EnergyStorageVisualizer from '@/components/Interactive/EnergyStorageVisualizer';
import GanodermaScanner from '@/components/Interactive/GanodermaScanner';
import MerkleVisualizer from '@/components/Blockchain/MerkleVisualizer';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';

export default function HomePage() {
  return (
    <div style={{ background: '#000A1A', color: '#F0F4FF', minHeight: '100vh', overflowX: 'hidden' }}>

      {/* ──────── 1. CINEMATIC HERO: ORBITAL DAWN ──────── */}
      <section style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '120px',
        paddingBottom: '80px',
        overflow: 'hidden',
      }}>
        {/* Orbital Earth Canvas */}
        <EarthHorizonCanvas />

        {/* Ambient Overlay for text contrast */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(circle at 50% 40%, rgba(0, 10, 26, 0.3) 0%, rgba(0, 10, 26, 0.85) 85%)',
          pointerEvents: 'none',
          zIndex: 1,
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 18px',
            background: 'rgba(212, 175, 55, 0.12)',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            borderRadius: '100px',
            marginBottom: '2rem',
          }}>
            <span style={{
              color: '#F0D060',
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              LIBRAE AI LABS · ADVANCED TECHNOLOGY PORTFOLIO
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            marginBottom: '1.5rem',
            fontFamily: 'Outfit, sans-serif',
            maxWidth: '1040px',
            margin: '0 auto 1.5rem',
          }}>
            THE FUTURE IS OURS TO BUILD.
          </h1>

          <p style={{
            fontSize: 'clamp(1.2rem, 2.4vw, 1.6rem)',
            color: '#10B981',
            fontWeight: 600,
            marginBottom: '1.5rem',
            fontFamily: 'Outfit, sans-serif',
          }}>
            Safer AI. Smarter machines. Better science. New ways to power our world.
          </p>

          <p style={{
            color: '#A0B0CC',
            fontSize: '1.15rem',
            lineHeight: 1.8,
            maxWidth: '720px',
            margin: '0 auto 2.75rem',
          }}>
            At Librae AI Labs, we build technology that challenges what is possible. From mathematical AI security to edge silicon and planet-scale intelligence.
          </p>

          {/* Action Pathways */}
          <div style={{ display: 'flex', gap: '1.25rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#technologies"
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                color: '#000A1A',
                fontWeight: 800,
                padding: '16px 32px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.92rem',
                boxShadow: '0 0 25px rgba(212, 175, 55, 0.3)',
              }}
            >
              Explore Our Technology ↓
            </a>
            <a
              href="mailto:theenesanvk@librae.work?subject=Executive%20Briefing%20Inquiry"
              style={{
                background: 'rgba(255, 255, 255, 0.06)',
                color: '#F0F4FF',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                fontWeight: 700,
                padding: '16px 32px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.92rem',
              }}
            >
              Schedule Private Briefing ✉
            </a>
          </div>
        </div>
      </section>

      {/* ── 1B. Global Horizon Cinematic Layer ── */}
      <div style={{ padding: '20px 0 60px' }}>
        <CinematicVisualHero
          imageSrc="/media/global-hero-horizon.png"
          altText="Librae Global Sovereign Deeptech Horizon"
          badgeText="GLOBAL HORIZON · SOVEREIGN COMPUTE & INTELLIGENCE"
          telemetryText="KUALA LUMPUR HQ · CHENNAI & BENGALURU LABS"
          motionType="sunrise"
          caption="A sovereign technological frontier spanning Southeast Asia and India: Librae engineers physical silicon, autonomous robotics, zero-water supercomputing, and space-based earth observation."
        />
      </div>

      {/* ──────── 2. CORPORATE PHILOSOPHY & PILLARS ──────── */}
      <section style={{
        padding: '100px 0',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(0, 15, 38, 0.5)',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 4rem' }}>
            <span style={{
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              color: '#D4AF37',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              OUR FOUNDATIONAL MISSION
            </span>
            <h2 style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 800,
              marginTop: '10px',
              marginBottom: '1rem',
              fontFamily: 'Outfit, sans-serif',
            }}>
              A World of Possibilities. One Company Building Them.
            </h2>
            <p style={{ color: '#A0B0CC', fontSize: '1.1rem', lineHeight: 1.7 }}>
              We are not an IT consultancy, chatbot agency, or generic software shop. We develop fundamental technology designed to withstand the physical and digital realities of tomorrow.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                icon: '🛡️',
                title: 'Protecting What Matters',
                desc: 'Technology designed to keep people, systems, enterprise balances, and critical operations safe.',
              },
              {
                icon: '⚡',
                title: 'Making Machines More Capable',
                desc: 'Enabling edge devices and robotics to understand their surroundings and act with precision without cloud lag.',
              },
              {
                icon: '🌍',
                title: 'Understanding Our Planet',
                desc: 'Using satellites, radar, and intelligent models to observe and protect land, forests, and crops in real time.',
              },
              {
                icon: '🔋',
                title: 'Powering What Comes Next',
                desc: 'Researching cleaner, safer, non-flammable ways to store and use energy without destructive mining.',
              },
            ].map((pillar, idx) => (
              <div key={idx} style={{
                background: 'rgba(0, 20, 50, 0.45)',
                padding: '2rem',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                transition: 'transform 0.3s, border-color 0.3s',
              }}>
                <div style={{ fontSize: '2.2rem', marginBottom: '14px' }}>{pillar.icon}</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '10px' }}>
                  {pillar.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#94A3B8', lineHeight: 1.6 }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── 3. THE 10 TECHNOLOGY CHAPTERS ──────── */}
      <section id="technologies" style={{ padding: '100px 0' }}>
        <div className="container">
          
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              color: '#10B981',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              TECHNOLOGY PORTFOLIO
            </span>
            <h2 style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', fontWeight: 800, marginTop: '8px' }}>
              Ten Technologies Shaping the Future
            </h2>
            <p style={{ color: '#A0B0CC', fontSize: '1.05rem', maxWidth: '680px', margin: '0.75rem auto 0' }}>
              Advanced capability articulated in elementary English. Explore each platform below.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5rem' }}>

            {/* ── CHAPTER 01: LATO ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(239, 68, 68, 0.25)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#EF4444', fontWeight: 700 }}>
                  01 — LIBRAE ADVANCED THREAT OBSERVATORY (LATO)
                </span>
                <a
                  href="https://lato.librae.work"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#F87171',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(239, 68, 68, 0.3)',
                    background: 'rgba(239, 68, 68, 0.1)',
                  }}
                >
                  Live Portal: lato.librae.work ↗
                </a>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '1rem' }}>
                SEE YOUR SECURITY WEAKNESSES BEFORE ATTACKERS DO.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '800px', marginBottom: '1.5rem' }}>
                LATO is Librae&apos;s sovereign cyber threat observatory. It continuously monitors the open web, deep web, and dark web for leaked corporate credentials, exposed cloud servers, and forgotten vulnerabilities—translating threat telemetry into clear executive action before harm occurs.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/lato"
                  style={{
                    background: 'rgba(239, 68, 68, 0.15)',
                    color: '#FCA5A5',
                    border: '1px solid rgba(239, 68, 68, 0.4)',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Explore LATO Cyber Observatory →
                </Link>
                <a
                  href="mailto:theenesanvk@librae.work?subject=LATO%20Cyber%20Threat%20Evaluation"
                  style={{
                    color: '#A0B0CC',
                    padding: '10px 16px',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.84rem',
                    textDecoration: 'underline',
                  }}
                >
                  Request Threat Briefing ✉
                </a>
              </div>
            </div>

            {/* ── CHAPTER 02: LIA (WITH INTERACTIVE SIMULATOR) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#10B981', fontWeight: 700 }}>
                  02 — LIBRAE IMMUNE AGENCY (LIA) · WORLD-RECORD INTERDICTION
                </span>
                <Link
                  href="/lia"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#34D399',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    background: 'rgba(16, 185, 129, 0.1)',
                  }}
                >
                  Dedicated LIA Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                EVEN AI NEEDS SOMEONE TO SAY NO.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                AI can make mistakes. LIA checks its actions and stops those that break your rules before they reach your systems. The AI can make the mistake; LIA stops the action.
              </p>
              
              {/* Embedded Live Simulator */}
              <div style={{ marginBottom: '1.5rem' }}>
                <LiaSimulator compact={true} />
              </div>
            </div>

            {/* ── CHAPTER 03: LEI (WITH SPATIAL REASONING VISUALIZER) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#D4AF37', fontWeight: 700 }}>
                  03 — LIBRAE EDGE INTELLIGENCE (LEI) · WORLD-RECORD SPATIAL EFFICIENCY
                </span>
                <Link
                  href="/lei"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#F0D060',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    background: 'rgba(212, 175, 55, 0.1)',
                  }}
                >
                  Dedicated LEI Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                SEE THE WORLD. UNDERSTAND THE MOMENT. ACT INSTANTLY.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                LEI brings spatial intelligence directly to physical machines. Instead of sending video across slow internet to the cloud, machines understand their physical environment right on their own chip.
              </p>

              {/* Embedded Interactive LEI Visualizer */}
              <LeiSpatialVisualizer />
            </div>

            {/* ── CHAPTER 04: LIBRAE SYNAPSE (WITH SWARM VISUALIZER) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#10B981', fontWeight: 700 }}>
                  04 — LIBRAE SYNAPSE · MACHINE SWARM COORDINATION
                </span>
                <Link
                  href="/synapse"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#34D399',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    background: 'rgba(16, 185, 129, 0.1)',
                  }}
                >
                  Dedicated Synapse Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                LESS TALKING. MORE FLYING.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                When fleets of drones fly together, conventional networks become overwhelmed by constant chatter. Synapse enables machines to coordinate using local spatial awareness vectors—moving together safely with fewer signals.
              </p>

              {/* Embedded Synapse Swarm Visualizer */}
              <SynapseVisualizer />
            </div>

            {/* ── CHAPTER 05: LIBRAE COMPUTER (SOLVING DATA CENTER WATER & ELECTRIC CRISIS) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#38BDF8', fontWeight: 700 }}>
                  05 — LIBRAE COMPUTER · IN-MEMORY COMPUTING SILICON
                </span>
                <Link
                  href="/computer"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#7DD3FC',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    background: 'rgba(56, 189, 248, 0.1)',
                  }}
                >
                  Dedicated Computer Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                A NEW KIND OF COMPUTER FOR A NEW ERA OF INTELLIGENCE.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                Artificial intelligence is straining global power grids and drinking millions of liters of municipal water for cooling. Librae Computer executes processing directly inside the memory array—eliminating wasteful data shuttling and heat generation.
              </p>

              {/* Embedded Librae Computer Visualizer */}
              <LibraeComputerVisualizer />
            </div>

            {/* ── CHAPTER 06: TARA (CROSS-BORDER FINANCIAL INFRASTRUCTURE) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#D4AF37', fontWeight: 700 }}>
                  06 — TARA · GLOBAL FINANCIAL INFRASTRUCTURE
                </span>
                <Link
                  href="/tara"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#F0D060',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    background: 'rgba(212, 175, 55, 0.1)',
                  }}
                >
                  Dedicated TARA Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                MONEY SHOULD MOVE AT THE SPEED OF TRUST.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                Cross-border financial transactions still take days and rely on fragmented clearing houses. TARA provides the underlying settlement technology to verify, secure, and settle international transactions in real time with cryptographic proof.
              </p>

              {/* Merkle Visualizer */}
              <div style={{
                background: 'rgba(0, 10, 26, 0.8)',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                padding: '1.5rem',
              }}>
                <div style={{ fontSize: '0.74rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', marginBottom: '10px' }}>
                  IMMUTABLE SHA-256 MERKLE VERIFICATION ENGINE
                </div>
                <MerkleVisualizer />
              </div>
            </div>

            {/* ── CHAPTER 07: CAHAYA ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#10B981', fontWeight: 700 }}>
                  07 — CAHAYA · EARTH OBSERVATION & SATELLITE INTELLIGENCE
                </span>
                <Link
                  href="/cahaya"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#34D399',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    background: 'rgba(16, 185, 129, 0.1)',
                  }}
                >
                  Dedicated CAHAYA Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                SEEING OUR PLANET WITH UNPRECEDENTED CLARITY.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '1.5rem' }}>
                Satellites gather huge volumes of data about Earth every minute. CAHAYA turns raw space photography and radar returns into clear, actionable intelligence about forestry health, water resources, and climate compliance.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link
                  href="/cahaya"
                  style={{
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: '#6EE7B7',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    padding: '10px 20px',
                    borderRadius: '6px',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.84rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Explore CAHAYA Satellite Suite →
                </Link>
                <a
                  href="mailto:theenesanvk@librae.work?subject=CAHAYA%20Government%20Briefing"
                  style={{
                    color: '#A0B0CC',
                    padding: '10px 16px',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.84rem',
                    textDecoration: 'underline',
                  }}
                >
                  Institutional Inquiries ✉
                </a>
              </div>
            </div>

            {/* ── CHAPTER 08: LENUDA ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#D4AF37', fontWeight: 700 }}>
                  08 — LENUDA · LAND HISTORY & RESTORATION INTELLIGENCE
                </span>
                <a
                  href="https://lenuda.librae.work"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#F0D060',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(212, 175, 55, 0.3)',
                    background: 'rgba(212, 175, 55, 0.1)',
                  }}
                >
                  Live Platform: lenuda.librae.work ↗
                </a>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                EVERY PIECE OF LAND HAS A STORY. WE MAKE IT VISIBLE.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '1.5rem' }}>
                Has this forest been preserved? Has this soil degraded? LENUDA reconstructs historical land use over years and decades, giving banks, carbon credit auditors, and conservationists verifiable truth about the land under inspection.
              </p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <a
                  href="https://lenuda.librae.work"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                    color: '#000A1A',
                    fontWeight: 800,
                    padding: '10px 20px',
                    borderRadius: '6px',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.84rem',
                    textDecoration: 'none',
                  }}
                >
                  Access LENUDA Portal ↗
                </a>
                <Link
                  href="/lenuda"
                  style={{
                    color: '#A0B0CC',
                    padding: '10px 16px',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.84rem',
                    textDecoration: 'underline',
                  }}
                >
                  Read Land Verification Whitepaper
                </Link>
              </div>
            </div>

            {/* ── CHAPTER 09: DR. GANODERMA (WITH LIVE SCANNER & PORTAL) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(249, 115, 22, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#F97316', fontWeight: 700 }}>
                  09 — DR. GANODERMA · FUNGAL PATHOLOGY & CROP DEFENSE
                </span>
                <a
                  href="https://drganoderma.librae.work"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#FB923C',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(249, 115, 22, 0.3)',
                    background: 'rgba(249, 115, 22, 0.1)',
                  }}
                >
                  Live System: drganoderma.librae.work ↗
                </a>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                SAVING CROPS BEFORE THE DAMAGE SPREADS.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                Fungal infections in agriculture often show no outer signs until it is too late. Dr. Ganoderma uses multispectral satellite and drone analysis to identify subsurface tree stress months earlier—saving vital plantations before the canopy wilts.
              </p>

              {/* Embedded Interactive Multispectral Scanner */}
              <GanodermaScanner />
            </div>

            {/* ── CHAPTER 10: LIBRAE ENERGY (CONFRONTING MINING HYPOCRISY) ── */}
            <div style={{
              background: 'rgba(0, 15, 38, 0.65)',
              borderRadius: '20px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.78rem', fontFamily: 'Space Mono, monospace', color: '#10B981', fontWeight: 700 }}>
                  10 — LIBRAE ENERGY · NON-FLAMMABLE EARTH-ABUNDANT STORAGE
                </span>
                <Link
                  href="/energy"
                  style={{
                    fontSize: '0.78rem',
                    fontFamily: 'Space Mono, monospace',
                    color: '#34D399',
                    textDecoration: 'none',
                    fontWeight: 700,
                    padding: '6px 14px',
                    borderRadius: '100px',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    background: 'rgba(16, 185, 129, 0.1)',
                  }}
                >
                  Dedicated Energy Page →
                </Link>
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                CLEAN ENERGY REQUIRES CLEANER TECHNOLOGY.
              </h3>
              <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
                Existing &quot;green tech&quot; relies on destructive open-pit mining, flammable toxic electrolytes, and non-recyclable battery waste. Librae Energy researches abundant, non-flammable materials that protect both the battery and the planet.
              </p>

              {/* Embedded Energy Storage Visualizer */}
              <EnergyStorageVisualizer />
            </div>

          </div>
        </div>
      </section>

      {/* ──────── 4. SCIENTIFIC DISCOVERY & RESEARCH ECOSYSTEM ──────── */}
      <section style={{
        padding: '100px 0',
        background: 'rgba(0, 15, 38, 0.5)',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
      }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              color: '#38BDF8',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              RESEARCH &amp; DISCOVERY HUB
            </span>
            <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginTop: '8px' }}>
              Scientific Discovery at Librae
            </h2>
            <p style={{ color: '#A0B0CC', fontSize: '1.05rem', maxWidth: '720px', margin: '0.75rem auto 0' }}>
              We apply advanced computing to accelerate breakthroughs across chemistry, agriculture, botanical formulations, and industrial technology transfer.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {[
              {
                title: 'Computational Research',
                desc: 'Accelerating molecular investigation, chemical simulation, and material screening before physical lab synthesis.',
                link: '/research',
              },
              {
                title: 'Agricultural Research',
                desc: 'Investigating crop biology, paddy nutrition, and soil health with multispectral data and deep learning models.',
                link: '/research/agricultural',
              },
              {
                title: 'AYUSH & Shastric Formulations',
                desc: 'Validating classical Ayurvedic efficacy with biophysical precision: transdermal PBPK modeling, Hansen solubility skin barrier permeation, and bovine biomaterial scaffolds.',
                link: '/research/formulations',
              },
              {
                title: 'Technology Transfer',
                desc: 'Bridging laboratory breakthroughs with commercial manufacturing, licensing, and national sovereign deployment.',
                link: '/research/transfer',
              },
            ].map((res, idx) => (
              <div key={idx} style={{
                background: 'rgba(0, 20, 50, 0.6)',
                padding: '2rem',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '10px' }}>
                    {res.title}
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: '#94A3B8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                    {res.desc}
                  </p>
                </div>
                <Link
                  href={res.link}
                  style={{
                    color: '#38BDF8',
                    fontFamily: 'Space Mono, monospace',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  Explore Research Hub →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ──────── 5. LIBRAE INDIA REGIONAL FEATURE BANNER ──────── */}
      <section style={{ padding: '80px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.5) 0%, rgba(0, 25, 55, 0.7) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '20px',
            padding: 'clamp(2rem, 4vw, 3.5rem)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
          }}>
            <div style={{ maxWidth: '680px' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '4px 14px',
                background: 'rgba(212, 175, 55, 0.15)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '100px',
                color: '#F0D060',
                fontSize: '0.74rem',
                fontFamily: 'Space Mono, monospace',
                fontWeight: 700,
                marginBottom: '1rem',
              }}>
                🇮🇳 REGIONAL ENTITY: LIBRAE AI LABS PRIVATE LIMITED · DPIIT CERTIFIED
              </div>
              <h3 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 800, marginBottom: '0.75rem' }}>
                India&apos;s Next Great Discovery Could Begin Here.
              </h3>
              <p style={{ fontSize: '1rem', color: '#E2E8F0', lineHeight: 1.6, marginBottom: '1rem' }}>
                Leading sovereign research in KATHIR agricultural intelligence, paddy health, university partnerships, and Make In India technology transfer. Led by Managing Director Sree Balaji Sampath.
              </p>
              <div style={{ fontSize: '0.84rem', color: '#CBD5E1', fontFamily: 'Space Mono, monospace' }}>
                Corporate Admin &amp; HR: <a href="mailto:hr@librae.work" style={{ color: '#F0D060', textDecoration: 'underline' }}>hr@librae.work</a>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <Link
                href="/india"
                style={{
                  background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                  color: '#000A1A',
                  fontWeight: 800,
                  padding: '14px 28px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.88rem',
                  textAlign: 'center',
                }}
              >
                Visit Librae India Hub →
              </Link>
              <a
                href="https://sreebalajisampath.librae.work"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  color: '#F0F4FF',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  fontWeight: 700,
                  padding: '12px 24px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.82rem',
                  textAlign: 'center',
                }}
              >
                Managing Director Profile ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── 6. COMMERCIAL ENGAGEMENT & HOW TO WORK WITH US ──────── */}
      <section style={{ padding: '100px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span style={{
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              color: '#D4AF37',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              COMMERCIAL PATHWAYS
            </span>
            <h2 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', fontWeight: 800, marginTop: '8px' }}>
              How Organizations Work With Librae
            </h2>
            <p style={{ color: '#A0B0CC', fontSize: '1.05rem', maxWidth: '680px', margin: '0.75rem auto 0' }}>
              We partner through structured institutional pathways tailored for sovereign agencies, enterprise leaders, and research institutions.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.25rem',
            marginBottom: '3rem',
          }}>
            {[
              {
                tier: '01',
                title: 'Private Executive Briefing',
                desc: 'Confidential presentations on emerging technology capabilities and strategic fit for your organization.',
              },
              {
                tier: '02',
                title: 'Technology Evaluation',
                desc: 'Paid proof-of-concept testing against your specific data, operational constraints, and security requirements.',
              },
              {
                tier: '03',
                title: 'Enterprise Deployment',
                desc: 'Direct licensing, on-premise integration, and dedicated engineering support for production workflows.',
              },
              {
                tier: '04',
                title: 'Paid Research Programme',
                desc: 'Sponsored computational science, botanical screening, or experimental design with dedicated milestones.',
              },
              {
                tier: '05',
                title: 'Strategic Partnership',
                desc: 'Long-term joint development, hardware co-design, and international sovereign technology transfer.',
              },
            ].map((p, idx) => (
              <div key={idx} style={{
                background: 'rgba(0, 20, 50, 0.45)',
                padding: '1.75rem',
                borderRadius: '12px',
                border: '1px solid rgba(255, 255, 255, 0.06)',
              }}>
                <div style={{ color: '#D4AF37', fontFamily: 'Space Mono, monospace', fontSize: '0.85rem', fontWeight: 800, marginBottom: '6px' }}>
                  {p.tier}
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '8px' }}>
                  {p.title}
                </h4>
                <p style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.5 }}>
                  {p.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(212, 175, 55, 0.12) 0%, rgba(0, 10, 26, 0.8) 80%)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '16px',
            padding: '3rem 2rem',
            textAlign: 'center',
            maxWidth: '800px',
            margin: '0 auto',
          }}>
            <h3 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.75rem' }}>
              Connect with Librae Commercial Leadership
            </h3>
            <p style={{ color: '#A0B0CC', fontSize: '1rem', maxWidth: '580px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
              Direct all commercial inquiries, evaluation requests, and partnership proposals to our global commercial contact:
            </p>
            <a
              href="mailto:theenesanvk@librae.work?subject=Commercial%20Inquiry%20via%20Librae%20Portal"
              style={{
                display: 'inline-block',
                background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                color: '#000A1A',
                fontWeight: 800,
                padding: '14px 32px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.95rem',
              }}
            >
              Email: theenesanvk@librae.work ✉
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
