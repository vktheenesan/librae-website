'use client';
import { useState } from 'react';

export default function EnergyStorageVisualizer() {
  const [batteryTech, setBatteryTech] = useState('librae'); // 'lithium' | 'librae'

  return (
    <div className="librae-demo-shell" style={{
      background: 'rgba(0, 10, 26, 0.85)',
      borderRadius: '16px',
      border: `1px solid ${batteryTech === 'librae' ? 'rgba(16, 185, 129, 0.4)' : 'rgba(239, 68, 68, 0.3)'}`,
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
            color: '#10B981',
            letterSpacing: '1.2px',
            textTransform: 'uppercase',
            fontWeight: 700,
          }}>
            TRUE ENVIRONMENTAL INTEGRITY
          </span>
          <h4 style={{ color: '#F0F4FF', fontSize: '1.25rem', marginTop: '2px', fontWeight: 700 }}>
            Confronting the Pollution Hypocrisy of Green Tech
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
            onClick={() => setBatteryTech('lithium')}
            style={{
              padding: '6px 14px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: batteryTech === 'lithium' ? 'rgba(239, 68, 68, 0.25)' : 'transparent',
              color: batteryTech === 'lithium' ? '#F87171' : '#94A3B8',
            }}
          >
            Conventional Lithium-Cobalt
          </button>
          <button
            onClick={() => setBatteryTech('librae')}
            style={{
              padding: '6px 18px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: batteryTech === 'librae' ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
              color: batteryTech === 'librae' ? '#34D399' : '#94A3B8',
            }}
          >
            🌱 Librae Earth-Abundant Research
          </button>
        </div>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.25rem',
        marginBottom: '1.25rem',
      }}>
        {/* Metric 1: Mining & Supply Chain */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            MINING & REFINING TOLL
          </div>
          <div style={{
            fontSize: '1.4rem',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            color: batteryTech === 'librae' ? '#10B981' : '#EF4444',
          }}>
            {batteryTech === 'librae' ? 'Abundant Earth Minerals' : 'Destructive Deep-Pit Mining'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {batteryTech === 'librae'
              ? 'Formulated using widely accessible, ethically sourceable materials that bypass geopolitical bottlenecks.'
              : 'Cobalt, nickel, and lithium extraction creates massive soil acidification, groundwater depletion, and habitat destruction.'}
          </p>
        </div>

        {/* Metric 2: Fire Safety / Thermal Runaway */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            THERMAL SAFETY
          </div>
          <div style={{
            fontSize: '1.4rem',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            color: batteryTech === 'librae' ? '#34D399' : '#EF4444',
          }}>
            {batteryTech === 'librae' ? 'Non-Flammable Objective' : 'Catastrophic Runaway Risk'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {batteryTech === 'librae'
              ? 'Our solid/non-liquid electrolyte exploration aims to completely eliminate explosive thermal runaway.'
              : 'Volatile organic liquid electrolytes ignite easily when punctured, crushed, or overheated.'}
          </p>
        </div>

        {/* Metric 3: End-of-Life Recyclability */}
        <div style={{
          background: 'rgba(0, 20, 50, 0.45)',
          padding: '1.25rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
        }}>
          <div style={{ fontSize: '0.75rem', color: '#A0B0CC', fontFamily: 'Space Mono, monospace', marginBottom: '4px' }}>
            CIRCULAR RECYCLABILITY
          </div>
          <div style={{
            fontSize: '1.4rem',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            color: batteryTech === 'librae' ? '#F0D060' : '#F59E0B',
          }}>
            {batteryTech === 'librae' ? 'High-Yield Circular Recovery' : 'Landfill Accumulation'}
          </div>
          <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '6px', lineHeight: 1.4 }}>
            {batteryTech === 'librae'
              ? 'Designed from the atom up to be cleanly separated and recycled without emitting toxic pyrometallurgical fumes.'
              : 'Less than 5% of conventional lithium batteries are economically recycled; millions of tons risk entering landfills.'}
          </p>
        </div>
      </div>

      <div style={{
        padding: '10px 16px',
        borderRadius: '8px',
        background: 'rgba(16, 185, 129, 0.08)',
        border: '1px solid rgba(16, 185, 129, 0.25)',
        fontSize: '0.82rem',
        color: '#E0F2FE',
      }}>
        💡 <strong>Our Research Goal:</strong> A truly green future cannot be built on dirty extraction and toxic waste. Librae Energy researches materials that protect both the battery and the earth.
      </div>
    </div>
  );
}
