'use client';
import { useState } from 'react';
import { trackLatoDashboardClick } from '@/lib/analytics';

export default function UpgradedLatoIntelligenceDemo() {
  const [domain, setDomain] = useState('enterprise-corp.com');
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const startScan = (e) => {
    e.preventDefault();
    setScanning(true);
    setScanComplete(false);

    setTimeout(() => {
      setScanning(false);
      setScanComplete(true);
    }, 900);
  };

  return (
    <div className="librae-demo-shell" style={{
      background: '#040914',
      borderRadius: '16px',
      border: '1px solid rgba(255, 255, 255, 0.1)',
      overflow: 'hidden',
      color: '#F0F4FF',
      fontFamily: 'Inter, -apple-system, sans-serif',
    }}>
      {/* Header */}
      <div style={{
        padding: '1.25rem 1.75rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
      }}>
        <div>
          <span style={{ fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', color: '#38BDF8', fontWeight: 600 }}>
            Automated Threat Reconnaissance
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            LATO Cyber Intelligence: Perimeter Exposure Assessment
          </h4>
        </div>

        <div style={{ fontSize: '0.8rem', color: '#38BDF8', fontWeight: 600, background: 'rgba(56, 189, 248, 0.1)', padding: '4px 12px', borderRadius: '100px', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
          Real-Time Dark Web &amp; Perimeter Radar
        </div>
      </div>

      {/* Main Scanner Section */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <form onSubmit={startScan} style={{ display: 'flex', gap: '10px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            placeholder="Enter corporate domain (e.g. yourcompany.com)"
            style={{
              flex: 1,
              minWidth: '260px',
              padding: '12px 16px',
              borderRadius: '8px',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              background: 'rgba(0, 0, 0, 0.4)',
              color: '#FFF',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            disabled={scanning}
            style={{
              background: 'linear-gradient(135deg, #0284C7, #0369A1)',
              color: '#FFF',
              border: 'none',
              padding: '12px 24px',
              borderRadius: '8px',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            {scanning ? 'Correlating Dark Web Signals...' : 'Run LATO Reconnaissance Scan →'}
          </button>
        </form>

        {/* Scan Results View */}
        {scanComplete ? (
          <div style={{
            background: 'rgba(255, 255, 255, 0.02)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '1.5rem',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Target Entity</span>
                <h5 style={{ margin: '2px 0 0', fontSize: '1.15rem', color: '#F8FAFC', fontWeight: 800 }}>
                  {domain}
                </h5>
              </div>
              <div style={{ background: 'rgba(239, 68, 68, 0.15)', border: '1px solid #EF4444', color: '#FCA5A5', padding: '6px 14px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 700 }}>
                High Exposure Rating: 3 Critical Surface Risks
              </div>
            </div>

            {/* Finding Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '8px', padding: '1rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#F87171', fontWeight: 800, textTransform: 'uppercase' }}>Critical · Dark Web</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFF', marginTop: '4px' }}>
                  2 Executive Credentials Leaked
                </div>
                <p style={{ fontSize: '0.78rem', color: '#CBD5E1', margin: '4px 0 0' }}>
                  Plaintext password hashes observed on Russian-language underground broker forum.
                </p>
              </div>

              <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '8px', padding: '1rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#FBBF24', fontWeight: 800, textTransform: 'uppercase' }}>Warning · Infrastructure</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFF', marginTop: '4px' }}>
                  Exposed Staging API Subdomain
                </div>
                <p style={{ fontSize: '0.78rem', color: '#CBD5E1', margin: '4px 0 0' }}>
                  `api-dev.{domain}` responding with unauthenticated OpenAPI schema Swagger documentation.
                </p>
              </div>

              <div style={{ background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '8px', padding: '1rem' }}>
                <span style={{ fontSize: '0.7rem', color: '#38BDF8', fontWeight: 800, textTransform: 'uppercase' }}>Active · Shadow Assets</span>
                <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#FFF', marginTop: '4px' }}>
                  Misconfigured Cloud Storage Bucket
                </div>
                <p style={{ fontSize: '0.78rem', color: '#CBD5E1', margin: '4px 0 0' }}>
                  Publicly listable S3/GCS bucket containing internal PDF invoice drafts.
                </p>
              </div>
            </div>

            {/* Next Steps CTA */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem' }}>
              <span style={{ fontSize: '0.82rem', color: '#94A3B8' }}>
                Full automated threat monitoring available on the sovereign LATO platform.
              </span>
              <a
                href="https://lato.librae.work"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackLatoDashboardClick('interactive_demo')}
                style={{
                  background: '#38BDF8',
                  color: '#000A1A',
                  fontWeight: 800,
                  padding: '8px 20px',
                  borderRadius: '6px',
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                }}
              >
                Access LATO Enterprise Portal (lato.librae.work) ↗
              </a>
            </div>
          </div>
        ) : (
          <div style={{
            background: 'rgba(255, 255, 255, 0.01)',
            borderRadius: '12px',
            border: '1px dashed rgba(255, 255, 255, 0.1)',
            padding: '2.5rem',
            textAlign: 'center',
            color: '#8899AC',
          }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>🌐</div>
            <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#E2E8F0' }}>
              Test your enterprise domain against LATO surface intelligence
            </div>
            <p style={{ fontSize: '0.8rem', maxWidth: '480px', margin: '6px auto 0' }}>
              Discovers leaked employee passwords, open cloud storage buckets, and abandoned subdomains without sending intrusive packets.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
