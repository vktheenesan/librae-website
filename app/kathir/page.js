import Link from 'next/link';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

export const metadata = {
  title: 'KATHIR | Sovereign Indian Agricultural Intelligence & Soil Radar',
  description:
    "India's soil seen from space. Regional agronomy intelligence engine retrained on Indian agro-climatic zones and native languages.",
  alternates: {
    canonical: 'https://librae.work/kathir',
  },
  openGraph: {
    title: 'KATHIR | Sovereign Indian Agricultural Intelligence',
    description:
      'Regional agronomy intelligence engine for Indian soil, crop blast forecasting, and moisture telemetry.',
    url: 'https://librae.work/kathir',
    type: 'website',
  },
};

export default function KathirPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Regional Engines', url: '/intelligence-overview' },
    { name: 'KATHIR (India)', url: '/kathir' },
  ];

  return (
    <div style={{ background: '#020611', color: '#F8FAFC', minHeight: '100vh', paddingTop: '80px' }}>
      {/* ── 1. Hero Section (First Screen Rule) ── */}
      <section style={{
        padding: '90px 1.5rem 70px',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'left', marginBottom: '1.5rem' }}>
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 18px',
          borderRadius: '100px',
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.35)',
          color: '#FBBF24',
          fontSize: '0.78rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B' }} />
          KATHIR · Sovereign Indian Agronomy · In Deployment Preparation
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          India&apos;s soil. Seen from space.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          KATHIR is the sovereign Indian edition of our CAHAYA space-observation engine. Retrained on Indian soil types and regional crop cycles, it delivers disease forecasts, water alerts, and yield projections directly in native languages like Tamil, Hindi, and Telugu.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/cahaya"
            style={{
              background: '#F59E0B',
              color: '#020611',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Explore Core CAHAYA Engine →
          </Link>
          <Link
            href="/india"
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
            Librae India Hub &amp; DPIIT
          </Link>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/kathir-india-agronomy.jpg"
        altText="KATHIR Sovereign Indian Agronomy and Radar Sensing"
        badgeText="KATHIR · SOVEREIGN INDIAN AGRONOMY"
        telemetryText="ICAR SOIL ZONES · 12 REGIONAL LANGUAGES"
        motionType="cahaya"
        caption="Sovereign Indian agrarian intelligence: Tailored for Indian agro-climatic zones, monsoon patterns, and smallholder farmer empowerment in native regional languages."
      />

      {/* ── 2. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#B45309' }}>
              Built for Bharat
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              Why India requires specialized sovereign agronomy models.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Western satellite platforms are calibrated for massive mono-crop prairies in North America. Indian agriculture is defined by millions of smallholder farms with diverse intercropping, monsoon moisture shifts, and distinct black cotton and red soils.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🗣️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Vernacular Language First
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Alerts and crop management advisories are generated natively in Tamil, Hindi, Telugu, Kannada, and Marathi—allowing farmers and village cooperatives to act without translation barriers.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌧️</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Monsoon Cloud Penetration
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                During intense Kharif monsoons, optical cameras see only white cloud banks. KATHIR uses Synthetic Aperture Radar (SAR) to see straight through heavy cloud cover to measure soil moisture 24/7.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🇮🇳</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Make In India &amp; DPIIT Aligned
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Developed and deployed under Librae AI Labs Pvt Ltd (Coimbatore, Tamil Nadu), adhering strictly to India’s National Geospatial Policy and local data residency standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Bottom CTA ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Deploy KATHIR in your state or district.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Our Coimbatore team works directly with State Agriculture Departments, Sugar Mills, and Agri-Credit institutions on district-level evaluations.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#F59E0B',
                color: '#020611',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Request KATHIR District Pilot
            </Link>
            <a
              href="mailto:theenesanvk@librae.work?subject=KATHIR%20India%20Pilot"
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
              Contact Coimbatore Office
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
