'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import CinematicVisualHero from '@/components/Cinematic/CinematicVisualHero';
import Breadcrumbs from '@/components/SEO/Breadcrumbs';
import ProductAEOBlock from '@/components/SEO/ProductAEOBlock';
import FAQAccordion from '@/components/SEO/FAQAccordion';
import { trackDocumentDownload } from '@/lib/analytics';

export default function CahayaPage() {
  const [trialForm, setTrialForm] = useState({ name: '', email: '', entity: '' });
  const [trialLoading, setTrialLoading] = useState(false);
  const [trialToken, setTrialToken] = useState(null);
  const [trialError, setTrialError] = useState(null);
  const [detectedOS, setDetectedOS] = useState(null);
  const [activeStep, setActiveStep] = useState(null);
  const [checkoutLoading, setCheckoutLoading] = useState(null);
  const [workspaceTab, setWorkspaceTab] = useState(0);

  // Auto-detect user's OS on mount
  useEffect(() => {
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('mac')) setDetectedOS('macOS');
    else if (ua.includes('win')) setDetectedOS('Windows');
    else if (ua.includes('linux')) setDetectedOS('Linux');
    else setDetectedOS('Windows');
  }, []);

  const handleRequestTrial = async (e) => {
    e.preventDefault();
    setTrialLoading(true);
    setTrialError(null);
    try {
      const res = await fetch('/api/trial', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(trialForm),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to generate token');
      }
      const data = await res.json();
      setTrialToken(data.token);
    } catch (err) {
      setTrialError(err.message || 'Handshake failed. License server offline.');
    } finally {
      setTrialLoading(false);
    }
  };

  const handleDownload = async (platform, filename) => {
    trackDocumentDownload(`CAHAYA_${platform}_${filename}`, `/downloads/${filename}`);
    try {
      await fetch('/api/telemetry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: `download_cahaya_${platform.toLowerCase()}`,
          domain: 'website',
          metadata: { platform, file: filename },
        }),
      });
    } catch (err) {
      console.error('Telemetry handshake failed:', err);
    }
    const link = document.createElement('a');
    link.href = `/downloads/${filename}`;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCheckout = (tier) => {
    window.location.href = `/contact?tier=${encodeURIComponent(tier)}`;
  };

  const domains = [
    { title: 'Agriculture & ESG', icon: '🌾', desc: 'EU Deforestation Regulation (EUDR) boundary auditing & RSPO compliance verification.' },
    { title: 'Mining & Resources', icon: '⛏️', desc: 'JORC Code 2012 mineral tonnage mapping, stockpile volumetric calculations.' },
    { title: 'Urban Planning', icon: '🏙️', desc: 'Zoning Floor Area Ratio (FAR) compliance, building shadow casting simulations.' },
    { title: 'Defense & Security', icon: '🛡️', desc: 'Zero-egress terrain hazard, route obstruction modeling, SCIF-grade viewsheds.' },
    { title: 'Maritime & Coastal', icon: '🚢', desc: 'High-fidelity bathymetry processing, S-57 contours, shoreline drift modeling.' },
    { title: 'Environmental', icon: '🌿', desc: 'EPA-compliant EIA simulations and local pollutant dispersion routes.' },
    { title: 'Energy & Renewables', icon: '⚡', desc: 'Solar GHI and Wind Weibull distribution mapping for asset siting.' },
    { title: 'Infrastructure', icon: '🏗️', desc: 'Corridor utility pipeline surveys, rail alignment deformation monitoring.' },
    { title: 'Forestry & Carbon', icon: '🌲', desc: 'Canopy Height Models (CHM) from LiDAR and Verra VCS carbon credit calculation.' },
    { title: 'Emergency Response', icon: '🚨', desc: 'Active flood inundation routing, wildfire propagation paths, evacuation simulation.' },
  ];

  const downloadFiles = {
    macOS: { file: 'cahaya-macos-universal.zip', label: '🍏 macOS Universal', ext: '.zip', size: '~3.2 MB' },
    Windows: { file: 'cahaya-windows-setup.zip', label: '💻 Windows Setup', ext: '.zip', size: '3.2 MB' },
    Linux: { file: 'cahaya-linux.zip', label: '🐧 Linux Standalone', ext: '.zip', size: '3.2 MB' },
  };

  const gettingStarted = [
    { step: 1, title: 'Download CAHAYA', desc: 'Click the download button for your operating system. The installer includes everything you need.', time: '~30 seconds' },
    { step: 2, title: 'Run the Installer', desc: 'Extract and run the setup script — it creates a Python virtual environment and installs all dependencies automatically.', time: '~2 minutes' },
    { step: 3, title: 'Choose Your Industry Domain', desc: 'On first launch, select from 10 specialized industry domains. Each comes with tailored AI models, compliance templates, and analysis workflows.', time: '~1 minute' },
    { step: 4, title: 'Enter Your Trial Token', desc: 'Request a free 30-day trial token below, or enter your purchased license key. CAHAYA binds to your hardware fingerprint automatically.', time: '~30 seconds' },
    { step: 5, title: 'AI Resources Download', desc: 'CAHAYA downloads domain-specific AI model weights and spatial data packages. Grab a coffee ☕ — this runs automatically in the background.', time: '~10-15 minutes' },
  ];

  const pricing = [
    {
      tier: 'CAHAYA Professional',
      stripeKey: 'professional',
      price: '$5,000 – $8,000',
      period: 'per seat / year',
      audience: 'Consultants, ESG firms, and independent engineering teams',
      includes: ['Core 3D spatial simulation engine', 'Choice of 1–3 industry domain packs', 'Local WebGPU-accelerated compute', 'Standard regulatory methodology library', 'Self-service license token activation'],
      color: '#4A9EFF',
    },
    {
      tier: 'CAHAYA Enterprise',
      stripeKey: 'enterprise',
      price: '$18,000 / seat / yr',
      subPrice: 'or $75,000 Organization license',
      period: 'annually recurring',
      audience: 'Plantation groups, mining firms, and national infrastructure operators',
      includes: ['All 10 industry domain specializations', 'Full volumetric & physics simulation suite', '100% offline deployment capability', 'Multi-project team workspaces', 'Automated compliance document generation'],
      color: '#D4AF37',
      featured: true,
    },
    {
      tier: 'CAHAYA Dedicated',
      stripeKey: 'dedicated',
      price: '$250,000 – $2M+',
      period: 'annual custom engagement',
      audience: 'Governments, defense agencies, and critical utility administrators',
      includes: ['Strict air-gapped, zero-egress hardware installation', 'Bespoke national regulatory methodology frameworks', 'Dedicated, security-cleared deployment engineers', 'Classified environment configuration', 'Custom local reasoning alignment'],
      color: '#2E8B57',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="page-hero hero-bg grid-bg" style={{ textAlign: 'center', padding: '90px 1.5rem 70px' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1, maxWidth: '1000px', margin: '0 auto' }}>
          <div style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            <Breadcrumbs items={[
              { name: 'Home', url: '/' },
              { name: 'Sovereign Products', url: '/intelligence-overview' },
              { name: 'CAHAYA (Spatial Intelligence)', url: '/cahaya' },
            ]} />
          </div>

          <div className="badge" style={{ marginBottom: '1.5rem' }}>🛰️ CAHAYA · DESKTOP SPATIAL INTELLIGENCE</div>
          <h1 style={{
            fontSize: 'clamp(2.5rem, 5.5vw, 4.4rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-1px',
            margin: '0 auto 1.5rem',
          }}>
            See your world differently. Decide with greater intelligence.
          </h1>
          <p style={{
            fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
            color: '#34D399',
            fontWeight: 600,
            maxWidth: '740px',
            margin: '0 auto 1rem',
            lineHeight: 1.5,
          }}>
            Your land. Seen from space. Air-gapped spatial reasoning with zero cloud egress.
          </p>
          <p style={{
            fontSize: 'clamp(1.05rem, 1.8vw, 1.15rem)',
            color: '#94A3B8',
            maxWidth: '740px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.7,
          }}>
            National land registries, defense operators, and plantation conglomerates cannot risk exposing sovereign spatial data to third-party overseas clouds. CAHAYA runs on local desktop silicon, fusing orbital radar, multispectral telemetry, and local tensor geometry so your leadership decides with uncompromising certainty.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="#download" className="btn-primary" style={{ padding: '14px 28px' }}>
              ⬇ Download for {detectedOS || 'your OS'}
            </a>
            <a href="#trial" className="btn-secondary" style={{ padding: '14px 28px' }}>
              🔑 Get Free Trial Token
            </a>
          </div>
        </div>
      </section>

      {/* ── 1B. Cinematic Visual Layer ── */}
      <CinematicVisualHero
        imageSrc="/media/cahaya-satellite-earth.jpg"
        altText="CAHAYA Orbital Earth Observation and Spatial Intelligence"
        badgeText="CAHAYA · ORBITAL INTELLIGENCE"
        telemetryText="SWATH WIDTH: 250 KM · ALL-WEATHER SAR"
        motionType="cahaya"
        caption="Air-gapped desktop spatial intelligence: CAHAYA transforms orbital radar sweeps and multispectral bands into zero-egress territory diagnostics on local silicon."
      />

      {/* How CAHAYA Works — Authentic Desktop Workspace Showcase */}
      <section className="section-padding" style={{ background: '#000A1A' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <span style={{ fontSize: '0.74rem', color: '#10B981', fontFamily: 'Space Mono, monospace', letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 700 }}>
              AUTHENTIC DESKTOP OPERATING SYSTEM INTERFACE
            </span>
            <h2 className="section-title" style={{ marginTop: '8px' }}>The Sovereign Earth Workspace</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: 740, margin: '0 auto' }}>
              Explore the real air-gapped desktop interface where natural language commands drive local radar, LiDAR, and satellite GIS processing without data ever leaving your facility.
            </p>

            {/* Interactive Workspace Tab Selector */}
            <div style={{ display: 'inline-flex', background: 'rgba(255,255,255,0.04)', padding: '6px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)', gap: '8px', marginTop: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                { title: '1. 3D Earth Workspace', sub: 'Interactive Multi-Layer Map' },
                { title: '2. Natural Language AI Agent', sub: 'Autonomous Execution Planner' },
                { title: '3. Sovereign Admin Panel', sub: 'Enterprise Domain Governance' },
              ].map((tab, idx) => (
                <button
                  key={idx}
                  onClick={() => setWorkspaceTab(idx)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '8px',
                    border: 'none',
                    background: workspaceTab === idx ? 'linear-gradient(135deg, rgba(212,175,55,0.25), rgba(16,185,129,0.25))' : 'transparent',
                    borderBottom: workspaceTab === idx ? '2px solid #D4AF37' : '2px solid transparent',
                    color: workspaceTab === idx ? '#F0D060' : '#94A3B8',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontFamily: 'inherit',
                    transition: 'all 0.2s',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: '0.86rem' }}>{tab.title}</div>
                  <div style={{ fontSize: '0.7rem', color: workspaceTab === idx ? '#34D399' : '#64748B' }}>{tab.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Genuine Desktop Window Frame */}
          <div style={{
            maxWidth: '1160px',
            margin: '0 auto',
            background: '#020617',
            borderRadius: '16px',
            border: '1px solid rgba(212, 175, 55, 0.3)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.8), 0 0 30px rgba(212, 175, 55, 0.15)',
            overflow: 'hidden',
          }}>
            {/* macOS Style Window Bar */}
            <div style={{
              background: '#0B132B',
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#EF4444' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#F59E0B' }} />
                <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10B981' }} />
                <span style={{ marginLeft: '12px', color: '#94A3B8', fontSize: '0.75rem', fontFamily: 'Space Mono, monospace' }}>
                  CAHAYA Sovereign Workstation v6.2.0 · Localhost Air-Gapped Mode
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981' }} />
                <span style={{ color: '#10B981', fontSize: '0.72rem', fontFamily: 'Space Mono, monospace', fontWeight: 700 }}>
                  AIR-GAP VERIFIED · ZERO EGRESS
                </span>
              </div>
            </div>

            {/* Display Active Workspace View */}
            <div style={{ position: 'relative', width: '100%', minHeight: '620px', background: '#000814' }}>
              {workspaceTab === 0 && (
                <div>
                  <div style={{ position: 'relative', width: '100%', height: '580px' }}>
                    <Image
                      src="/media/cahaya-front-workspace.png"
                      alt="CAHAYA Sovereign 3D Earth Workspace"
                      fill
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </div>
                  <div style={{ padding: '14px 20px', background: '#030A1C', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                    <span style={{ color: '#E2E8F0', fontSize: '0.84rem' }}>
                      <strong>Active View:</strong> MapLibre 3D Terrain + Sentinel-1 SAR Cloud Penetration + Real-Time Hydrology
                    </span>
                    <span style={{ color: '#38BDF8', fontSize: '0.76rem', fontFamily: 'Space Mono, monospace' }}>
                      Local GPU: Metal/Vulkan · 60 FPS · Zero Telemetry
                    </span>
                  </div>
                </div>
              )}

              {workspaceTab === 1 && (
                <div>
                  <div style={{ position: 'relative', width: '100%', height: '580px' }}>
                    <Image
                      src="/media/cahaya-chat-interface.png"
                      alt="CAHAYA Natural Language GIS AI Chat Interface"
                      fill
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </div>
                  <div style={{ padding: '14px 20px', background: '#030A1C', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                    <span style={{ color: '#E2E8F0', fontSize: '0.84rem' }}>
                      <strong>Active View:</strong> Natural Language Autonomous GIS Agent generating multi-step execution plans
                    </span>
                    <span style={{ color: '#F0D060', fontSize: '0.76rem', fontFamily: 'Space Mono, monospace' }}>
                      Planner: Plan → Human Review → Local Execution
                    </span>
                  </div>
                </div>
              )}

              {workspaceTab === 2 && (
                <div>
                  <div style={{ position: 'relative', width: '100%', height: '580px' }}>
                    <Image
                      src="/media/cahaya-admin-workspace.png"
                      alt="CAHAYA Sovereign Multi-Domain Admin Workspace"
                      fill
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </div>
                  <div style={{ padding: '14px 20px', background: '#030A1C', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                    <span style={{ color: '#E2E8F0', fontSize: '0.84rem' }}>
                      <strong>Active View:</strong> Enterprise Administration, Multi-Domain Module Toggles, and Sovereign Security Keys
                    </span>
                    <span style={{ color: '#10B981', fontSize: '0.76rem', fontFamily: 'Space Mono, monospace' }}>
                      Standards: ISO 27001 &amp; ISO 42001 Audited
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 10 Domains */}
      <section className="section-padding" style={{ background: 'linear-gradient(180deg,#000A1A,#001133)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <h2 className="section-title">Ten Specialized Industry Domains</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 600, margin: '0 auto' }}>
              Choose your domain on first launch — CAHAYA loads tailored AI models, compliance templates, and analysis workflows.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '1.5rem' }}>
            {domains.map((d, i) => (
              <div key={i} className="glass-card" style={{ padding: '2rem', display: 'flex', gap: '1.25rem', alignItems: 'start' }}>
                <div style={{ fontSize: '1.5rem', width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(212,175,55,0.08)', borderRadius: '10px', flexShrink: 0 }}>
                  {d.icon}
                </div>
                <div>
                  <h4 style={{ color: '#E0E2E5', fontSize: '1.1rem', marginBottom: '0.5rem', fontWeight: 700 }}>{d.title}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: 0 }}>{d.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" style={{ padding: '80px 0', background: 'linear-gradient(180deg,#001133,#000A1A)', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--text-primary)', marginBottom: '1rem', fontFamily: 'Outfit, sans-serif', fontWeight: 800 }}>
            Download CAHAYA Desktop Workspace
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 600, margin: '0 auto 1rem', lineHeight: 1.7 }}>
            A self-contained desktop workspace — no external dependencies required. Everything runs locally on your machine.
          </p>

          {/* System Requirements */}
          <div className="glass-card" style={{ padding: '1.5rem 2rem', marginBottom: '2.5rem', display: 'inline-block', textAlign: 'left', background: 'rgba(0,20,60,0.3)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <h4 style={{ color: '#ffb703', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '0.75rem' }}>System Requirements</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem', fontSize: '0.8rem' }}>
              <div><span style={{ color: '#4b5563' }}>CPU</span><br /><span style={{ color: '#d1d5db' }}>8+ cores</span></div>
              <div><span style={{ color: '#4b5563' }}>RAM</span><br /><span style={{ color: '#d1d5db' }}>32 GB+</span></div>
              <div><span style={{ color: '#4b5563' }}>GPU</span><br /><span style={{ color: '#d1d5db' }}>8 GB VRAM+</span></div>
              <div><span style={{ color: '#4b5563' }}>Storage</span><br /><span style={{ color: '#d1d5db' }}>250 GB SSD</span></div>
            </div>
          </div>

          {/* Download Buttons with OS detection */}
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {Object.entries(downloadFiles).map(([os, info]) => (
              <a key={os} href="#" onClick={(e) => { e.preventDefault(); handleDownload(os, info.file); }}
                className={os === detectedOS ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '14px 28px', display: 'inline-flex', gap: '8px', alignItems: 'center', position: 'relative' }}>
                {info.label} <span>{info.ext}</span>
                {os === detectedOS && <span style={{ position: 'absolute', top: '-8px', right: '-8px', background: '#ffb703', color: '#000', fontSize: '0.6rem', padding: '2px 6px', borderRadius: '10px', fontWeight: 700 }}>RECOMMENDED</span>}
              </a>
            ))}
          </div>
          <p style={{ color: '#607090', fontSize: '0.75rem', marginTop: '1.5rem', fontFamily: 'Space Mono, monospace' }}>
            All packages are signed. Backend binds strictly to localhost. Python 3.10+ required.
          </p>
        </div>
      </section>

      {/* Getting Started Flow */}
      <section className="section-padding" style={{ background: '#000A1A' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <h2 className="section-title">Getting Started in 5 Steps</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>From download to your first analysis in under 20 minutes.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {gettingStarted.map((s) => (
              <div key={s.step} className="glass-card" style={{ padding: '0', overflow: 'hidden', cursor: 'pointer', border: activeStep === s.step ? '1px solid rgba(255,183,3,0.3)' : '1px solid rgba(255,255,255,0.06)' }}
                onClick={() => setActiveStep(activeStep === s.step ? null : s.step)}>
                <div style={{ padding: '1.25rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,183,3,0.1)', border: '1px solid rgba(255,183,3,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffb703', fontSize: '0.85rem', fontWeight: 700, fontFamily: 'JetBrains Mono, monospace' }}>{s.step}</div>
                    <h4 style={{ color: '#E0E2E5', fontSize: '1rem', margin: 0, fontWeight: 600 }}>{s.title}</h4>
                  </div>
                  <span style={{ color: '#4b5563', fontSize: '0.75rem', fontFamily: 'JetBrains Mono, monospace' }}>{s.time}</span>
                </div>
                {activeStep === s.step && (
                  <div style={{ padding: '0 1.5rem 1.25rem', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, margin: '1rem 0 0' }}>{s.desc}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers with Stripe */}
      <section id="pricing" className="section-padding" style={{ background: 'linear-gradient(180deg,#000A1A,#001133)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div className="accent-line" style={{ margin: '0 auto 1.5rem' }} />
            <h2 className="section-title">Value-Based Licensing Tiers</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: 600, margin: '0 auto' }}>
              Select the license scope appropriate for your organizational footprint. Pay securely via Stripe or request a direct invoice.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '2rem', alignItems: 'stretch' }}>
            {pricing.map((p, i) => (
              <div key={i} className={`glass-card ${p.featured ? 'gold-glow' : ''}`} style={{
                padding: '2.5rem', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                border: p.featured ? '1px solid rgba(212,175,55,0.4)' : '1px solid rgba(255,255,255,0.08)',
              }}>
                <div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: p.color, marginBottom: '1rem', fontFamily: 'Outfit, sans-serif' }}>{p.tier}</div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--text-primary)' }}>{p.price}</span>
                    {p.subPrice && <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>{p.subPrice}</div>}
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>{p.period}</div>
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: 1.6, marginBottom: '2rem' }}>{p.audience}</p>
                  <hr style={{ border: '0', borderTop: '1px solid rgba(255,255,255,0.05)', marginBottom: '1.5rem' }} />
                  <ul style={{ paddingLeft: '1.2rem', margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                    {p.includes.map((inc, j) => (<li key={j} style={{ marginBottom: '8px' }}>{inc}</li>))}
                  </ul>
                </div>
                <div style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                  {p.stripeKey !== 'dedicated' ? (
                    <button onClick={() => handleCheckout(p.stripeKey)} disabled={checkoutLoading === p.stripeKey}
                      className="btn-primary"
                      style={{ width: '100%', justifyContent: 'center', padding: '12px', background: p.featured ? '#D4AF37' : 'transparent', borderColor: p.featured ? '#D4AF37' : 'rgba(255,255,255,0.15)', color: p.featured ? '#000A1A' : 'var(--text-primary)', opacity: checkoutLoading === p.stripeKey ? 0.6 : 1, cursor: checkoutLoading ? 'wait' : 'pointer' }}>
                      {checkoutLoading === p.stripeKey ? 'Redirecting to Stripe...' : '💳 Purchase License'}
                    </button>
                  ) : (
                    <Link href="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'transparent', borderColor: 'rgba(255,255,255,0.15)', color: 'var(--text-primary)' }}>
                      Request Custom Deployment
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Upsells */}
          <div style={{ marginTop: '3rem', padding: '2rem 2.5rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '12px' }}>
            <h4 style={{ color: '#D4AF37', margin: '0 0 1rem', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Modular Add-On Modifiers</h4>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
              <div>
                <strong style={{ color: '#E0E2E5', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Cross-Industry expansion</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>+$4,500 / year per additional specialized industry domain pack.</p>
              </div>
              <div>
                <strong style={{ color: '#E0E2E5', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Multi-Site Deployment</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>+30% to base license per additional localized site cluster.</p>
              </div>
              <div>
                <strong style={{ color: '#E0E2E5', fontSize: '0.9rem', display: 'block', marginBottom: '4px' }}>Bespoke Regulatory Packs</strong>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: 0, lineHeight: 1.5 }}>$10,000 – $75,000 one-off per custom regional compliance framework.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 30-Day Evaluation License Generation */}
      <section id="trial" style={{ padding: '80px 0', background: '#000A1A', borderTop: '1px solid rgba(255,255,255,0.03)' }}>
        <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="glass-card" style={{ padding: '2.5rem', border: '1px solid rgba(212,175,55,0.25)', background: 'rgba(212,175,55,0.01)' }}>
            <h3 style={{ color: '#D4AF37', fontSize: '1.4rem', marginBottom: '0.5rem', fontFamily: 'Outfit, sans-serif', fontWeight: 800, textAlign: 'center' }}>
              Request 30-Day Free Trial
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '2rem', textAlign: 'center', lineHeight: 1.6 }}>
              Generate a hardware-locked evaluation token. Valid for 30 days with full access to all features.
            </p>

            {trialToken ? (
              <div style={{ textAlign: 'center', padding: '1.5rem', background: 'rgba(212,175,55,0.05)', border: '1px dashed #D4AF37', borderRadius: '8px' }}>
                <span style={{ color: '#607090', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '8px' }}>
                  Your Evaluation License Token
                </span>
                <code style={{ fontSize: '1.2rem', color: '#FFF', fontWeight: 'bold', letterSpacing: '2px', display: 'block', margin: '10px 0', fontFamily: 'Space Mono, monospace', background: 'rgba(0,0,0,0.4)', padding: '10px', borderRadius: '4px' }}>
                  {trialToken}
                </code>
                <button onClick={() => { navigator.clipboard.writeText(trialToken); }} className="btn-secondary" style={{ padding: '6px 16px', fontSize: '0.8rem', marginTop: '10px' }}>
                  📋 Copy Token
                </button>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem', lineHeight: 1.5 }}>
                  Copy this token and paste it into the activation window when launching CAHAYA. Your token is also emailed to your registered address.
                </p>
              </div>
            ) : (
              <form onSubmit={handleRequestTrial}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ color: '#607090', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Full Name</label>
                    <input type="text" required value={trialForm.name} onChange={(e) => setTrialForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Your Name"
                      style={{ width: '100%', padding: '12px 14px', background: 'rgba(0,20,60,0.6)', border: '1px solid rgba(212,175,55,0.2)', borderRadius: 8, color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ color: '#607090', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Corporate/Agency Email</label>
                    <input type="email" required value={trialForm.email} onChange={(e) => setTrialForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@organization.com"
                      style={{ width: '100%', padding: '12px 14px', background: 'rgba(0,20,60,0.6)', border: '1px solid rgba(212,175,55,0.2)', borderRadius: 8, color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ color: '#607090', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Entity Name</label>
                    <input type="text" required value={trialForm.entity} onChange={(e) => setTrialForm((prev) => ({ ...prev, entity: e.target.value }))}
                      placeholder="Company or Government Department"
                      style={{ width: '100%', padding: '12px 14px', background: 'rgba(0,20,60,0.6)', border: '1px solid rgba(212,175,55,0.2)', borderRadius: 8, color: 'var(--text-primary)', fontSize: '0.85rem', outline: 'none' }} />
                  </div>
                  {trialError && <p style={{ color: '#FF6B6B', fontSize: '0.8rem', textAlign: 'center' }}>{trialError}</p>}
                  <button type="submit" disabled={trialLoading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: '0.9rem', opacity: trialLoading ? 0.7 : 1 }}>
                    {trialLoading ? 'Generating Token...' : '⚡ Generate 30-Day Free Trial'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── 9-POINT EXECUTIVE AEO BLOCK ── */}
      <ProductAEOBlock
        productName="Librae CAHAYA"
        whatIsIt="CAHAYA is an air-gapped desktop spatial intelligence and Geographic Information System (GIS) application that runs locally on macOS, Windows, and Linux."
        whoDevelopedIt="Developed by LIBRAE AI LABS SDN. BHD. (Malaysia), led by Founder & System Architect Theenesan VK Kunjaayappan."
        problemSolved="Commercial cloud GIS platforms require uploading confidential sovereign land deeds, defense installations, and mineral concession boundaries to foreign cloud servers, creating serious national data sovereignty risks."
        howItWorks="CAHAYA downloads raw Copernicus Sentinel-1 Synthetic Aperture Radar (SAR) and Sentinel-2 multispectral sweeps, processing interferometry, surface deformation, and vegetative canopy health locally on desktop GPUs with zero cloud egress."
        whoNeedsIt="National mapping agencies, state forestry departments, sovereign defense forces, and plantation conglomerates managing physical territory."
        commercialBenefits={[
          '100% data sovereignty: zero bytes of classified spatial data leave your local workstation.',
          'All-weather satellite radar penetrates dense tropical monsoon cloud cover and jungle canopies.',
          'Natural language spatial query engine converts English commands into automated GIS analytics pipelines.',
          'Cross-platform desktop native binary with one-click offline installer.',
        ]}
        whatMakesItDifferent="Unlike SaaS GIS tools like Google Earth Engine or ArcGIS Online that require constant internet and external data hosting, CAHAYA operates completely offline with air-gapped cryptographic security."
        currentReadiness="Commercial Release / Downloadable Desktop Application."
        howToEngage="Download the installer for your OS or generate a 30-day evaluation trial token."
        contactHref="#trial"
      />

      {/* ── FAQ ACCORDION ── */}
      <FAQAccordion
        title="Frequently Answered Questions about CAHAYA"
        faqs={[
          {
            question: 'Does CAHAYA require an active internet connection to process maps and satellite data?',
            answer: 'No. CAHAYA is specifically engineered as a zero-egress desktop application. Once you load local raster tiles, elevation models, or downloaded satellite scenes, all spatial processing, 3D terrain simulation, and AI analysis run 100% offline on your local CPU/GPU.',
          },
          {
            question: 'How is CAHAYA different from cloud GIS platforms like Google Earth Engine?',
            answer: 'Cloud GIS platforms require you to upload your internal boundary shapes, cadastral records, and proprietary coordinates to overseas corporate servers. CAHAYA keeps all geospatial geometry inside your local security perimeter, making it compliant with national security and data privacy mandates.',
          },
          {
            question: 'Can CAHAYA detect ground changes through cloud cover and rain?',
            answer: 'Yes. CAHAYA incorporates C-Band Synthetic Aperture Radar (SAR) processing from Sentinel-1. Microwave radar wavelengths penetrate rain, monsoon clouds, and smoke, providing reliable day-and-night surface deformation tracking across Southeast Asia and tropical regions.',
          },
          {
            question: 'What is the relationship between CAHAYA and KATHIR?',
            answer: 'CAHAYA is the global sovereign desktop GIS engine. KATHIR is the dedicated sovereign agricultural adaptation designed for India, optimized for smallholder agrarian clusters, ICAR soil indices, and vernacular Indian languages.',
          },
        ]}
      />

      {/* KATHIR Regional Edition Banner */}
      <section style={{ padding: '40px 0', background: 'linear-gradient(135deg, rgba(6, 78, 59, 0.4) 0%, #000A1A 100%)', borderTop: '1px solid rgba(16, 185, 129, 0.25)', borderBottom: '1px solid rgba(16, 185, 129, 0.25)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', padding: '4px 12px', borderRadius: '100px', background: 'rgba(16, 185, 129, 0.15)', border: '1px solid rgba(16, 185, 129, 0.4)', color: '#34D399', fontSize: '0.74rem', fontFamily: 'Space Mono, monospace', fontWeight: 700, marginBottom: '0.75rem' }}>
            REGIONAL ADAPTATION · INDIA
          </div>
          <h4 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#F0F4FF', marginBottom: '0.5rem' }}>
            Looking for Indian Agricultural &amp; Regional Deployment? Meet KATHIR.
          </h4>
          <p style={{ color: '#CBD5E1', fontSize: '0.92rem', maxWidth: '720px', margin: '0 auto 1.25rem', lineHeight: 1.6 }}>
            <strong>KATHIR</strong> is the sovereign Indian packaging of CAHAYA—retrained specifically on Indian agronomy, monsoon cropping cycles, ICAR standards, and packaged in native vernacular languages (Tamil, Hindi, Telugu, Kannada) for farmers, FPOs, and state agricultural boards.
          </p>
          <Link
            href="/india#kathir"
            style={{
              display: 'inline-block',
              background: '#10B981',
              color: '#000A1A',
              fontWeight: 800,
              padding: '10px 22px',
              borderRadius: '6px',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.82rem',
              textDecoration: 'none',
            }}
          >
            Explore KATHIR at the India Hub 🇮🇳 →
          </Link>
        </div>
      </section>

      {/* Documentation Link */}
      <section style={{ padding: '40px 0', background: '#000A1A', textAlign: 'center' }}>
        <div className="container">
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            📖 Read the full <Link href="/docs" style={{ color: '#ffb703', textDecoration: 'underline' }}>CAHAYA Documentation</Link> for detailed technical specifications, system architecture, and API reference.
          </p>
        </div>
      </section>
    </>
  );
}
