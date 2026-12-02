'use client';

import Link from 'next/link';
import Image from 'next/image';
import { trackLinkedInClick, trackEmailClick } from '@/lib/analytics';

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #000814 0%, #000308 100%)',
      borderTop: '1px solid rgba(212, 175, 55, 0.2)',
      paddingTop: '70px',
      color: '#94A3B8',
      fontSize: '0.88rem',
      position: 'relative',
    }}>
      {/* Top ambient accent glow */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '20%',
        right: '20%',
        height: '1px',
        background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.6) 0%, transparent 80%)',
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: '1360px', margin: '0 auto', padding: '0 1.5rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2.5rem',
          paddingBottom: '3rem',
        }}>

          {/* Col 1: Identity & Credentials */}
          <div style={{ gridColumn: 'span 1' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                background: '#000A1A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Image
                  src="/librae-logo-nav.png"
                  alt="Librae Logo"
                  width={36}
                  height={36}
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div>
                <span style={{
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 800,
                  fontSize: '1.15rem',
                  color: '#F0D060',
                  letterSpacing: '0.5px',
                  display: 'block',
                }}>
                  LIBRAE AI LABS
                </span>
                <span style={{ fontSize: '0.68rem', color: '#10B981', fontFamily: 'Space Mono, monospace' }}>
                  Sdn Bhd (MY) &amp; Pvt Ltd (IN)
                </span>
              </div>
            </div>

            <p style={{ color: '#94A3B8', lineHeight: 1.7, marginBottom: '1.25rem', fontSize: '0.85rem' }}>
              Sovereign computational silicon, deterministic AI security, and planetary observation for mission-critical civilian, enterprise, and sovereign applications.
            </p>

            <div style={{
              display: 'inline-flex',
              flexDirection: 'column',
              gap: '6px',
              padding: '10px 14px',
              background: 'rgba(212, 175, 55, 0.06)',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              borderRadius: '8px',
              marginBottom: '1.25rem',
            }}>
              <span style={{ fontSize: '0.74rem', color: '#D4AF37', fontWeight: 700 }}>
                CRADLE &amp; NCER Backed · DPIIT Certified
              </span>
              <span style={{ fontSize: '0.7rem', color: '#64748B', fontFamily: 'Space Mono, monospace' }}>
                Reg: DIPP196884 (Govt. of India)
              </span>
            </div>

            {/* Official Social Links */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <a
                href="https://www.linkedin.com/company/librae-ai-labs/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLinkedInClick('corporate', 'https://www.linkedin.com/company/librae-ai-labs/')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#38BDF8',
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  background: 'rgba(56, 189, 248, 0.08)',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(56, 189, 248, 0.25)',
                }}
              >
                LinkedIn: Librae AI Labs ↗
              </a>
              <a
                href="https://www.linkedin.com/in/theenesanvk/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLinkedInClick('founder', 'https://www.linkedin.com/in/theenesanvk/')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#F0D060',
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  background: 'rgba(240, 208, 96, 0.08)',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(240, 208, 96, 0.25)',
                }}
              >
                Founder: Theenesan VK ↗
              </a>
              <a
                href="https://sreebalajisampath.librae.work"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLinkedInClick('india_md', 'https://sreebalajisampath.librae.work')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#34D399',
                  fontSize: '0.78rem',
                  textDecoration: 'none',
                  background: 'rgba(52, 211, 153, 0.08)',
                  padding: '5px 10px',
                  borderRadius: '6px',
                  border: '1px solid rgba(52, 211, 153, 0.25)',
                }}
              >
                MD India: Sree Balaji Sampath ↗
              </a>
            </div>
          </div>

          {/* Col 2: Core Technologies */}
          <div>
            <h4 style={{
              color: '#F0D060',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.75rem',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
            }}>
              Core Technologies
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><Link href="/lia" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>LIA (AI Interdiction)</Link></li>
              <li><Link href="/lei" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>LEI (Edge Spatial Reasoning)</Link></li>
              <li><Link href="/synapse" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>Librae Synapse (Drone Swarms)</Link></li>
              <li><Link href="/computer" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>Librae Sovereign Computer</Link></li>
              <li><Link href="/tara" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>TARA (Cryptographic Rails)</Link></li>
              <li><Link href="/cahaya" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>CAHAYA (Sovereign Earth Obs)</Link></li>
              <li><Link href="/energy" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>Librae Energy (Solid-State)</Link></li>
              <li><Link href="/lato" style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s' }}>LATO (Cyber Threat Observatory)</Link></li>
            </ul>
          </div>

          {/* Col 3: Research & Platforms */}
          <div>
            <h4 style={{
              color: '#10B981',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.75rem',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
            }}>
              Research &amp; Platforms
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><Link href="/research" style={{ color: '#94A3B8', textDecoration: 'none' }}>Scientific Discovery Hub</Link></li>
              <li><Link href="/research/publications" style={{ color: '#94A3B8', textDecoration: 'none' }}>Research Publications</Link></li>
              <li><Link href="/research/agricultural" style={{ color: '#94A3B8', textDecoration: 'none' }}>Agricultural Research (Paddy)</Link></li>
              <li><Link href="/research/formulations" style={{ color: '#94A3B8', textDecoration: 'none' }}>AYUSH &amp; Formulations (AVP)</Link></li>
              <li><Link href="/research/transfer" style={{ color: '#94A3B8', textDecoration: 'none' }}>Technology Transfer &amp; Licensing</Link></li>
              <li><Link href="/kathir" style={{ color: '#34D399', textDecoration: 'none', fontWeight: 600 }}>KATHIR (Indian Agronomy) 🇮🇳</Link></li>
              <li><Link href="/lenuda" style={{ color: '#94A3B8', textDecoration: 'none' }}>LENUDA (Land Ledger &amp; EUDR)</Link></li>
              <li><Link href="/ganoderma" style={{ color: '#94A3B8', textDecoration: 'none' }}>Dr. Ganoderma (Plantation Defense)</Link></li>
            </ul>
          </div>

          {/* Col 4: Commercial & Executive Contacts */}
          <div>
            <h4 style={{
              color: '#F0D060',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.75rem',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
            }}>
              Executive Contact
            </h4>

            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#CBD5E1', fontSize: '0.85rem', fontWeight: 600, marginBottom: '2px' }}>
                Theenesan VK Kunjaayappan
              </p>
              <p style={{ color: '#64748B', fontSize: '0.74rem', marginBottom: '4px', fontFamily: 'Space Mono, monospace' }}>
                Founder &amp; Principal Systems Architect
              </p>
              <a href="mailto:theenesanvk@librae.work" onClick={() => trackEmailClick('founder', 'theenesanvk@librae.work')} style={{ color: '#38BDF8', fontSize: '0.82rem', textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}>
                theenesanvk@librae.work
              </a>
            </div>

            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#CBD5E1', fontSize: '0.85rem', fontWeight: 600, marginBottom: '2px' }}>
                Sree Balaji Sampath
              </p>
              <p style={{ color: '#64748B', fontSize: '0.74rem', marginBottom: '4px', fontFamily: 'Space Mono, monospace' }}>
                Managing Director, Librae India
              </p>
              <a href="https://sreebalajisampath.librae.work" target="_blank" rel="noopener noreferrer" onClick={() => trackLinkedInClick('india_md', 'https://sreebalajisampath.librae.work')} style={{ color: '#10B981', fontSize: '0.82rem', textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}>
                sreebalajisampath.librae.work ↗
              </a>
            </div>

            <div>
              <p style={{ color: '#64748B', fontSize: '0.74rem', marginBottom: '2px', fontFamily: 'Space Mono, monospace' }}>
                HR &amp; Corporate Administration
              </p>
              <a href="mailto:hr@librae.work" onClick={() => trackEmailClick('general', 'hr@librae.work')} style={{ color: '#F0D060', fontSize: '0.82rem', textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}>
                hr@librae.work
              </a>
            </div>
          </div>
        </div>

        {/* Ambient divider */}
        <div style={{
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(212,175,55,0.25) 30%, rgba(16,185,129,0.2) 70%, transparent)',
          marginBottom: '1.5rem',
        }} />

        {/* Bottom bar */}
        <div style={{ padding: '0 0 28px' }}>
          <p style={{
            color: '#D4AF37', fontWeight: 600, fontStyle: 'italic',
            fontSize: '0.95rem', textAlign: 'center', marginBottom: '1.25rem', letterSpacing: '0.3px',
          }}>
            &ldquo;Advanced technology. Simple words. Powerful visuals.&rdquo;
          </p>
          <div style={{
            display: 'flex', justifyContent: 'space-between',
            alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
          }}>
            <p style={{ color: '#64748B', fontSize: '0.74rem', fontFamily: 'Space Mono, monospace' }}>
              © 2026 LIBRAE AI LABS. Malaysia &amp; India (DPIIT Certified). All Rights Reserved.
            </p>
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
              <span style={{ color: '#64748B', fontSize: '0.74rem' }}>Primary: librae.work</span>
              <span style={{ color: '#64748B', fontSize: '0.74rem' }}>India: india.librae.work</span>
              <Link href="/sitemap.xml" style={{ color: '#94A3B8', fontSize: '0.74rem', textDecoration: 'none' }}>Sitemap</Link>
              <Link href="/llms.txt" style={{ color: '#94A3B8', fontSize: '0.74rem', textDecoration: 'none' }}>llms.txt</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
