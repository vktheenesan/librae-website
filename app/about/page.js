import Image from 'next/image';
import Link from 'next/link';

export const metadata = {
  title: 'About Librae | Born in Malaysia. Built for the World.',
  description: 'Librae AI Labs develops sovereign artificial intelligence, edge robotics, and computational biophysics for high-consequence global environments.',
};

export default function AboutPage() {
  const leadership = [
    {
      name: 'Theenesan VK Kunjaayappan',
      role: 'Founder & Principal Systems Architect',
      entity: 'Librae AI Labs Sdn. Bhd. (Malaysia)',
      bio: 'Born in Batu Gajah, Perak. Systems architect specializing in deterministic non-drifting machine intelligence, 1.58-bit ternary edge kernels, and spatial physics simulations. Winner of the Fluxx Regional Leadership in AI Award and nominee at NIA AIMspire (Okada Manila).',
      image: '/founder.png',
      linkedin: 'https://www.linkedin.com/in/theenesan-kunjaayappan-6bb064270/',
      badge: 'Fluxx AI Leadership Winner',
    },
    {
      name: 'Sree Balaji Sampath',
      role: 'Managing Director',
      entity: 'Librae AI Labs Pvt Ltd (India)',
      bio: 'Leading sovereign technology transfer, DPIIT startup recognition, Make In India manufacturing alignments, and biophysical Shastric formulation validation with heritage partners including The Arya Vaidya Pharmacy (AVP Coimbatore).',
      image: '/media/leadership_sree_balaji.png', // authentic portrait slot
      linkedin: 'https://sreebalajisampath.librae.work',
      badge: 'DPIIT & Sovereign Transfer Lead',
    },
  ];

  const institutionalMilestones = [
    {
      badge: '🇲🇾 Malaysian Origin',
      title: 'Perak & Kuala Lumpur Headquarters',
      desc: 'Librae AI Labs Sdn. Bhd. incorporated under Co. Reg. No. 202601025362 (1687459-T). Active participant in regional innovation programs including Cradle Fund and Northern Corridor Economic Region (NCER Penang) initiatives.',
    },
    {
      badge: '🇮🇳 India Sovereign Entity',
      title: 'Librae AI Labs Pvt Ltd (Coimbatore, Tamil Nadu)',
      desc: 'Registered under DPIIT (Department for Promotion of Industry and Internal Trade) Startup India, driving localized agronomic intelligence (KATHIR) and transdermal PBPK biophysical research.',
    },
    {
      badge: '🏆 International Recognition',
      title: 'Fluxx Leadership Award & NIA AIMspire',
      desc: 'Selected on the global stage at Okada Manila for breakthroughs in edge AI compute density and zero-water consumption sovereign computing architecture.',
    },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── 1. Hero Section (First Screen Rule: Headline + max 2 short sentences) ── */}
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

      {/* ── 2. Leadership Section ── */}
      <section style={{ maxWidth: '1200px', margin: '0 auto 90px', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.8rem', color: '#D4AF37', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: 700 }}>
            Executive Directorate
          </span>
          <h2 style={{ fontSize: '2.4rem', fontWeight: 900, marginTop: '8px' }}>
            Principals Driving Sovereign Technology
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2.5rem' }}>
          {leadership.map((l) => (
            <div
              key={l.name}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              {/* Portrait Slot */}
              <div style={{ position: 'relative', height: '320px', width: '100%', background: '#0B132B' }}>
                <Image
                  src={l.image}
                  alt={l.name}
                  fill
                  style={{ objectFit: 'cover', objectPosition: 'center top' }}
                />
                <div style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  background: 'rgba(0, 0, 0, 0.7)',
                  color: '#D4AF37',
                  border: '1px solid rgba(212, 175, 55, 0.4)',
                  padding: '4px 12px',
                  borderRadius: '100px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                }}>
                  {l.badge}
                </div>
              </div>

              {/* Bio & Details */}
              <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.4rem', fontWeight: 800, margin: '0 0 4px', color: '#F8FAFC' }}>
                    {l.name}
                  </h3>
                  <div style={{ fontSize: '0.88rem', color: '#D4AF37', fontWeight: 700, marginBottom: '2px' }}>
                    {l.role}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: '#94A3B8', marginBottom: '1rem' }}>
                    {l.entity}
                  </div>
                  <p style={{ fontSize: '0.92rem', color: '#CBD5E1', lineHeight: 1.6, margin: 0 }}>
                    {l.bio}
                  </p>
                </div>

                <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
                  <a
                    href={l.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: '#38BDF8',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                    }}
                  >
                    View Executive Profile ↗
                  </a>
                </div>
              </div>
            </div>
          ))}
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
