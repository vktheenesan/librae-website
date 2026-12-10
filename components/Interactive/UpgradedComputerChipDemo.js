'use client';
import { useState } from 'react';

export default function UpgradedComputerChipDemo() {
  const [architecture, setArchitecture] = useState('librae'); // 'librae' | 'vonneumann'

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
          <span style={{ fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', color: '#F0D060', fontWeight: 600 }}>
            Silicon Architecture Comparison
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            How Data Moves: In-Memory Computing vs. The Von Neumann Bus Bottleneck
          </h4>
        </div>

        {/* Toggle */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.05)', padding: '4px', borderRadius: '8px' }}>
          <button
            onClick={() => setArchitecture('librae')}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: architecture === 'librae' ? '#D4AF37' : 'transparent',
              color: architecture === 'librae' ? '#000A1A' : '#94A3B8',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Librae In-Memory (Zero Shuttle)
          </button>
          <button
            onClick={() => setArchitecture('vonneumann')}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: architecture === 'vonneumann' ? '#EF4444' : 'transparent',
              color: '#FFF',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Standard CPU + Bus (High Heat)
          </button>
        </div>
      </div>

      {/* Die Simulation Diagram */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <div style={{
          position: 'relative',
          height: '240px',
          background: 'radial-gradient(ellipse at center, #07152B 0%, #02050E 100%)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-around',
          padding: '1rem 2rem',
          overflow: 'hidden',
          marginBottom: '1.5rem',
        }}>
          {architecture === 'librae' ? (
            /* Librae In-Memory Chip View */
            <div style={{
              width: '100%',
              maxWidth: '560px',
              background: 'rgba(212, 175, 55, 0.08)',
              border: '2px solid #D4AF37',
              borderRadius: '12px',
              padding: '1.5rem',
              textAlign: 'center',
              boxShadow: '0 0 25px rgba(212, 175, 55, 0.15)',
            }}>
              <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: '#F0D060', fontWeight: 700, marginBottom: '8px' }}>
                Librae In-Memory Silicon Array (Zero Bus)
              </div>
              <p style={{ fontSize: '0.88rem', color: '#E2E8F0', margin: 0, lineHeight: 1.5 }}>
                Computations happen directly inside the memory cells where data is stored.
              </p>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '8px',
                marginTop: '12px',
              }}>
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} style={{ background: 'rgba(212, 175, 55, 0.15)', padding: '8px', borderRadius: '6px', fontSize: '0.75rem', color: '#FDE68A', fontWeight: 600 }}>
                    Memory + ALU #{i}
                  </div>
                ))}
              </div>
              <div style={{ fontSize: '0.75rem', color: '#34D399', marginTop: '10px', fontWeight: 700 }}>
                ✓ Zero bus transport distance · Zero evaporative water cooling required (0.0L)
              </div>
            </div>
          ) : (
            /* Standard Von Neumann Separation View */
            <div style={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between', maxWidth: '640px' }}>
              {/* CPU Core */}
              <div style={{ width: '140px', background: 'rgba(239, 68, 68, 0.15)', border: '2px solid #EF4444', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.4rem' }}>🔲</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#FCA5A5' }}>Compute Core</div>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8' }}>Waits for data</div>
              </div>

              {/* Congested Bus Shuttle */}
              <div style={{ flex: 1, margin: '0 1rem', textAlign: 'center' }}>
                <div style={{ height: '4px', background: '#EF4444', position: 'relative', boxShadow: '0 0 8px #EF4444' }}>
                  <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '45%',
                    fontSize: '1.2rem',
                    animation: 'pulse 1s infinite',
                  }}>
                    🔥
                  </div>
                </div>
                <span style={{ fontSize: '0.7rem', color: '#FCA5A5', fontWeight: 700, marginTop: '8px', display: 'block' }}>
                  768-Wire Memory Bus (1,920 pJ Energy Waste)
                </span>
                <span style={{ fontSize: '0.65rem', color: '#CBD5E1' }}>
                  Causes 90% of data center heat
                </span>
              </div>

              {/* Off-Chip RAM */}
              <div style={{ width: '140px', background: 'rgba(59, 130, 246, 0.15)', border: '2px solid #3B82F6', borderRadius: '10px', padding: '1rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.4rem' }}>💾</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#93C5FD' }}>External RAM</div>
                <div style={{ fontSize: '0.65rem', color: '#94A3B8' }}>Off-chip memory</div>
              </div>
            </div>
          )}
        </div>

        {/* Empirical Impact Metrics */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Data Center Cooling Water</span>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: architecture === 'librae' ? '#34D399' : '#EF4444', marginTop: '4px' }}>
              {architecture === 'librae' ? '0.0 Liters / day' : '7.2 Million Liters / day'}
            </div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Grid Energy Consumption</span>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: architecture === 'librae' ? '#F0D060' : '#EF4444', marginTop: '4px' }}>
              {architecture === 'librae' ? '88.4% Less Electricity' : 'Extreme Grid Draw (120MW)'}
            </div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Physical Facility Footprint</span>
            <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#F0F4FF', marginTop: '4px' }}>
              {architecture === 'librae' ? '2,500 m² (Compact)' : '18,000 m² (Massive Halls)'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
