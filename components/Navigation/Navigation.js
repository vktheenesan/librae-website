'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { trackBriefingRequest } from '@/lib/analytics';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [techOpen, setTechOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);
  const pathname = usePathname();
  const techTimeoutRef = useRef(null);
  const researchTimeoutRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const technologies = [
    { href: '/lia', name: 'LIA', desc: 'Deterministic AI execution security & sub-ms interdiction' },
    { href: '/lei', name: 'LEI', desc: '1.58-bit ternary edge spatial reasoning (<1.5W)' },
    { href: '/synapse', name: 'Synapse', desc: 'Decentralized peer-to-peer drone swarm coordination' },
    { href: '/computer', name: 'Librae Computer', desc: 'Cellular in-memory SRAM architecture without bus bottleneck' },
    { href: '/tara', name: 'TARA', desc: 'High-assurance cryptographic financial settlement rails' },
    { href: '/cahaya', name: 'CAHAYA', desc: 'Air-gapped satellite Earth observation desktop platform' },
    { href: '/energy', name: 'Librae Energy', desc: 'Earth-abundant non-flammable solid-state battery storage' },
    { href: '/lato', name: 'LATO', desc: 'Sovereign cyber threat intelligence & dark-web reconnaissance' },
  ];

  const platforms = [
    { href: '/lenuda', name: 'LENUDA', desc: 'Cloud land intelligence ledger & EUDR compliance', external: false },
    { href: '/ganoderma', name: 'Dr. Ganoderma', desc: 'Pre-symptomatic plantation disease investigation', external: false },
  ];

  const researchLinks = [
    { href: '/research', name: 'Scientific Discovery Hub', desc: 'Computational hypothesis screening & physics validation' },
    { href: '/research/publications', name: 'Research Publications', desc: 'Preprints, benchmark datasets, and technical reports' },
    { href: '/research/agricultural', name: 'Agricultural Research', desc: 'Paddy blast, root hydration, and soil salinity modeling' },
    { href: '/research/formulations', name: 'AYUSH & Formulations', desc: 'Biophysical PBPK validation of classical botanical medicine' },
    { href: '/research/transfer', name: 'Technology Transfer', desc: 'Commercialization pipelines & Make In India licensing' },
  ];

  return (
    <nav className={scrolled ? 'scrolled' : ''} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(0, 10, 26, 0.95)' : 'rgba(0, 10, 26, 0.82)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
      transition: 'all 0.3s ease',
    }}>
      {/* Subtle top gold rim */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, transparent, #D4AF37 20%, #D4AF37 80%, transparent)',
        opacity: scrolled ? 1 : 0.6,
      }} />

      <div style={{
        maxWidth: '1380px',
        margin: '0 auto',
        padding: '0 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '74px',
      }}>
        {/* Logo + Wordmark */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', flexShrink: 0 }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            overflow: 'hidden',
            border: '1px solid rgba(212,175,55,0.4)',
            background: 'radial-gradient(circle, #001f4d 0%, #000A1A 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 0 15px rgba(212, 175, 55, 0.2)',
          }}>
            <Image
              src="/librae-logo-nav.png"
              alt="LIBRAE AI LABS"
              width={42}
              height={42}
              style={{ objectFit: 'contain', width: '90%', height: '90%' }}
              priority
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 800,
              fontSize: '1.15rem',
              background: 'linear-gradient(135deg, #D4AF37, #F0D060)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.3px',
            }}>
              LIBRAE AI LABS
            </span>
            <span style={{
              fontSize: '0.62rem',
              color: '#10B981',
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              Global Labs &amp; Technology
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }} className="desktop-nav">
          {/* Technologies Dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => {
              if (techTimeoutRef.current) clearTimeout(techTimeoutRef.current);
              setTechOpen(true);
            }}
            onMouseLeave={() => {
              techTimeoutRef.current = setTimeout(() => setTechOpen(false), 200);
            }}
          >
            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                background: techOpen ? 'rgba(212,175,55,0.1)' : 'transparent',
                color: techOpen ? '#D4AF37' : '#CBD5E1',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              Technologies
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: techOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>

            {/* Dropdown Menu */}
            {techOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: '-100px',
                width: '580px',
                background: 'rgba(0, 12, 32, 0.98)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                borderRadius: '12px',
                padding: '1.25rem',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.7)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '10px',
                zIndex: 1001,
              }}>
                <div style={{ gridColumn: '1 / -1', paddingBottom: '6px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.68rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                    CORE SOVEREIGN ENGINES
                  </span>
                  <Link href="/#technologies" onClick={() => setTechOpen(false)} style={{ fontSize: '0.72rem', color: '#38BDF8', textDecoration: 'none' }}>
                    View Portfolio Overview →
                  </Link>
                </div>

                {technologies.map(t => (
                  <Link
                    key={t.href}
                    href={t.href}
                    onClick={() => setTechOpen(false)}
                    style={{
                      padding: '8px 10px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      background: pathname === t.href ? 'rgba(212,175,55,0.1)' : 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      transition: 'all 0.15s ease',
                      display: 'block',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(212,175,55,0.08)';
                      e.currentTarget.style.borderColor = 'rgba(212,175,55,0.25)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = pathname === t.href ? 'rgba(212,175,55,0.1)' : 'rgba(255,255,255,0.02)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                    }}
                  >
                    <div style={{ color: '#F0F4FF', fontSize: '0.85rem', fontWeight: 700, marginBottom: '2px' }}>{t.name}</div>
                    <div style={{ color: '#94A3B8', fontSize: '0.72rem', lineHeight: 1.35 }}>{t.desc}</div>
                  </Link>
                ))}

                <div style={{ gridColumn: '1 / -1', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', gap: '10px' }}>
                  {platforms.map(p => (
                    <Link
                      key={p.href}
                      href={p.href}
                      onClick={() => setTechOpen(false)}
                      style={{
                        flex: 1,
                        padding: '6px 10px',
                        background: 'rgba(16, 185, 129, 0.08)',
                        border: '1px solid rgba(16, 185, 129, 0.25)',
                        borderRadius: '6px',
                        textDecoration: 'none',
                      }}
                    >
                      <span style={{ color: '#10B981', fontWeight: 700, fontSize: '0.8rem' }}>{p.name} ↗</span>
                      <p style={{ color: '#94A3B8', fontSize: '0.68rem', margin: '2px 0 0' }}>{p.desc}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Research & Discovery Dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => {
              if (researchTimeoutRef.current) clearTimeout(researchTimeoutRef.current);
              setResearchOpen(true);
            }}
            onMouseLeave={() => {
              researchTimeoutRef.current = setTimeout(() => setResearchOpen(false), 200);
            }}
          >
            <button
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '8px 12px',
                borderRadius: '6px',
                border: 'none',
                background: researchOpen ? 'rgba(212,175,55,0.1)' : 'transparent',
                color: researchOpen ? '#D4AF37' : '#CBD5E1',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: 'inherit',
                transition: 'all 0.2s',
              }}
            >
              Research &amp; Science
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: researchOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                <path d="M6 9l6 6 6-6"/>
              </svg>
            </button>

            {/* Research Dropdown Menu */}
            {researchOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                left: '-80px',
                width: '420px',
                background: 'rgba(0, 12, 32, 0.98)',
                backdropFilter: 'blur(24px)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                borderRadius: '12px',
                padding: '1.25rem',
                boxShadow: '0 15px 40px rgba(0, 0, 0, 0.7)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                zIndex: 1001,
              }}>
                <div style={{ paddingBottom: '6px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontSize: '0.68rem', color: '#10B981', fontFamily: 'Space Mono, monospace', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>
                    FRONTIER COMPUTATIONAL SCIENCE
                  </span>
                </div>

                {researchLinks.map(r => (
                  <Link
                    key={r.href}
                    href={r.href}
                    onClick={() => setResearchOpen(false)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      background: pathname === r.href ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(255,255,255,0.04)',
                      transition: 'all 0.15s ease',
                      display: 'block',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(16,185,129,0.08)';
                      e.currentTarget.style.borderColor = 'rgba(16,185,129,0.25)';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = pathname === r.href ? 'rgba(16,185,129,0.1)' : 'rgba(255,255,255,0.02)';
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.04)';
                    }}
                  >
                    <div style={{ color: '#F0F4FF', fontSize: '0.85rem', fontWeight: 700, marginBottom: '2px' }}>{r.name}</div>
                    <div style={{ color: '#94A3B8', fontSize: '0.72rem', lineHeight: 1.35 }}>{r.desc}</div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* India Hub */}
          <Link
            href="/india"
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: pathname === '/india' ? '#34D399' : '#CBD5E1',
              background: pathname === '/india' ? 'rgba(16,185,129,0.12)' : 'transparent',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            India Hub 🇮🇳
          </Link>

          {/* About */}
          <Link
            href="/about"
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: pathname === '/about' ? '#D4AF37' : '#CBD5E1',
              background: pathname === '/about' ? 'rgba(212,175,55,0.1)' : 'transparent',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            About
          </Link>

          {/* Contact */}
          <Link
            href="/contact"
            style={{
              padding: '8px 12px',
              borderRadius: '6px',
              textDecoration: 'none',
              fontSize: '0.84rem',
              fontWeight: 600,
              color: pathname === '/contact' ? '#D4AF37' : '#CBD5E1',
              background: pathname === '/contact' ? 'rgba(212,175,55,0.1)' : 'transparent',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap',
            }}
          >
            Contact
          </Link>
        </div>

        {/* Right Action: Briefing Request */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }} className="nav-right">
          <a
            href="mailto:theenesanvk@librae.work?subject=Executive%20Briefing%20Inquiry"
            onClick={() => trackBriefingRequest('executive_briefing', 'navbar_desktop')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '9px 18px',
              background: 'linear-gradient(135deg, rgba(212,175,55,0.18), rgba(16,185,129,0.18))',
              border: '1px solid rgba(212,175,55,0.4)',
              borderRadius: '8px',
              color: '#F0D060',
              fontFamily: 'Space Mono, monospace',
              fontWeight: 700,
              fontSize: '0.78rem',
              textDecoration: 'none',
              transition: 'all 0.25s ease',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = '0 0 20px rgba(212,175,55,0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            ✉ Briefing Request
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: '1px solid rgba(212,175,55,0.3)',
            borderRadius: '8px',
            padding: '8px',
            cursor: 'pointer',
            color: '#D4AF37',
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div style={{
        background: 'rgba(0,10,26,0.98)',
        backdropFilter: 'blur(24px)',
        borderTop: '1px solid rgba(212,175,55,0.1)',
        padding: menuOpen ? '1.5rem 1.5rem 2.5rem' : '0 1.5rem',
        maxHeight: menuOpen ? '85vh' : '0',
        overflowY: 'auto',
        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {menuOpen && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <div style={{ fontSize: '0.7rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
                Core Technologies
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                {technologies.map(t => (
                  <Link
                    key={t.href}
                    href={t.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      padding: '8px 10px',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      color: '#E2E8F0',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                    }}
                  >
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.7rem', color: '#10B981', fontFamily: 'Space Mono, monospace', fontWeight: 700, marginBottom: '8px', textTransform: 'uppercase' }}>
                Scientific Discovery
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {researchLinks.map(r => (
                  <Link
                    key={r.href}
                    href={r.href}
                    onClick={() => setMenuOpen(false)}
                    style={{
                      padding: '8px 10px',
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      color: '#E2E8F0',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                    }}
                  >
                    {r.name}
                  </Link>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '12px' }}>
              <Link href="/india" onClick={() => setMenuOpen(false)} style={{ color: '#34D399', fontSize: '0.95rem', fontWeight: 700, textDecoration: 'none' }}>
                India Hub &amp; KATHIR 🇮🇳
              </Link>
              <Link href="/about" onClick={() => setMenuOpen(false)} style={{ color: '#E2E8F0', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none' }}>
                About Librae
              </Link>
              <Link href="/contact" onClick={() => setMenuOpen(false)} style={{ color: '#E2E8F0', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none' }}>
                Contact &amp; Support Node
              </Link>
            </div>

            <a
              href="mailto:theenesanvk@librae.work?subject=Executive%20Briefing%20Inquiry"
              onClick={() => setMenuOpen(false)}
              style={{
                marginTop: '0.5rem',
                textAlign: 'center',
                padding: '12px 22px',
                background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                borderRadius: '8px',
                color: '#000A1A',
                fontFamily: 'Space Mono, monospace',
                fontWeight: 800,
                fontSize: '0.88rem',
                textDecoration: 'none',
              }}
            >
              ✉ Request Executive Briefing
            </a>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 1060px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
