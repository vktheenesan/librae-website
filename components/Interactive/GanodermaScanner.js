'use client';
import { useState } from 'react';

export default function GanodermaScanner() {
  const [scanMode, setScanMode] = useState('multispectral'); // 'rgb' | 'multispectral'

  return (
    <div className="librae-demo-shell" style={{
      background: 'rgba(0, 10, 26, 0.85)',
      borderRadius: '16px',
      border: `1px solid ${scanMode === 'multispectral' ? 'rgba(234, 88, 12, 0.4)' : 'rgba(16, 185, 129, 0.3)'}`,
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}>
        <div>
          <span style={{
            fontSize: '0.72rem',
            fontFamily: 'Space Mono, monospace',
            color: '#F97316',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}>
            PRECISION FUNGAL PATHOLOGY
          </span>
          <h4 style={{ color: '#F0F4FF', fontSize: '1.25rem', marginTop: '2px', fontWeight: 700 }}>
            Dr. Ganoderma: Early Subsurface Stress Scanner
          </h4>
        </div>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <div style={{
            display: 'inline-flex',
            background: 'rgba(0, 18, 45, 0.8)',
            padding: '3px',
            borderRadius: '100px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          }}>
            <button
              onClick={() => setScanMode('rgb')}
              style={{
                padding: '6px 14px',
                borderRadius: '100px',
                fontSize: '0.78rem',
                fontFamily: 'Space Mono, monospace',
                cursor: 'pointer',
                border: 'none',
                background: scanMode === 'rgb' ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
                color: scanMode === 'rgb' ? '#34D399' : '#94A3B8',
              }}
            >
              Standard RGB (Visible Eye)
            </button>
            <button
              onClick={() => setScanMode('multispectral')}
              style={{
                padding: '6px 18px',
                borderRadius: '100px',
                fontSize: '0.78rem',
                fontFamily: 'Space Mono, monospace',
                cursor: 'pointer',
                border: 'none',
                background: scanMode === 'multispectral' ? 'rgba(234, 88, 12, 0.25)' : 'transparent',
                color: scanMode === 'multispectral' ? '#FB923C' : '#94A3B8',
              }}
            >
              🔬 Multispectral & Thermal Index
            </button>
          </div>

          <a
            href="https://drganoderma.librae.work"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: '7px 14px',
              borderRadius: '100px',
              background: 'linear-gradient(135deg, #F97316, #EA580C)',
              color: '#FFFFFF',
              fontFamily: 'Space Mono, monospace',
              fontSize: '0.74rem',
              fontWeight: 700,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            Launch System ↗
          </a>
        </div>
      </div>

      {/* Grid of Oil Palms Simulation */}
      <div style={{
        background: scanMode === 'multispectral' ? '#0F172A' : '#062013',
        padding: '1.5rem',
        borderRadius: '12px',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'grid',
        gridTemplateColumns: 'repeat(6, 1fr)',
        gap: '12px',
        position: 'relative',
        transition: 'background 0.4s',
      }}>
        {Array.from({ length: 18 }).map((_, i) => {
          // Tree #7 and #14 are infected
          const isInfected = i === 7 || i === 14;
          return (
            <div
              key={i}
              style={{
                aspectRatio: '1',
                borderRadius: '50%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: scanMode === 'rgb'
                  ? 'radial-gradient(circle, #22C55E 30%, #15803D 80%)'
                  : (isInfected
                    ? 'radial-gradient(circle, #EF4444 40%, #B91C1C 90%)'
                    : 'radial-gradient(circle, #0D9488 40%, #042F2E 90%)'),
                boxShadow: scanMode === 'multispectral' && isInfected
                  ? '0 0 16px rgba(239, 68, 68, 0.8)'
                  : 'none',
                position: 'relative',
                transition: 'all 0.4s ease',
              }}
            >
              <span style={{ fontSize: '0.85rem' }}>🌴</span>
              {scanMode === 'multispectral' && isInfected && (
                <span style={{
                  position: 'absolute',
                  top: '-8px',
                  background: '#EF4444',
                  color: '#FFFFFF',
                  fontSize: '0.55rem',
                  fontFamily: 'Space Mono, monospace',
                  fontWeight: 800,
                  padding: '1px 4px',
                  borderRadius: '4px',
                }}>
                  ALERT
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Status Output */}
      <div style={{
        marginTop: '1.25rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        gap: '1rem',
      }}>
        <div style={{
          background: 'rgba(0, 20, 50, 0.4)',
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          <div style={{ color: scanMode === 'multispectral' ? '#FB923C' : '#34D399', fontWeight: 700, fontSize: '0.85rem', marginBottom: '2px' }}>
            {scanMode === 'multispectral' ? 'Subsurface Infection Detected' : 'Deceptive Green Canopy'}
          </div>
          <p style={{ fontSize: '0.8rem', color: '#CBD5E1', lineHeight: 1.4 }}>
            {scanMode === 'multispectral'
              ? 'Multi-temporal moisture deficiency & spectral reflectance shift pinpoints Basal Stem Rot up to 12 months before visual canopy wilting.'
              : 'To the human eye and standard RGB drone cameras, the fronds appear completely green and healthy. By the time visual symptoms appear, the bole is already rotted.'}
          </p>
        </div>

        <div style={{
          background: 'rgba(0, 20, 50, 0.4)',
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          <div style={{ color: '#F0D060', fontWeight: 700, fontSize: '0.85rem', marginBottom: '2px' }}>
            Production Platform Live
          </div>
          <p style={{ fontSize: '0.8rem', color: '#CBD5E1', lineHeight: 1.4 }}>
            Plantation managers can ingest Sentinel-2, PlanetScope, and drone orthomosaics directly at{' '}
            <a href="https://drganoderma.librae.work" target="_blank" rel="noopener noreferrer" style={{ color: '#F97316', fontWeight: 700 }}>
              drganoderma.librae.work
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
}
