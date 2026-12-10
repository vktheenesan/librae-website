import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'About Librae | Born in Malaysia. Built for the World.',
  description: 'Meet Librae AI Labs, a technology company from Malaysia and India building safer AI, smarter machines, land intelligence, scientific research and energy technology.',
  keywords: [
    'about Librae AI Labs',
    'Malaysian deep technology company',
    'Librae AI Labs Malaysia',
    'Librae AI Labs India',
    'sovereign technology company',
  ],
  alternates: {
    canonical: 'https://librae.work/about',
  },
  openGraph: {
    title: 'About Librae | Born in Malaysia. Built for the World.',
    description: 'Meet the people and technology behind Librae AI Labs.',
    url: 'https://librae.work/about',
    type: 'website',
    images: [{
      url: 'https://librae.work/media/librae_ai_labs_technology_across_frontiers-all_in_one.png',
      width: 1672,
      height: 941,
      alt: 'Librae AI Labs technology across multiple frontiers',
    }],
  },
};

export default function AboutPage() {
  const institutionalMilestones = [
    {
      badge: '🇲🇾 Malaysian Origin & Innovation',
      title: 'Perak & Kuala Lumpur Headquarters',
      desc: 'Librae AI Labs Sdn. Bhd. (Co. Reg. 202601025362 · 1687459-T). Cradle Fund MYStartup ED32 Challenge live contestant, featured in the NICE 2026 KLCC Future Entrepreneurs Showcase, and official applicant to the Malaysia Book of Records.',
    },
    {
      badge: '🇮🇳 India Sovereign Operations',
      title: 'Librae AI Labs Pvt Ltd (DPIIT Certified)',
      desc: 'Startup India recognized entity (DIPP196884) and StartupTN Grant Awardee. Led by Managing Director Sree Balaji Sampath in collaboration with Tamil Nadu Agricultural University (TNAU) and AVP Coimbatore.',
    },
    {
      badge: '🏆 International Recognition',
      title: 'Fluxx AI Leadership Award Winner & NIA AIMspire Nominee',
      desc: 'Winner of the Fluxx AI Leadership Award honored on the global stage at Okada Manila, and Nominee for the National Innovation Agency (NIA) AIMspire deep-tech accelerator in Thailand for breakthrough deterministic edge compute and zero-water sovereign computing architectures.',
    },
    {
      badge: '🌿 National Agronomy & Industry Alignment',
      title: 'MPOB Formulation & National Pilot Readiness',
      desc: 'Developing specialized Ganoderma bio-fungicide formulations and Dr. Ganoderma hyperspectral early detection in alignment with Malaysian Palm Oil Board (MPOB) standards, preparing CAHAYA and LENUDA for nationwide adoption.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── 1. Hero Section ── */}
      <section style={{
        padding: '90px 1.5rem 70px',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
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
          About Librae AI Labs
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          Born in Malaysia. Built for the world.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          Librae AI Labs is an international technology company engineering sovereign artificial intelligence, edge robotics, and computational biophysics. We solve the hard physical limitations of computing, energy, and agriculture.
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
            Partner with Librae
          </Link>
          <a
            href="mailto:theenesanvk@librae.work"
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
            Email Executive Team
          </a>
        </div>
      </section>

      {/* ── 2. Founder & Principal Systems Architect Spotlight ── */}
      <section style={{ maxWidth: '1100px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span style={{ fontSize: '0.8rem', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700 }}>
            Leadership Directorate
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 900, marginTop: '8px' }}>
            Systems Architect &amp; Founder
          </h2>
        </div>

        <div
          style={{
            background: 'linear-gradient(145deg, rgba(11, 20, 42, 0.8) 0%, rgba(5, 10, 24, 0.95) 100%)',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            borderRadius: '24px',
            overflow: 'hidden',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2.5rem',
            alignItems: 'center',
            padding: '2.5rem',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
          }}
        >
          {/* Authentic Portrait Framing */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                maxWidth: '360px',
                aspectRatio: '3/4',
                borderRadius: '18px',
                overflow: 'hidden',
                border: '2px solid rgba(212, 175, 55, 0.4)',
                boxShadow: '0 12px 30px rgba(0, 0, 0, 0.6), 0 0 25px rgba(212, 175, 55, 0.15)',
                background: '#0B132B',
              }}
            >
              <Image
                src="/media/theenesan.png"
                alt="Theenesan VK Kunjaayappan - Founder & Principal Systems Architect"
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
                priority
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  left: '12px',
                  right: '12px',
                  background: 'rgba(2, 6, 17, 0.85)',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  padding: '8px 14px',
                  borderRadius: '10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '0.75rem', color: '#D4AF37', fontWeight: 700 }}>
                  🇲🇾 Founder &amp; Architect
                </span>
                <span style={{ fontSize: '0.7rem', color: '#94A3B8', fontFamily: 'Space Mono, monospace' }}>
                  Batu Gajah, Perak
                </span>
              </div>
            </div>
          </div>

          {/* Biography & Engineering Pedigree */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <div style={{
                display: 'inline-block',
                background: 'rgba(212, 175, 55, 0.15)',
                color: '#F0D060',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                padding: '4px 12px',
                borderRadius: '100px',
                fontSize: '0.75rem',
                fontWeight: 700,
                marginBottom: '1rem',
              }}>
                Cradle MYStartup ED32 Live Contestant · NICE 2026 KLCC · NIA AIMspire Nominee (Thailand) · Fluxx AI Award (Manila)
              </div>
              <h3 style={{ fontSize: '2.2rem', fontWeight: 900, margin: '0 0 6px', color: '#F8FAFC', letterSpacing: '-0.5px' }}>
                Theenesan VK Kunjaayappan
              </h3>
              <div style={{ fontSize: '1.05rem', color: '#D4AF37', fontWeight: 700 }}>
                Founder &amp; Principal Systems Architect
              </div>
              <div style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: '2px' }}>
                Librae AI Labs Sdn. Bhd. (Co. Reg. No. 202601025362 · 1687459-T)
              </div>
            </div>

            <p style={{ fontSize: '0.98rem', color: '#CBD5E1', lineHeight: 1.7, margin: 0 }}>
              Born in Batu Gajah, Perak. Systems architect specializing in deterministic non-drifting machine intelligence, 1.58-bit ternary edge kernels, cellular compute-in-memory SRAM architectures, and spatial physics simulations. Under his technical leadership, Librae has advanced breakthroughs in zero-water sovereign computing, air-gapped satellite Earth observation, and biophysical formulation modeling—leading research on specialized Ganoderma formulations in alignment with MPOB standards and preparing CAHAYA and LENUDA for nationwide adoption.
            </p>

            <div style={{
              display: 'flex',
              gap: '1rem',
              flexWrap: 'wrap',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              marginTop: '0.5rem',
            }}>
              <a
                href="https://www.linkedin.com/in/theenesanvk/"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(56, 189, 248, 0.1)',
                  color: '#38BDF8',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                LinkedIn Profile ↗
              </a>
              <a
                href="mailto:theenesanvk@librae.work"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: 'rgba(212, 175, 55, 0.1)',
                  color: '#F0D060',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                  padding: '10px 18px',
                  borderRadius: '8px',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                }}
              >
                theenesanvk@librae.work ✉
              </a>
            </div>

            {/* Subcontinent Gateway Note */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.5)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              borderRadius: '12px',
              padding: '14px 18px',
              marginTop: '0.5rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '10px',
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px' }}>
                  🇮🇳 Indian Sovereign Operations
                </div>
                <div style={{ fontSize: '0.85rem', color: '#94A3B8', marginTop: '2px' }}>
                  Librae AI Labs Pvt Ltd is led by Managing Director Sree Balaji Sampath (DPIIT Certified).
                </div>
              </div>
              <Link
                href="/india"
                style={{
                  color: '#34D399',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                Explore India Hub →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Ivory Editorial Section: Origin & Institutional Rigor ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#B45309' }}>
              Institutional Footprint
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Rooted in sovereign law, backed by proven awards.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Librae does not operate as an anonymous software agency. We maintain legal entities, recognized corporate registrations, and bilateral research partnerships across Malaysia and India.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
            {institutionalMilestones.map((m) => (
              <div
                key={m.title}
                style={{
                  background: '#FFFFFF',
                  padding: '2.2rem 2rem',
                  borderRadius: '12px',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
                  border: '1px solid #E2E8F0',
                }}
              >
                <span style={{ fontSize: '0.78rem', color: '#0284C7', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {m.badge}
                </span>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, margin: '10px 0 12px', color: '#0F172A' }}>
                  {m.title}
                </h3>
                <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem', margin: 0 }}>
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Commercial Engagement Call to Action ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Build the future of deep technology with us.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            For corporate governance, institutional investor relations, or government agency partnerships, contact our global headquarters.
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
              Contact Global Directorate
            </Link>
            <a
              href="mailto:hr@librae.work"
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
              Administration (hr@librae.work)
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
