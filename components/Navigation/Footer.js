'use client';
import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer style={{
      background: 'linear-gradient(180deg, #000A1A 0%, #000510 100%)',
      borderTop: '1px solid rgba(212,175,55,0.15)',
      padding: '75px 0 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Ambient background glow */}
      <div style={{
        position: 'absolute',
        bottom: '-100px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '700px',
        height: '350px',
        background: 'radial-gradient(ellipse, rgba(212,175,55,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2.5rem', marginBottom: '3.5rem' }}>
          
          {/* Brand & Dual Legal Entities */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.25rem', textDecoration: 'none' }}>
              <div style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                overflow: 'hidden',
                border: '1px solid rgba(212,175,55,0.4)',
                background: 'radial-gradient(circle, #001f4d 0%, #000A1A 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 0 15px rgba(212, 175, 55, 0.2)',
              }}>
                <Image src="/librae-logo-nav.png" alt="LIBRAE AI LABS" width={44} height={44} style={{ objectFit: 'contain', width: '90%', height: '90%' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <span style={{
                  fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.1rem',
                  background: 'linear-gradient(135deg,#D4AF37,#F0D060)',
                  WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                }}>LIBRAE AI LABS</span>
                <span style={{ fontSize: '0.62rem', color: '#10b981', fontFamily: 'Space Mono, monospace', letterSpacing: '1.2px', textTransform: 'uppercase', fontWeight: 700 }}>
                  Advanced Technology Portfolio
                </span>
              </div>
            </Link>

            <p style={{ color: '#8090b0', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
              Advanced technology. Simple words. Powerful visuals. Building sovereign computational systems, machine intelligence, and planet-scale discovery.
            </p>

            {/* Entity Stamps */}
            <div style={{
              display: 'flex', flexDirection: 'column', gap: '8px',
              padding: '12px 14px', background: 'rgba(212,175,55,0.06)',
              border: '1px solid rgba(212,175,55,0.2)', borderRadius: '8px',
              fontFamily: 'Space Mono, monospace', fontSize: '0.68rem', color: '#CBD5E1',
              marginBottom: '1rem',
            }}>
              <div>
                <span style={{ color: '#D4AF37', fontWeight: 700, display: 'block' }}>LIBRAE AI LABS SDN. BHD. (Malaysia)</span>
                <span style={{ color: '#94A3B8' }}>Co. Reg. No. 202601025362 (1687459-T)</span>
              </div>
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '6px' }}>
                <span style={{ color: '#10B981', fontWeight: 700, display: 'block' }}>LIBRAE AI LABS PRIVATE LIMITED (India)</span>
                <span style={{ color: '#94A3B8' }}>DPIIT Certified Enterprise · Ministry of Commerce</span>
              </div>
            </div>
          </div>

          {/* Technology Portfolio */}
          <div>
            <h5 style={{ color: '#D4AF37', marginBottom: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontFamily: 'Space Mono, monospace' }}>Technologies</h5>
            {[
              { href: '/lia', label: 'LIA (AI Action Security)' },
              { href: '/lei', label: 'LEI (Edge Spatial Reasoning)' },
              { href: '/synapse', label: 'Librae Synapse (Drone Swarms)' },
              { href: '/computer', label: 'Librae Computer (In-Memory)' },
              { href: '/tara', label: 'TARA (Financial Infrastructure)' },
              { href: '/cahaya', label: 'CAHAYA (Satellite Intelligence)' },
              { href: '/energy', label: 'Librae Energy (Earth-Abundant)' },
              { href: '/lato', label: 'LATO (Threat Observatory)' },
            ].map(l => (
              <Link key={l.href} href={l.href} style={{
                display: 'block', color: '#8090b0', textDecoration: 'none',
                fontSize: '0.82rem', marginBottom: '0.55rem', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#D4AF37'}
                onMouseLeave={e => e.target.style.color = '#8090b0'}>
                {l.label}
              </Link>
            ))}
          </div>

          {/* Live Production Platforms */}
          <div>
            <h5 style={{ color: '#10B981', marginBottom: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontFamily: 'Space Mono, monospace' }}>Live Platforms</h5>
            {[
              { href: 'https://lato.librae.work', label: 'LATO Threat Portal ↗' },
              { href: 'https://lenuda.librae.work', label: 'LENUDA Land Intelligence ↗' },
              { href: 'https://drganoderma.librae.work', label: 'Dr. Ganoderma Crop Defense ↗' },
              { href: '/india', label: 'Librae India Hub (KATHIR) 🇮🇳' },
              { href: 'https://sreebalajisampath.librae.work', label: 'MD Sree Balaji Sampath ↗' },
            ].map(l => (
              <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : '_self'} rel="noopener noreferrer" style={{
                display: 'block', color: '#A0B0CC', textDecoration: 'none',
                fontSize: '0.82rem', marginBottom: '0.55rem', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#10B981'}
                onMouseLeave={e => e.target.style.color = '#A0B0CC'}>
                {l.label}
              </a>
            ))}
          </div>

          {/* Direct Leadership & Contact */}
          <div>
            <h5 style={{ color: '#D4AF37', marginBottom: '1rem', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.5px', fontFamily: 'Space Mono, monospace' }}>Global Inquiries</h5>
            
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ color: '#CBD5E1', fontSize: '0.85rem', fontWeight: 600, marginBottom: '2px' }}>
                Theenesan VK Kunjaayappan
              </p>
              <p style={{ color: '#64748B', fontSize: '0.74rem', marginBottom: '4px', fontFamily: 'Space Mono, monospace' }}>
                Global Commercial &amp; Architecture
              </p>
              <a href="mailto:theenesanvk@librae.work" style={{ color: '#38BDF8', fontSize: '0.82rem', textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}>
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
              <a href="https://sreebalajisampath.librae.work" target="_blank" rel="noopener noreferrer" style={{ color: '#10B981', fontSize: '0.82rem', textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}>
                sreebalajisampath.librae.work ↗
              </a>
            </div>

            <div>
              <p style={{ color: '#64748B', fontSize: '0.74rem', marginBottom: '2px', fontFamily: 'Space Mono, monospace' }}>
                HR &amp; Corporate Administration
              </p>
              <a href="mailto:hr@librae.work" style={{ color: '#F0D060', fontSize: '0.82rem', textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}>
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
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
              <span style={{ color: '#64748B', fontSize: '0.74rem' }}>Primary: librae.work</span>
              <span style={{ color: '#64748B', fontSize: '0.74rem' }}>India: india.librae.work</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
