'use client';
import { useState } from 'react';

export default function LeiSpatialVisualizer() {
  const [activeTab, setActiveTab] = useState('lei'); // 'cloud' | 'lei'

  return (
    <div className="librae-demo-shell" style={{
      background: 'rgba(0, 10, 26, 0.85)',
      borderRadius: '16px',
      border: `1px solid ${activeTab === 'lei' ? 'rgba(212, 175, 55, 0.4)' : 'rgba(239, 68, 68, 0.3)'}`,
      padding: '2rem',
      position: 'relative',
      overflow: 'hidden',
      boxShadow: activeTab === 'lei' ? '0 0 30px rgba(212, 175, 55, 0.1)' : '0 0 30px rgba(239, 68, 68, 0.1)',
      transition: 'border-color 0.3s, box-shadow 0.3s',
    }}>
      {/* Header & Controls */}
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
            color: '#D4AF37',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}>
            WORLD-RECORD CATEGORY EFFICIENCY
          </span>
          <h4 style={{ color: '#F0F4FF', fontSize: '1.25rem', marginTop: '2px', fontWeight: 700 }}>
            Spatial Reasoning: Edge Silicon vs Remote Cloud
          </h4>
        </div>

        <div style={{
          display: 'inline-flex',
          background: 'rgba(0, 18, 45, 0.8)',
          padding: '3px',
          borderRadius: '100px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}>
          <button
            onClick={() => setActiveTab('cloud')}
            style={{
              padding: '6px 14px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: activeTab === 'cloud' ? 'rgba(239, 68, 68, 0.25)' : 'transparent',
              color: activeTab === 'cloud' ? '#F87171' : '#94A3B8',
            }}
          >
            Remote Cloud Pathway
          </button>
          <button
            onClick={() => setActiveTab('lei')}
            style={{
              padding: '6px 18px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: activeTab === 'lei' ? 'rgba(212, 175, 55, 0.25)' : 'transparent',
              color: activeTab === 'lei' ? '#F0D060' : '#94A3B8',
            }}
          >
            ⚡ LEI On-Chip Pathway
          </button>
        </div>
      </div>

      {/* Comparison Simulation Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.25rem',
        marginBottom: '1.25rem',
      }}>
        {/* Metric 1: Latency */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            DECISION LATENCY
          </div>
          <div style={{
            fontSize: '1.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 800,
            color: activeTab === 'lei' ? '#10B981' : '#EF4444',
          }}>
            {activeTab === 'lei' ? '< 1.8 ms' : '420 - 1,200 ms'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {activeTab === 'lei'
              ? 'Local deterministic execution right on the sensor die. Instant obstacle avoidance.'
              : 'Data packets travel to overseas server and wait in queue. Dangerous lag for moving robots.'}
          </p>
        </div>

        {/* Metric 2: Power Footprint */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            OPERATING POWER
          </div>
          <div style={{
            fontSize: '1.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 800,
            color: activeTab === 'lei' ? '#F0D060' : '#EF4444',
          }}>
            {activeTab === 'lei' ? '1.5W - 5W' : '450W + Radio Tx'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {activeTab === 'lei'
              ? '1.58-bit ternary quantized weights fit directly in constrained RAM without heating.'
              : 'Full GPU compute cluster required. Drastic battery drain on field hardware.'}
          </p>
        </div>

        {/* Metric 3: Air-Gap Reliability */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            OFFLINE CONTINUITY
          </div>
          <div style={{
            fontSize: '1.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 800,
            color: activeTab === 'lei' ? '#38BDF8' : '#F59E0B',
          }}>
            {activeTab === 'lei' ? '100% Autonomous' : '0% (Total Halt)'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {activeTab === 'lei'
              ? 'Zero internet required. Operates inside underground mines, deep jungle, or radio-jammed zones.'
              : 'If connectivity drops, the machine stops moving or crashes.'}
          </p>
        </div>
      </div>

      {/* Summary Banner */}
      <div style={{
        padding: '10px 16px',
        borderRadius: '8px',
        background: activeTab === 'lei' ? 'rgba(212, 175, 55, 0.08)' : 'rgba(239, 68, 68, 0.08)',
        border: `1px solid ${activeTab === 'lei' ? 'rgba(212, 175, 55, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.82rem',
        color: '#E2E8F0',
      }}>
        <span>
          {activeTab === 'lei'
            ? '✅ LEI Achievement: Fastest spatial reasoning in its power class. Designed for drones, industrial automation, and robotics.'
            : '❌ Cloud Bottleneck: Unacceptable for high-consequence physical environments.'}
        </span>
        <span style={{ fontFamily: 'Space Mono, monospace', color: '#D4AF37', fontWeight: 700 }}>
          {activeTab === 'lei' ? 'LEI EMBEDDED ENGINE' : 'LEGACY CLOUD'}
        </span>
      </div>
    </div>
  );
}
