'use client';
import { useState } from 'react';
import Link from 'next/link';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';

export default function LenudaPage() {
  const [hectares, setHectares] = useState(5000);
  const [canopy, setCanopy] = useState(85);
  const [valuationRate, setValuationRate] = useState(55); // $35 - $80 range

  // Calculation formula based on real ecological carbon coefficients
  // 1 hectare of tropical forest absorbs ~10 tonnes of CO2 per year depending on canopy density
  const tonnesPerHectare = (canopy / 100) * 11.2;
  const totalTonnes = Math.round(hectares * tonnesPerHectare);
  const estimatedRevenue = Math.round(totalTonnes * valuationRate);
  const feePerHectare = 5.00; // $5 per hectare fee
  const complianceCost = Math.round(hectares * feePerHectare);
  const netValue = estimatedRevenue - complianceCost;

  return (
    <>
      {/* Hero */}
      <section className="page-hero hero-bg grid-bg terrain-grid" style={{ position: 'relative', overflow: 'hidden', textAlign: 'center', padding: '100px 1.5rem 70px' }}>
        {/* Ambient orbs */}
        <div className="glow-orb glow-orb-emerald" style={{ width: '500px', height: '500px', top: '-80px', left: '-100px' }} />
        <div className="glow-orb glow-orb-gold" style={{ width: '300px', height: '300px', bottom: '-60px', right: '10%', opacity: 0.12 }} />

        <div className="container" style={{ position:'relative', zIndex:1, maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            <Breadcrumbs items={[
              { name: 'Home', url: '/' },
              { name: 'Sovereign Products', url: '/intelligence-overview' },
              { name: 'LENUDA (Environmental Ledger)', url: '/lenuda' },
            ]} />
          </div>

          <div className="badge" style={{ marginBottom:'1.5rem', background: 'rgba(46,139,87,0.12)', borderColor: 'rgba(46,139,87,0.3)', color: '#3EAB6C' }}>
            🌱 LENUDA · ENVIRONMENTAL INTELLIGENCE LEDGER
          </div>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-1px',
            margin: '0 auto 1.5rem',
            maxWidth: '960px',
          }}>
            Know what is changing before it becomes a problem.
          </h1>
          <p style={{
            fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
            color: '#34D399',
            fontWeight: 600,
            maxWidth: '740px',
            margin: '0 auto 1rem',
            lineHeight: 1.5,
          }}>
            Persistent environmental digital twins with cryptographic auditability.
          </p>
          <p style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.15rem)',
            color: '#94A3B8',
            maxWidth: '740px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}>
            Forestry concessions, agricultural supply chains, and sovereign land managers face escalating EUDR deforestation regulations and aggressive greenwashing scrutiny. LENUDA connects continuous orbital observation with SHA-256 Merkle proofs, giving your enterprise indisputable regulatory compliance and early environmental risk intelligence.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://lenuda.librae.work/Login" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'linear-gradient(135deg,#2E8B57,#1E5C3A)', padding: '14px 28px' }}>
              🔗 Login to LENUDA (lenuda.librae.work) →
            </a>
            <Link href="/contact" className="btn-secondary" style={{ borderColor: 'rgba(46,139,87,0.4)', color: '#3EAB6C', padding: '14px 28px' }}>
              Request Access
            </Link>
          </div>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/lenuda-subsea-rov.jpg"
        altText="LENUDA Environmental and Deep Ocean Observatory"
        badgeText="LENUDA · PLANETARY OBSERVATORY"
        telemetryText="CANOPY & SUBSEA TELEMETRY · SHA-256 SEALED"
        motionType="lenuda"
        caption="From tropical rainforest canopies to deep abyssal sea floors: LENUDA verifies ecological health and carbon capture with audit-grade mathematical certainty."
      />

      {/* Product Details */}
      <section className="section-padding" style={{ background: '#000A1A' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '4rem', marginBottom: '4rem' }}>
            <div className="glass-card" style={{ padding: '2.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,#2E8B57,transparent)' }} />
              <h3 style={{ color: '#2E8B57', fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 800 }}>Persistent Digital Twins</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                LENUDA translates raw multi-spectral satellite imagery and concessions boundaries into a persistent, living 3D digital twin of your land asset. By executing automated temporal scans, LENUDA identifies forest boundaries, canopy health deterioration, and carbon absorption rate changes dynamically.
              </p>
            </div>
            
            <div className="glass-card" style={{ padding: '2.5rem', position: 'relative' }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: 'linear-gradient(90deg,#7B4AFF,transparent)' }} />
              <h3 style={{ color: '#7B4AFF', fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 800 }}>Cryptographic Proof of Reality</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                Every data package submitted—from GeoJSON concession vectors to LiDAR metrics—is sealed using SHA-256. These hashes are compiled into Merkle trees and recorded on the Polygon L2 ledger, creating an immutable, audit-ready forensic paper trail. Zero greenwashing. Zero data manipulation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verification Loop */}
      <section className="section-padding" style={{ background: 'linear-gradient(180deg,#000A1A,#001133)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <h2 className="section-title">The Multi-Stage Verification Loop</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 600, margin: '0 auto' }}>
              Ecological data is systematically ingested, validated, and finalized into certified, transaction-ready carbon assets.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '1.25rem' }}>
            {[
              { num: '01', title: 'Boundary Ingestion', desc: 'Concession vectors (KML, Shapefile) are ingested, cleaned, and projection-aligned.' },
              { num: '02', title: 'Baseline Scans', desc: 'Retrospective satellite imagery scans verify zero deforestation history since Dec 2020.' },
              { num: '03', title: 'Continuous Audit', desc: 'Weekly Sentinel-1 radar and Sentinel-2 optical imagery sweeps check for canopy loss.' },
              { num: '04', title: 'SHA-256 Sealing', desc: 'Ecological metrics and verified bounds are hashed to generate forensic receipts.' },
              { num: '05', title: 'L2 Attestation', desc: 'Merkle root hashes are written to the blockchain ledger, locking in carbon value.' }
            ].map((step, i) => (
              <div key={i} className="glass-card" style={{ padding: '1.75rem', position: 'relative', background: 'rgba(0,16,40,0.5)' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#2E8B57', fontFamily: 'Space Mono, monospace', marginBottom: '1rem' }}>
                  {step.num}
                </div>
                <h4 style={{ color: '#E0E2E5', fontSize: '0.95rem', marginBottom: '0.5rem', fontWeight: 700 }}>{step.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.6, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Carbon Calculator */}
      <section className="section-padding grid-bg" style={{ background: '#000A1A' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: '5rem', alignItems: 'center' }}>
            <div>
              <div className="accent-line" />
              <h2 className="section-title">Carbon Credit Valuation Engine</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                Use our interactive valuation calculator to project the carbon capture capacity and estimated annual credit valuation of your land concession.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Hectares Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#A0B0CC', fontSize: '0.85rem', fontWeight: 600 }}>Concession Size (Hectares)</span>
                    <span style={{ fontFamily: 'Space Mono, monospace', color: '#2E8B57', fontWeight: 'bold' }}>{hectares.toLocaleString()} ha</span>
                  </div>
                  <input type="range" min="100" max="50000" step="100" value={hectares} onChange={e => setHectares(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#2E8B57' }} />
                </div>

                {/* Canopy Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#A0B0CC', fontSize: '0.85rem', fontWeight: 600 }}>Average Canopy Density (%)</span>
                    <span style={{ fontFamily: 'Space Mono, monospace', color: '#2E8B57', fontWeight: 'bold' }}>{canopy}%</span>
                  </div>
                  <input type="range" min="20" max="100" step="5" value={canopy} onChange={e => setCanopy(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#2E8B57' }} />
                </div>

                {/* Price Slider */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ color: '#A0B0CC', fontSize: '0.85rem', fontWeight: 600 }}>Market Credit Value (USD / Tonne)</span>
                    <span style={{ fontFamily: 'Space Mono, monospace', color: '#2E8B57', fontWeight: 'bold' }}>${valuationRate} / t</span>
                  </div>
                  <input type="range" min="35" max="80" step="1" value={valuationRate} onChange={e => setValuationRate(Number(e.target.value))}
                    style={{ width: '100%', accentColor: '#2E8B57' }} />
                </div>
              </div>
            </div>

            {/* Calculations Output */}
            <div className="glass-card gold-glow" style={{ padding: '3rem', border: '1px solid rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.02)' }}>
              <h3 style={{ color: '#D4AF37', fontSize: '1.2rem', marginBottom: '1.5rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 800 }}>
                Valuation Projection
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Annual Carbon Sequestered:</span>
                  <span style={{ color: 'var(--text-primary)', fontWeight: 'bold', fontFamily: 'Space Mono, monospace' }}>{totalTonnes.toLocaleString()} tCO₂</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Gross Credit Valuation:</span>
                  <span style={{ color: '#2E8B57', fontWeight: 'bold', fontFamily: 'Space Mono, monospace' }}>${estimatedRevenue.toLocaleString()}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Verification Platform Fee:</span>
                  <span style={{ color: '#FF6B6B', fontWeight: 'bold', fontFamily: 'Space Mono, monospace' }}>-${complianceCost.toLocaleString()}</span>
                </div>
                <hr style={{ border: 0, borderTop: '1px solid rgba(255,255,255,0.08)', margin: '5px 0' }} />
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#D4AF37', fontSize: '1rem', fontWeight: 'bold' }}>Net Annual Ecological Value:</span>
                  <span style={{ color: '#D4AF37', fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Space Mono, monospace' }}>${netValue.toLocaleString()}</span>
                </div>
              </div>

              <div style={{ marginTop: '2.5rem' }}>
                <Link href="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center', background: '#D4AF37', borderColor: '#D4AF37', color: '#000A1A' }}>
                  Secure Your Land Assets
                </Link>
                <p style={{ color: '#607090', fontSize: '0.7rem', textAlign: 'center', marginTop: '10px', margin: '10px 0 0' }}>
                  Platform fee locked at $5.00/ha. Replaces expensive traditional consultants.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 9-POINT EXECUTIVE AEO BLOCK ── */}
      <ProductAEOBlock
        productName="Librae LENUDA"
        whatIsIt="LENUDA is an environmental digital twin and immutable carbon audit ledger powered by satellite observation, LiDAR point clouds, and cryptographic blockchain attestations."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Voluntary carbon markets and corporate ESG claims suffer from rampant greenwashing, unverified baseline math, and retrospective regulatory fines under EUDR deforestation rules."
        howItWorks="LENUDA calculates forest canopy density and biomass volume across 10m satellite pixels, anchoring periodic environmental hashes into Polygon L2 smart contracts with SHA-256 Merkle proofs."
        whoNeedsIt="Forestry concessionaires, palm oil estates, commercial carbon credit originators, institutional ESG funds, and national conservation ministries."
        commercialBenefits={[
          'Audit-grade European Union Deforestation Regulation (EUDR) compliance telemetry.',
          'Replaces expensive legacy manual forestry auditing with continuous orbital verification.',
          'Immutable SHA-256 Merkle proofs protect organizations against greenwashing litigation.',
          'Direct monetization of verified carbon offsets with clear ecological provenance.',
        ]}
        whatMakesItDifferent="Unlike static PDF ESG consultant reports, LENUDA provides live orbital digital twins with permanent on-chain mathematical verification."
        currentReadiness="Commercial Platform Active. Serving enterprise land concessions via lenuda.librae.work."
        howToEngage="Log in to the live portal at lenuda.librae.work or request an enterprise land audit."
        contactHref="/contact"
      />

      {/* ── FAQ ACCORDION ── */}
      <FAQAccordion
        title="Frequently Answered Questions about LENUDA"
        faqs={[
          {
            question: 'How does LENUDA measure carbon absorption from space?',
            answer: 'LENUDA combines Copernicus Sentinel-2 multispectral imagery (NDVI, NDRE) with all-weather Sentinel-1 Synthetic Aperture Radar (SAR). By correlating canopy reflectance and radar backscatter with verified tropical biomass coefficients (11.2 tonnes CO2/ha/yr for dense canopies), it generates audit-grade absorption estimates.',
          },
          {
            question: 'Does LENUDA provide compliance verification for EUDR (EU Deforestation Regulation)?',
            answer: 'Yes. LENUDA establishes auditable historical baselines from December 2020 onward, generating geolocated plot boundary polygons and continuous satellite change-detection reports required by EU import authorities.',
          },
          {
            question: 'What is the role of blockchain in LENUDA?',
            answer: 'To prevent retrospective alteration of environmental records, periodic canopy health scores and deforestation verification hashes are sealed into Polygon L2 smart contracts via SHA-256 Merkle roots, ensuring non-repudiable audit trails.',
          },
          {
            question: 'How does LENUDA compare in cost to traditional boots-on-the-ground auditing?',
            answer: 'Traditional forestry consultants charge tens of thousands of dollars per survey with months of delay. LENUDA delivers continuous orbital monitoring starting at $5.00/hectare with real-time digital access.',
          },
        ]}
      />

      {/* Platform redirect */}
      <section style={{ padding: '90px 0', background: 'linear-gradient(180deg,#000A1A,#001A33)', borderTop: '1px solid rgba(46,139,87,0.1)', position: 'relative', overflow: 'hidden' }}>
        {/* Emerald ambient glow */}
        <div className="glow-orb glow-orb-emerald" style={{ width: '500px', height: '500px', top: '-100px', left: '50%', transform: 'translateX(-50%)', opacity: 0.08 }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="badge" style={{ marginBottom: '1.5rem', background: 'rgba(46,139,87,0.1)', borderColor: 'rgba(46,139,87,0.25)', color: '#3EAB6C', margin: '0 auto 1.5rem' }}>
            🔍 Live Environmental Ledger
          </div>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)', color: 'var(--text-primary)', marginBottom: '1.25rem', fontFamily: 'Outfit, sans-serif', fontWeight: 800 }}>
            Access the LENUDA Platform
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: 580, margin: '0 auto 2.5rem', lineHeight: 1.8 }}>
            Review national ecological asset distributions, check on-chain Merkle audit logs, and coordinate environmental workspaces in real-time.
          </p>

          {/* Dual CTA */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
            <a href="https://lenuda.librae.work/Login" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'linear-gradient(135deg,#2E8B57,#1E6B42)', fontSize: '1rem', padding: '15px 36px' }}>
              🔗 Login · lenuda.librae.work
            </a>
            <a href="/contact" className="btn-secondary" style={{ borderColor: 'rgba(46,139,87,0.4)', color: '#3EAB6C' }}>
              🧠 Talk to BAYU
            </a>
          </div>

          {/* Social proof row */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', flexWrap: 'wrap' }}>
            {[
              { value: '12+', label: 'Active Projects' },
              { value: '3M ha', label: 'Monitored Area' },
              { value: 'SHA-256', label: 'Sealed Data' },
            ].map((item, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Space Mono, monospace', color: '#2E8B57', fontSize: '1.3rem', fontWeight: 700 }}>{item.value}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '1px', marginTop: '4px' }}>{item.label}</div>
              </div>
            ))}
          </div>

          <p style={{ color: '#607090', fontSize: '0.72rem', marginTop: '2rem', fontFamily: 'Space Mono, monospace' }}>
            lenuda.librae.work · Secured via Polygon L2 cryptographic attestations
          </p>
        </div>
      </section>
    </>
  );
}
