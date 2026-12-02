import Link from 'next/link';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';

export const metadata = {
  title: 'Agricultural Research | Librae Research Directorate',
  description:
    'Precision agronomic intelligence, crop disease forecasting, soil moisture mapping, and blast prevention across Southeast Asia and India.',
  alternates: {
    canonical: 'https://librae.work/research/agricultural',
  },
  openGraph: {
    title: 'Agricultural Research | Librae Research Directorate',
    description:
      'Precision agronomic intelligence, crop disease forecasting, and Malaysia/ASEAN fertilizer formulations.',
    url: 'https://librae.work/research/agricultural',
    type: 'website',
  },
};

export default function AgriculturalResearchPage() {
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Research Directorate', url: '/research' },
    { name: 'Agricultural Research', url: '/research/agricultural' },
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
        <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'left', marginBottom: '1.5rem' }}>
          <Breadcrumbs items={breadcrumbs} />
        </div>
        <div style={{
          display: 'inline-block',
          padding: '6px 16px',
          borderRadius: '100px',
          background: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          color: '#34D399',
          fontSize: '0.8rem',
          fontWeight: 700,
          letterSpacing: '1px',
          textTransform: 'uppercase',
          marginBottom: '1.5rem',
        }}>
          Research Pillar 01 · Agronomy &amp; Food Security
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: '-1px',
          margin: '0 auto 1.5rem',
          maxWidth: '920px',
        }}>
          Protecting the crops that feed nations.
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.35rem)',
          color: '#94A3B8',
          maxWidth: '740px',
          margin: '0 auto 2.5rem',
          lineHeight: 1.6,
        }}>
          By combining satellite synthetic aperture radar, drone multispectral sensors, and plant biophysics, Librae predicts disease outbreaks and soil nutrient exhaustion weeks before yields are harmed.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link
            href="/kathir"
            style={{
              background: '#10B981',
              color: '#020611',
              padding: '14px 28px',
              borderRadius: '8px',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
            }}
          >
            Explore KATHIR India Agronomy Engine →
          </Link>
          <Link
            href="/contact"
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
            Request Agronomy Briefing
          </Link>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/malaysia-research-agri.jpg"
        altText="Malaysian Agricultural Formulations and Soil Research"
        badgeText="MALAYSIA & ASEAN · 14 READY FORMULATIONS"
        telemetryText="TROPICAL SOIL MANAGEMENT · ZERO RUNOFF LEACHING"
        motionType="ganoderma"
        caption="Malaysian & ASEAN precision agronomy: 14 field-ready chemical and microbial formulations engineered for tropical acid sulfate soils, peat nitrogen loss, and Musang King flowering synchronization."
      />

      {/* ── 2. Editorial Content Section ── */}
      <section style={{ background: '#F8FAFC', color: '#0F172A', padding: '100px 1.5rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ maxWidth: '720px', marginBottom: '60px' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1.5px', color: '#059669' }}>
              Active Research Programmes
            </span>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.8rem)', fontWeight: 900, lineHeight: 1.2, margin: '12px 0 20px' }}>
              From individual paddy stalks to continental river basins.
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#475569', lineHeight: 1.7 }}>
              Our computational agronomy models run continuously on regional satellite feeds to deliver actionable intelligence for agricultural cooperatives and national ministries.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌾</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Paddy Blast &amp; Sheath Blight Prediction
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Thermal and relative humidity microclimate modeling to forecast *Magnaporthe oryzae* spore germination windows 10–14 days ahead of physical crop damage.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>💧</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Root-Zone Moisture &amp; Salinity Mapping
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                L-band microwave radar penetration tracking topsoil vs sub-surface water retention to guide precision drip irrigation across arid agricultural belts.
              </p>
            </div>

            <div style={{ background: '#FFFFFF', padding: '2rem', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🌱</div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '0.75rem', color: '#0F172A' }}>
                Nutrient Deficiency Diagnostics
              </h3>
              <p style={{ color: '#64748B', lineHeight: 1.6, fontSize: '0.92rem' }}>
                Narrow-band spectral reflectance detecting early nitrogen, potassium, and magnesium exhaustion before visual yellowing occurs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2B. 14 Ready Formulations for Malaysia & ASEAN ── */}
      <section id="all-14-formulations" style={{
        maxWidth: '1200px',
        margin: '0 auto 100px',
        padding: '0 1.5rem',
      }}>
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <div style={{
            display: 'inline-block',
            background: 'rgba(16, 185, 129, 0.15)',
            color: '#34D399',
            border: '1px solid rgba(16, 185, 129, 0.35)',
            padding: '6px 16px',
            borderRadius: '100px',
            fontSize: '0.8rem',
            fontWeight: 800,
            letterSpacing: '1px',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}>
            🇲🇾 Production-Ready Formulations Portfolio
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 900, letterSpacing: '-0.5px', margin: '0 0 16px' }}>
            14 Formulations for Malaysian &amp; ASEAN Tropical Agriculture
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.1rem', maxWidth: '820px', margin: '0 auto', lineHeight: 1.6 }}>
            Engineered using Librae’s computational biophysics engine to overcome the severe physical and chemical constraints of Southeast Asian soils: hyper-acidity, intense rainfall leaching, and aggressive fungal pathogens.
          </p>
        </div>

        {/* Formulations Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '1.5rem',
        }}>
          {[
            {
              id: 'LBR-AG-01',
              title: 'Ultisol Soil Acid Neutralizer & Ca/Mg Exchange Matrix',
              category: 'Soil Acidity & Leaching Defense',
              target: 'Peninsular & Borneo Red Soils (pH 4.0–4.8)',
              action: 'Precipitates toxic soluble aluminum (Al³⁺) while re-saturating exchange sites with bio-available calcium and magnesium.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-02',
              title: 'Micro-Chelated Zinc & Boron Vascular Spray',
              category: 'Micronutrient Chelation',
              target: 'Mature Oil Palm & Coconut Plantations',
              action: 'Amino-acid complexed foliar spray preventing frond crinkling, crown rot, and sterile flower drop in humid monsoon belts.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-03',
              title: 'Reactive Rock Phosphate Solubilizing Bio-Inoculant',
              category: 'Soil Chemistry',
              target: 'High-Phosphorus Fixing Clay Soils',
              action: 'Organic acid-secreting bacterial consortium that liberates chemically bound phosphorus from iron and aluminum complexes.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-04',
              title: 'Bio-Silicate Cuticle Fortifier & Osmotic Buffer',
              category: 'Cellular Plant Defense',
              target: 'Paddy & Tropical Fruit Orchards',
              action: 'Deposits amorphous silica within leaf epidermal walls, building a physical barrier against fungal hyphae penetration.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-05',
              title: 'Organo-Mineral Slow-Release NPK Matrix (12-6-24+3MgO+TE)',
              category: 'Slow-Release Fertiliser',
              target: 'Oil Palm High-Yielding Estates',
              action: 'Lignin-bound organo-mineral granule resisting monsoon wash-off and providing continuous nutrient release over 90–120 days.',
              badge: 'Commercial Grade',
            },
            {
              id: 'LBR-AG-06',
              title: 'Peat Soil Ammoniacal Nitrogen Stabilizer',
              category: 'Tropical Peatlands',
              target: 'Sarawak & Riau Deep Peat Soils',
              action: 'Urease and nitrification inhibitors formulated for water-saturated anaerobic peat, cutting volatilization loss by 42%.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-07',
              title: 'Bio-Polymer Encapsulated Controlled-Release Urea',
              category: 'Slow-Release Fertiliser',
              target: 'High-Rainfall Tropical Catchments',
              action: 'Biodegradable agricultural polymer barrier delivering zero first-week burst leaching and linear nitrogen diffusion.',
              badge: 'Commercial Grade',
            },
            {
              id: 'LBR-AG-08',
              title: 'High-CEC Humic-Fulvic Soil Organic Regenerator',
              category: 'Soil Conditioning',
              target: 'Degraded Ex-Mining & Sandy Soils',
              action: 'Restores cation exchange capacity, aggregates fine soil particles, and boosts microbial biomass in depleted sands.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-09',
              title: 'Endophytic Ganoderma Suppressor Consortia',
              category: 'Plantation Pathology Defense',
              target: 'Oil Palm Basal Stem Rot (BSR) Hotspots',
              action: 'Synergistic *Trichoderma asperellum* and *Pseudomonas* strains that aggressively colonize root zones and inhibit *Ganoderma boninense*.',
              badge: 'Pathology Defense',
            },
            {
              id: 'LBR-AG-10',
              title: 'Chitosan Oligosaccharide Systemic Immunity Inducer',
              category: 'Bio-Fungicide',
              target: 'Seedling Nurseries & Young Palms',
              action: 'Triggers systemic acquired resistance (SAR), elevating chitinase and peroxidase enzyme defense against soilborne pathogens.',
              badge: 'Bio-Fungicide',
            },
            {
              id: 'LBR-AG-11',
              title: 'Glomus Mycorrhizal Inoculant for Sloped Terrains',
              category: 'Root Expansion',
              target: 'Terraced Rubber & Hillside Plantings',
              action: 'Expands effective absorptive root surface area by 300%, conferring extreme drought and erosion resilience on hillside estates.',
              badge: 'Field Ready',
            },
            {
              id: 'LBR-AG-12',
              title: 'Premium Musang King Flowering Synchronizer',
              category: 'High-Value Cash Crops',
              target: 'Durian Orchards (Raub, Bentong, Johor)',
              action: 'Optimizes carbohydrate-to-nitrogen ratios in terminal branch stems, stimulating uniform flower cluster emergence.',
              badge: 'High Value',
            },
            {
              id: 'LBR-AG-13',
              title: 'Polyol-Complexed Calcium Anti-Cracking Liquid Feed',
              category: 'Foliar Nutrition',
              target: 'Monsoon Fruit Maturation (Durian, Papaya)',
              action: 'Phloem-mobile calcium delivery preventing rind splitting, fruit dropping, and wet-core internal rot during torrential rainfall.',
              badge: 'Foliar Formula',
            },
            {
              id: 'LBR-AG-14',
              title: 'High-Brix Bio-Potassium Ripening Accelerator',
              category: 'Crop Quality & Yield',
              target: 'Pre-Harvest Fruit Crops',
              action: 'Accelerates sugar translocase enzymes in the final 30 days before harvest, enhancing pulp density, sweetness, and shelf-life.',
              badge: 'Commercial Grade',
            },
          ].map((f) => (
            <div
              key={f.id}
              style={{
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '16px',
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                  <span style={{ fontFamily: 'Space Mono, monospace', fontSize: '0.8rem', color: '#10B981', fontWeight: 800 }}>
                    {f.id}
                  </span>
                  <span style={{
                    fontSize: '0.7rem',
                    background: 'rgba(16, 185, 129, 0.15)',
                    color: '#34D399',
                    border: '1px solid rgba(16, 185, 129, 0.3)',
                    padding: '3px 8px',
                    borderRadius: '100px',
                    fontWeight: 700,
                  }}>
                    {f.badge}
                  </span>
                </div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '8px', lineHeight: 1.3 }}>
                  {f.title}
                </h3>
                <div style={{ fontSize: '0.78rem', color: '#D4AF37', fontWeight: 700, marginBottom: '6px' }}>
                  Target: {f.target}
                </div>
                <p style={{ fontSize: '0.85rem', color: '#94A3B8', lineHeight: 1.5, margin: 0 }}>
                  {f.action}
                </p>
              </div>
              <div style={{ marginTop: '1.25rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.72rem', color: '#64748B', fontFamily: 'Space Mono, monospace' }}>
                  {f.category}
                </span>
                <Link
                  href="/contact"
                  style={{
                    fontSize: '0.78rem',
                    color: '#10B981',
                    fontWeight: 700,
                    textDecoration: 'none',
                  }}
                >
                  Request Technical Dossier →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── 3. Bottom CTA ── */}
      <section style={{ padding: '90px 1.5rem', textAlign: 'center', background: '#030816', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 900, marginBottom: '1rem' }}>
            Partner with our agricultural research team.
          </h2>
          <p style={{ color: '#94A3B8', fontSize: '1.05rem', marginBottom: '2rem', lineHeight: 1.6 }}>
            Librae collaborates with agricultural universities, state irrigation boards, and Farmer Producer Organizations on sovereign agronomy deployments.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link
              href="/contact"
              style={{
                background: '#10B981',
                color: '#020611',
                padding: '14px 28px',
                borderRadius: '8px',
                fontWeight: 800,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              Discuss Agronomy Partnership
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
