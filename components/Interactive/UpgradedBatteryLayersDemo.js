'use client';
import { useState } from 'react';

export default function UpgradedBatteryLayersDemo() {
  const [selectedLayer, setSelectedLayer] = useState('electrolyte');

  const layers = {
    cathode: {
      name: 'Earth-Abundant Mineral Cathode',
      status: 'Librae Clean Architecture',
      materials: 'Iron, manganese, sulfur complexes (Zero cobalt, zero nickel)',
      advantage: 'Eliminates open-pit toxic mining and humanitarian exploitation in supply chains.',
      standardIssue: 'Standard batteries require heavy cobalt and nickel, causing severe environmental pollution.',
    },
    electrolyte: {
      name: 'Non-Flammable Solid-State Ceramic Separator',
      status: 'Librae Clean Architecture',
      materials: 'Solid oxide/sulfide ceramic ionic conductor (Zero organic solvent liquids)',
      advantage: 'Physically impossible to catch fire or undergo thermal runaway, even if punctured.',
      standardIssue: 'Standard batteries use volatile organic liquid electrolytes that ignite when shorted.',
    },
    anode: {
      name: 'Stabilized Silicon-Carbon Composite Anode',
      status: 'Librae Clean Architecture',
      materials: 'Micro-engineered silicon-carbon matrix (Zero dendrite puncture)',
      advantage: '3x higher energy storage density with 10,000+ deep discharge cycles.',
      standardIssue: 'Standard graphite anodes degrade rapidly and form metallic dendrite needles.',
    },
  };

  const current = layers[selectedLayer];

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
          <span style={{ fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', color: '#10B981', fontWeight: 600 }}>
            Clean Energy Storage Chemistry
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Librae Solid-State Battery: Inside the Non-Flammable Layers
          </h4>
        </div>

        <div style={{ fontSize: '0.8rem', color: '#6EE7B7', fontWeight: 600, background: 'rgba(16, 185, 129, 0.1)', padding: '4px 12px', borderRadius: '100px', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
          100% Solid-State Architecture · *Cell Prototype Specification
        </div>
      </div>

      {/* Layer Interactive Anatomy */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}>
          {/* Battery Layers Cross-Section Visual */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Click A Battery Layer To Inspect:
            </span>

            {/* Cathode Layer */}
            <div
              onClick={() => setSelectedLayer('cathode')}
              style={{
                padding: '16px 20px',
                borderRadius: '8px',
                background: selectedLayer === 'cathode' ? 'rgba(56, 189, 248, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                border: selectedLayer === 'cathode' ? '2px solid #38BDF8' : '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: '#38BDF8', fontSize: '0.95rem' }}>1. Cathode (+) Layer</span>
                <span style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>Earth-Abundant Minerals</span>
              </div>
            </div>

            {/* Solid Electrolyte Layer */}
            <div
              onClick={() => setSelectedLayer('electrolyte')}
              style={{
                padding: '16px 20px',
                borderRadius: '8px',
                background: selectedLayer === 'electrolyte' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                border: selectedLayer === 'electrolyte' ? '2px solid #10B981' : '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: '#34D399', fontSize: '0.95rem' }}>2. Solid Ceramic Separator</span>
                <span style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>Non-Flammable / Zero Liquid</span>
              </div>
            </div>

            {/* Anode Layer */}
            <div
              onClick={() => setSelectedLayer('anode')}
              style={{
                padding: '16px 20px',
                borderRadius: '8px',
                background: selectedLayer === 'anode' ? 'rgba(245, 158, 11, 0.2)' : 'rgba(255, 255, 255, 0.03)',
                border: selectedLayer === 'anode' ? '2px solid #F59E0B' : '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700, color: '#FBBF24', fontSize: '0.95rem' }}>3. Anode (-) Layer</span>
                <span style={{ fontSize: '0.75rem', color: '#CBD5E1' }}>Silicon-Carbon Matrix</span>
              </div>
            </div>
          </div>

          {/* Layer Deep-Dive Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '1.5rem',
          }}>
            <span style={{ fontSize: '0.72rem', color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700 }}>
              Layer Breakdown
            </span>
            <h5 style={{ margin: '6px 0 12px', fontSize: '1.2rem', color: '#F8FAFC', fontWeight: 800 }}>
              {current.name}
            </h5>

            <div style={{ marginBottom: '12px' }}>
              <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Active Materials:</span>
              <p style={{ margin: '2px 0 0', fontSize: '0.9rem', color: '#E2E8F0', fontWeight: 600 }}>
                {current.materials}
              </p>
            </div>

            <div style={{ marginBottom: '12px', background: 'rgba(16, 185, 129, 0.08)', padding: '10px 12px', borderRadius: '6px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
              <span style={{ fontSize: '0.75rem', color: '#34D399', fontWeight: 700 }}>Librae Technological Advantage:</span>
              <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: '#D1FAE5' }}>
                {current.advantage}
              </p>
            </div>

            <div style={{ background: 'rgba(239, 68, 68, 0.08)', padding: '10px 12px', borderRadius: '6px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
              <span style={{ fontSize: '0.75rem', color: '#F87171', fontWeight: 700 }}>The Problem with Traditional Batteries:</span>
              <p style={{ margin: '2px 0 0', fontSize: '0.85rem', color: '#FECACA' }}>
                {current.standardIssue}
              </p>
            </div>
          </div>
        </div>

        {/* Big Bottom Takeaway */}
        <div style={{
          background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.1), rgba(56, 189, 248, 0.1))',
          padding: '1rem 1.5rem',
          borderRadius: '8px',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <div>
            <div style={{ fontWeight: 800, color: '#F0F4FF', fontSize: '0.95rem' }}>
              Solving the Green Technology Hypocrisy
            </div>
            <div style={{ color: '#94A3B8', fontSize: '0.82rem', marginTop: '2px' }}>
              We cannot solve climate change with batteries that destroy indigenous lands through open-pit mining or poison water tables in landfills.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
