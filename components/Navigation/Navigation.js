'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/#technologies', label: 'Technology' },
  { href: '/lia', label: 'LIA' },
  { href: '/lei', label: 'LEI' },
  { href: '/cahaya', label: 'CAHAYA' },
  { href: '/lenuda', label: 'LENUDA' },
  { href: '/india', label: 'India Hub 🇮🇳' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''} style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? 'rgba(0, 10, 26, 0.94)' : 'rgba(0, 10, 26, 0.75)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
        transition: 'background 0.3s, border-color 0.3s',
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
          maxWidth: '1360px',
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

            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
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

          {/* Desktop Nav Links */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="desktop-nav">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    textDecoration: 'none',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    letterSpacing: '0.2px',
                    color: isActive ? '#D4AF37' : '#A0B0CC',
                    background: isActive ? 'rgba(212,175,55,0.1)' : 'transparent',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = '#D4AF37';
                    e.target.style.background = 'rgba(212,175,55,0.08)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.target.style.color = '#A0B0CC';
                      e.target.style.background = 'transparent';
                    }
                  }}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Right Action: Contact Commercial Lead */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexShrink: 0 }} className="nav-right">
            <a
              href="mailto:theenesanvk@librae.work?subject=Executive%20Briefing%20Inquiry"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '9px 18px',
                background: 'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(16,185,129,0.15))',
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

        {/* Mobile Dropdown */}
        <div style={{
          background: 'rgba(0,10,26,0.98)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(212,175,55,0.1)',
          padding: menuOpen ? '1rem 2rem 2rem' : '0 2rem',
          maxHeight: menuOpen ? '500px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), padding 0.3s ease',
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block',
                padding: '12px 0',
                textDecoration: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                color: pathname === link.href ? '#D4AF37' : '#A0B0CC',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="mailto:theenesanvk@librae.work?subject=Executive%20Briefing%20Inquiry"
            onClick={() => setMenuOpen(false)}
            style={{
              marginTop: '1.25rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 22px',
              background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
              borderRadius: '8px',
              color: '#000A1A',
              fontFamily: 'Space Mono, monospace',
              fontWeight: 800,
              fontSize: '0.85rem',
              textDecoration: 'none',
            }}
          >
            ✉ Request Briefing
          </a>
        </div>

        <style>{`
          @media (max-width: 1024px) {
            .desktop-nav { display: none !important; }
            .mobile-menu-btn { display: flex !important; }
          }
        `}</style>
      </nav>
    </>
  );
}
