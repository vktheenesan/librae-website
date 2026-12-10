'use client';
import { useState } from 'react';

export default function LibraeComputerVisualizer() {
  const [activeArch, setActiveArch] = useState('librae'); // 'von-neumann' | 'librae'

  return (
    <div className="librae-demo-shell" style={{
      background: 'rgba(0, 10, 26, 0.85)',
      borderRadius: '16px',
      border: `1px solid ${activeArch === 'librae' ? 'rgba(56, 189, 248, 0.4)' : 'rgba(239, 68, 68, 0.3)'}`,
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
            color: '#38BDF8',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}>
            SOLVING THE DATA CENTER RESOURCE CRISIS
          </span>
          <h4 style={{ color: '#F0F4FF', fontSize: '1.25rem', marginTop: '2px', fontWeight: 700 }}>
            In-Memory Processing vs The Von Neumann Bottleneck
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
            onClick={() => setActiveArch('von-neumann')}
            style={{
              padding: '6px 14px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: activeArch === 'von-neumann' ? 'rgba(239, 68, 68, 0.25)' : 'transparent',
              color: activeArch === 'von-neumann' ? '#F87171' : '#94A3B8',
            }}
          >
            Legacy Architecture (Von Neumann)
          </button>
          <button
            onClick={() => setActiveArch('librae')}
            style={{
              padding: '6px 18px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: activeArch === 'librae' ? 'rgba(56, 189, 248, 0.25)' : 'transparent',
              color: activeArch === 'librae' ? '#38BDF8' : '#94A3B8',
            }}
          >
            ❄️ Librae In-Memory Architecture
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.25rem',
        marginBottom: '1.25rem',
      }}>
        {/* Metric: Data Movement Waste */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            DATA SHUFFLE DISTANCE
          </div>
          <div style={{
            fontSize: '1.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 800,
            color: activeArch === 'librae' ? '#38BDF8' : '#EF4444',
          }}>
            {activeArch === 'librae' ? '0 mm (On-Die Memory)' : '25 - 150 mm (Bus Shuttle)'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {activeArch === 'librae'
              ? 'Logic gates executed directly inside the memory array. Eliminates data shuttle buses.'
              : '62% of modern AI energy is wasted simply shuttling bits between memory and processor.'}
          </p>
        </div>

        {/* Metric: Cooling & Water Consumption */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            COOLING WATER REQUIREMENT
          </div>
          <div style={{
            fontSize: '1.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 800,
            color: activeArch === 'librae' ? '#10B981' : '#EF4444',
          }}>
            {activeArch === 'librae' ? '-82% Water Demand' : 'Millions Liters / Day'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {activeArch === 'librae'
              ? 'Near-zero resistive heat generation directly reduces cooling tower strain on municipal water.'
              : 'Gigawatt data centers are draining municipal water tables for evaporative chiller cooling.'}
          </p>
        </div>

        {/* Metric: Energy Consumption */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            GRID ELECTRICITY EFFICIENCY
          </div>
          <div style={{
            fontSize: '1.8rem',
            fontFamily: 'Space Mono, monospace',
            fontWeight: 800,
            color: activeArch === 'librae' ? '#F0D060' : '#F59E0B',
          }}>
            {activeArch === 'librae' ? '12x Higher TOPS/Watt' : 'Severe Grid Strain'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {activeArch === 'librae'
              ? 'Ternary processing-in-memory drastically cuts Megawatts required per million tokens.'
              : 'Current AI growth is outstripping national power grids.'}
          </p>
        </div>
      </div>

      <div style={{
        padding: '10px 16px',
        borderRadius: '8px',
        background: 'rgba(56, 189, 248, 0.08)',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        fontSize: '0.82rem',
        color: '#E0F2FE',
      }}>
        💡 <strong>The Librae Thesis:</strong> We cannot solve tomorrow’s AI future with yesterday’s electrical waste. By bringing computing directly into memory, we save both power and our planet&apos;s freshwater reserves.
      </div>
    </div>
  );
}
