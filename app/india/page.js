'use client';
import Link from 'next/link';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import { trackIndiaInquiry, trackEmailClick } from '@/lib/analytics';

export default function IndiaPage() {
  return (
    <div style={{ background: '#000A1A', color: '#F0F4FF', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* ──────── 1. HERO SECTION ──────── */}
      <section style={{
        position: 'relative',
        paddingTop: '130px',
        paddingBottom: '80px',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(212, 175, 55, 0.15)',
        background: 'radial-gradient(circle at 50% 20%, #062013 0%, #000A1A 70%)',
      }}>
        {/* Ambient gold/emerald glow */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          right: '15%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <Breadcrumbs items={[
              { name: 'Home', url: '/' },
              { name: 'India Hub (DPIIT)', url: '/india' },
            ]} />
          </div>

          {/* Institutional DPIIT Recognition Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '6px 18px',
            background: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.4)',
            borderRadius: '100px',
            marginBottom: '1.5rem',
          }}>
            <span style={{ fontSize: '0.85rem' }}>🇮🇳</span>
            <span style={{
              color: '#F0D060',
              fontSize: '0.74rem',
              fontFamily: 'Space Mono, monospace',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              LIBRAE AI LABS PRIVATE LIMITED · DPIIT RECOGNIZED
            </span>
          </div>

          <h1 style={{
            fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
            fontWeight: 800,
            lineHeight: 1.15,
            marginBottom: '1.5rem',
            fontFamily: 'Outfit, sans-serif',
            maxWidth: '960px',
          }}>
            Your next great discovery could begin before your first laboratory experiment.
          </h1>

          <p style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
            color: '#10B981',
            fontWeight: 600,
            marginBottom: '1.25rem',
            fontFamily: 'Outfit, sans-serif',
          }}>
            From the farms that feed us to the science that shapes our future.
          </p>

          <p style={{
            color: '#A0B0CC',
            fontSize: '1.08rem',
            lineHeight: 1.8,
            maxWidth: '740px',
            marginBottom: '2.5rem',
          }}>
            Librae AI Labs Private Limited bridges high-performance computational biophysics and spatial agronomy with India&apos;s premier universities, agricultural boards, and pharmaceutical innovators. By simulating molecular kinetics and satellite crop health in-silico, we accelerate discoveries before capital is committed to wet labs.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a
              href="#kathir"
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                color: '#000A1A',
                fontWeight: 800,
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.9rem',
              }}
            >
              Explore Our Work in India
            </a>
            <a
              href="mailto:sreebalajisampath@librae.work,theenesanvk@librae.work"
              onClick={() => {
                trackEmailClick('india_md', 'sreebalajisampath@librae.work');
                trackIndiaInquiry('executive_briefing', 'hero_cta');
              }}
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
              Talk to Our India Team ✉
            </a>
          </div>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <div style={{ paddingTop: '50px' }}>
        <CinematicVisualHero
          imageSrc="/media/india-research-lab.jpg"
          altText="Librae AI Labs India Sovereign Deeptech Research Facility"
          badgeText="LIBRAE INDIA · DPIIT PRIVATE LIMITED"
          telemetryText="CERT: DIPP196884 · SOVEREIGN RESEARCH LAB"
          motionType="ayush"
          caption="Sovereign Indian deeptech operations: Librae AI Labs Private Limited anchors advanced computing, biophysical formulation validation, and space-based agriculture across the subcontinent."
        />
      </div>

      {/* ──────── 2. CORPORATE IDENTITY & LEADERSHIP SECTION ──────── */}
      <section style={{ padding: '60px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', background: 'rgba(0, 15, 38, 0.5)' }}>
        <div className="container">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}>
            {/* Entity Block */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid rgba(212, 175, 55, 0.25)',
            }}>
              <div style={{ fontSize: '0.72rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                LEGAL COMMERCIAL ENTITY
              </div>
              <h4 style={{ fontSize: '1.2rem', color: '#F0F4FF', marginBottom: '6px' }}>Librae AI Labs Private Limited</h4>
              <p style={{ fontSize: '0.85rem', color: '#A0B0CC', lineHeight: 1.5 }}>
                Incorporated under the Companies Act in the Republic of India. Officially recognized by the Department for Promotion of Industry and Internal Trade (DPIIT), Ministry of Commerce &amp; Industry.
              </p>
            </div>

            {/* Leadership Block */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}>
              <div style={{ fontSize: '0.72rem', color: '#10B981', fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                INDIAN MANAGING DIRECTOR
              </div>
              <h4 style={{ fontSize: '1.2rem', color: '#F0F4FF', marginBottom: '4px' }}>Sree Balaji Sampath</h4>
              <div style={{ fontSize: '0.8rem', color: '#D4AF37', fontFamily: 'Space Mono, monospace', marginBottom: '10px' }}>
                Managing Director · DPIIT (DIPP196884) · StartupTN Grant Awardee
              </div>
              <p style={{ fontSize: '0.85rem', color: '#A0B0CC', lineHeight: 1.5, marginBottom: '14px' }}>
                Leading subcontinent operations, StartupTN grant-backed initiatives, and institutional research with Tamil Nadu Agricultural University (TNAU), ATP Coimbatore, and premier Tamil Nadu universities deploying Librae&apos;s computational engine.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <a
                  href="mailto:sreebalajisampath@librae.work"
                  style={{
                    fontSize: '0.85rem',
                    color: '#34D399',
                    fontFamily: 'Space Mono, monospace',
                    textDecoration: 'none',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  sreebalajisampath@librae.work ✉
                </a>
                <a
                  href="https://sreebalajisampath.librae.work"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: '0.8rem',
                    color: '#94A3B8',
                    fontFamily: 'Space Mono, monospace',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  Visit Managing Director Profile ↗
                </a>
              </div>
            </div>

            {/* Corporate Inquiries */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <div style={{ fontSize: '0.72rem', color: '#94A3B8', fontFamily: 'Space Mono, monospace', marginBottom: '6px' }}>
                ADMINISTRATIVE &amp; TALENT
              </div>
              <h4 style={{ fontSize: '1.2rem', color: '#F0F4FF', marginBottom: '6px' }}>Corporate Liaison</h4>
              <p style={{ fontSize: '0.85rem', color: '#A0B0CC', lineHeight: 1.5, marginBottom: '10px' }}>
                For administrative, operational, recruitment, or academic institutional coordination:
              </p>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.85rem', color: '#F0D060' }}>
                HR &amp; Admin: <a href="mailto:hr@librae.work" style={{ color: '#F0D060', textDecoration: 'underline' }}>hr@librae.work</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── 3. KATHIR — INTELLIGENCE FOR INDIA'S LAND ──────── */}
      <section id="kathir" style={{ padding: '90px 0', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, rgba(0, 15, 38, 0.8) 100%)',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            borderRadius: '16px',
            padding: 'clamp(2rem, 4vw, 3.5rem)',
          }}>
            <div style={{
              display: 'inline-flex',
              padding: '4px 14px',
              borderRadius: '100px',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              color: '#34D399',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.74rem',
              fontWeight: 700,
              marginBottom: '1rem',
            }}>
              REGIONAL AGRICULTURAL INTELLIGENCE
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginBottom: '1rem' }}>
              KATHIR: Intelligence for India&apos;s Land.
            </h2>

            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', lineHeight: 1.7, maxWidth: '820px', marginBottom: '2rem' }}>
              <strong>KATHIR</strong> is the sovereign Indian packaging and adaptation of our battle-tested <strong>CAHAYA</strong> Earth observation engine. While powered by the same planetary radar and multispectral core, KATHIR is retrained specifically on Indian agronomy—tailored for local soil taxonomy, monsoon microclimates, Kharif and Rabi crop calendars, and available in native Indian languages (Tamil, Hindi, Telugu, Kannada, and regional vernaculars) for farmers, FPOs, and state agricultural boards.
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1rem',
              marginBottom: '2rem',
            }}>
              {[
                { title: 'CAHAYA Planetary Core', desc: 'Sentinel-1/2, Cartosat, and radar multispectral fusion engineered for persistent cloud-penetrating surveillance.' },
                { title: 'Indian Agronomy Retraining', desc: 'Models tuned for alluvial, black regur, and red soils, monitoring paddy blast, moisture stress, and yield forecasting.' },
                { title: 'Native Vernacular Interfaces', desc: 'Direct accessibility in Tamil, Hindi, Telugu, Kannada, and other regional languages for local field usability.' },
                { title: 'Air-Gapped Rural Edge', desc: 'Runs locally on low-cost rural field tablets without requiring continuous high-bandwidth internet connectivity.' },
              ].map((item, idx) => (
                <div key={idx} style={{
                  background: 'rgba(0, 0, 0, 0.3)',
                  padding: '1.25rem',
                  borderRadius: '10px',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                }}>
                  <div style={{ color: '#F0D060', fontWeight: 700, fontSize: '0.95rem', marginBottom: '6px' }}>{item.title}</div>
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
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            }}>
              <span style={{ fontSize: '0.82rem', color: '#94A3B8', fontFamily: 'Space Mono, monospace' }}>
                Engineered by Librae AI Labs Private Limited (DPIIT Certified) for Indian agricultural sovereignty.
              </span>
              <a
                href="mailto:sreebalajisampath@librae.work?subject=Inquiry%20regarding%20KATHIR"
                style={{
                  background: '#10B981',
                  color: '#000A1A',
                  fontWeight: 800,
                  padding: '10px 20px',
                  borderRadius: '6px',
                  textDecoration: 'none',
                  fontFamily: 'Space Mono, monospace',
                  fontSize: '0.82rem',
                }}
              >
                Discuss KATHIR Deployment ✉
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── 4. FOUR PILLARS OF INDIAN FRONTIER SCIENCE ──────── */}
      <section style={{ padding: '90px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span style={{
              fontSize: '0.75rem',
              fontFamily: 'Space Mono, monospace',
              color: '#D4AF37',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              fontWeight: 700,
            }}>
              SCIENTIFIC SOVEREIGNTY
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 800, marginTop: '8px' }}>
              Four Pillars of Indian Innovation
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem',
          }}>
            {/* Pillar 1: Paddy & Crop Research */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '2rem',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>🌾</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '10px' }}>
                Paddy &amp; Agricultural Research (TNAU Collaboration)
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#A0B0CC', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                Better knowledge for the crops that feed India. Working closely with Tamil Nadu Agricultural University (TNAU), we investigate challenges in crop nutrition, water optimization, soil salinity, and blast disease, combining botanical chemistry with advanced computational modelling.
              </p>
              <Link
                href="/research/agricultural"
                style={{ color: '#D4AF37', fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}
              >
                Explore Agricultural Research →
              </Link>
            </div>

            {/* Pillar 2: Research for Universities & PhDs */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '2rem',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>🔬</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '10px' }}>
                Services for Universities &amp; Scientists
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#A0B0CC', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                Partnering with universities across Tamil Nadu to run extensive scientific research through Librae&apos;s computational engine. Before committing years to expensive physical trials, researchers simulate molecular physics, candidate formulations, and complex agronomic trials in silico.
              </p>
              <Link
                href="/research"
                style={{ color: '#10B981', fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}
              >
                View Scientific Discovery Hub →
              </Link>
            </div>

            {/* Pillar 3: AYUSH & Formulation Discovery */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '2rem',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>🌿</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '10px' }}>
                AYUSH &amp; Shastric Formulation Innovation
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#A0B0CC', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                Validating classical Ayurvedic medicine with biophysical precision. Led from Coimbatore, our computational directorate conducts transdermal PBPK modeling, Hansen solubility stratum corneum simulations, synergistic botanical interaction mapping, and bovine biomaterial scaffold research in collaboration with premier Shastric institutions.
              </p>
              <Link
                href="/research/formulations"
                style={{ color: '#38BDF8', fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}
              >
                Explore Formulation Discovery →
              </Link>
            </div>

            {/* Pillar 4: Technology Transfer */}
            <div style={{
              background: 'rgba(0, 20, 50, 0.6)',
              padding: '2rem',
              borderRadius: '14px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '10px' }}>🤝</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: '#F0F4FF', marginBottom: '10px' }}>
                Technology Transfer in India
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#A0B0CC', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                From scientific discovery to Indian industry. We collaborate with Indian manufacturers, OEM partners, and industrial leaders to license intellectual property and manufacture breakthrough technologies locally under Make In India.
              </p>
              <Link
                href="/research/transfer"
                style={{ color: '#F0D060', fontSize: '0.85rem', fontWeight: 700, textDecoration: 'none', fontFamily: 'Space Mono, monospace' }}
              >
                Discuss Technology Transfer →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ──────── 5. COMMERCIAL ENGAGEMENT BANNER ──────── */}
      <section style={{
        padding: '70px 0',
        background: 'linear-gradient(180deg, rgba(0, 15, 38, 0.8) 0%, #000A1A 100%)',
        borderTop: '1px solid rgba(212, 175, 55, 0.2)',
      }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1rem' }}>
            Ready to Build India&apos;s Next Great Discovery?
          </h2>
          <p style={{ color: '#A0B0CC', maxWidth: '640px', margin: '0 auto 2rem', fontSize: '1rem', lineHeight: 1.6 }}>
            Connect directly with our Indian leadership team or schedule a private executive briefing on sovereign deployments.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="mailto:theenesanvk@librae.work?cc=sreebalajisampath@librae.work&subject=Librae%20India%20Executive%20Briefing"
              onClick={() => {
                trackEmailClick('founder', 'theenesanvk@librae.work');
                trackIndiaInquiry('executive_briefing', 'footer_cta');
              }}
              style={{
                background: 'linear-gradient(135deg, #D4AF37, #B8860B)',
                color: '#000A1A',
                fontWeight: 800,
                padding: '14px 28px',
                borderRadius: '8px',
                textDecoration: 'none',
                fontFamily: 'Space Mono, monospace',
                fontSize: '0.9rem',
              }}
            >
              Request Private Executive Briefing
            </a>
            <Link
              href="/"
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
              Return to Global Portal
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
