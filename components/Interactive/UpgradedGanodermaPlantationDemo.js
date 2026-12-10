'use client';
import { useState } from 'react';

export default function UpgradedGanodermaPlantationDemo() {
  const [viewMode, setViewMode] = useState('multispectral'); // 'rgb' | 'multispectral'
  const [selectedTree, setSelectedTree] = useState(null);

  // 12-tree sample grid representing plantation block 4B
  const plantationTrees = [
    { id: 1, x: 1, y: 1, status: 'healthy', ndvi: 0.88, ndre: 0.72 },
    { id: 2, x: 2, y: 1, status: 'healthy', ndvi: 0.85, ndre: 0.70 },
    { id: 3, x: 3, y: 1, status: 'infected', ndvi: 0.62, ndre: 0.38, note: 'Early Basal Stem Rot detected inside lower trunk tissue. Canopy looks completely normal to naked eye.' },
    { id: 4, x: 4, y: 1, status: 'healthy', ndvi: 0.89, ndre: 0.74 },
    { id: 5, x: 1, y: 2, status: 'healthy', ndvi: 0.84, ndre: 0.69 },
    { id: 6, x: 2, y: 2, status: 'infected', ndvi: 0.58, ndre: 0.31, note: 'Vascular blockage detected. Recommend immediate trenching quarantine to protect neighboring roots.' },
    { id: 7, x: 3, y: 2, status: 'healthy', ndvi: 0.86, ndre: 0.71 },
    { id: 8, x: 4, y: 2, status: 'healthy', ndvi: 0.87, ndre: 0.73 },
    { id: 9, x: 1, y: 3, status: 'healthy', ndvi: 0.83, ndre: 0.68 },
    { id: 10, x: 2, y: 3, status: 'healthy', ndvi: 0.85, ndre: 0.70 },
    { id: 11, x: 3, y: 3, status: 'infected', ndvi: 0.64, ndre: 0.40, note: 'Early spore colonization detected at root zone.' },
    { id: 12, x: 4, y: 3, status: 'healthy', ndvi: 0.88, ndre: 0.72 },
  ];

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
            Agricultural Disease Detection · *Field Plantation Trial Data
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Satellite Plantation View: Oil Palm Basal Stem Rot Detection
          </h4>
        </div>

        {/* View Switcher */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.05)', padding: '4px', borderRadius: '8px' }}>
          <button
            onClick={() => setViewMode('rgb')}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: viewMode === 'rgb' ? '#475569' : 'transparent',
              color: '#FFF',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Human Eye (Visible RGB)
          </button>
          <button
            onClick={() => setViewMode('multispectral')}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: viewMode === 'multispectral' ? '#10B981' : 'transparent',
              color: viewMode === 'multispectral' ? '#000A1A' : '#94A3B8',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Dr. Ganoderma AI (Multispectral Red-Edge)
          </button>
        </div>
      </div>

      {/* Main Grid View */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
          marginBottom: '1.5rem',
        }}>
          {/* Plantation Map Canvas */}
          <div style={{
            background: 'radial-gradient(ellipse at center, #0B2117 0%, #030A07 100%)',
            padding: '1.5rem',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.75rem', color: '#6EE7B7' }}>
              <span>FIELD BLOCK 04-B (40 Hectares)</span>
              <span>{viewMode === 'multispectral' ? '3 UNDERGROUND INFECTIONS DETECTED' : 'ALL TREES APPEAR HEALTHY'}</span>
            </div>

            {/* Tree Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '12px',
            }}>
              {plantationTrees.map((t) => {
                const isInfected = t.status === 'infected';
                const showRed = viewMode === 'multispectral' && isInfected;

                return (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTree(t)}
                    style={{
                      background: showRed ? 'rgba(239, 68, 68, 0.25)' : 'rgba(16, 185, 129, 0.08)',
                      border: showRed ? '2px solid #EF4444' : '1px solid rgba(16, 185, 129, 0.2)',
                      borderRadius: '8px',
                      padding: '12px 6px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      transition: 'all 0.2s',
                      boxShadow: showRed ? '0 0 12px rgba(239, 68, 68, 0.4)' : 'none',
                    }}
                  >
                    <div style={{ fontSize: '1.8rem', filter: showRed ? 'hue-rotate(300deg)' : 'none' }}>
                      🌴
                    </div>
                    <div style={{ fontSize: '0.7rem', color: showRed ? '#FCA5A5' : '#A7F3D0', fontWeight: 700, marginTop: '4px' }}>
                      Tree #{t.id}
                    </div>
                    <div style={{ fontSize: '0.62rem', color: '#94A3B8' }}>
                      {viewMode === 'multispectral' ? (showRed ? '⚠️ Early BSR' : '✓ Normal') : 'Green'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inspection Inspector Card */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            padding: '1.5rem',
            minHeight: '260px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}>
            {selectedTree ? (
              <div>
                <span style={{ fontSize: '0.72rem', color: '#10B981', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: 700 }}>
                  Palm Inspection Dossier · Tree #{selectedTree.id}
                </span>
                <h5 style={{ margin: '6px 0 12px', fontSize: '1.25rem', color: selectedTree.status === 'infected' && viewMode === 'multispectral' ? '#F87171' : '#34D399', fontWeight: 800 }}>
                  {viewMode === 'multispectral' && selectedTree.status === 'infected' ? 'Early Basal Stem Rot (Ganoderma boninense)' : 'Healthy Palm Vegetation'}
                </h5>
                <p style={{ fontSize: '0.88rem', color: '#CBD5E1', lineHeight: 1.5 }}>
                  {viewMode === 'multispectral' && selectedTree.status === 'infected'
                    ? selectedTree.note
                    : 'Reflectance indices show normal moisture circulation and healthy crown chlorophyll.'}
                </p>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '6px 12px', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.65rem', color: '#94A3B8' }}>NDVI Score:</span>
                    <div style={{ fontWeight: 700, color: '#FFF' }}>{selectedTree.ndvi}</div>
                  </div>
                  <div style={{ background: 'rgba(0,0,0,0.3)', padding: '6px 12px', borderRadius: '6px' }}>
                    <span style={{ fontSize: '0.65rem', color: '#94A3B8' }}>NDRE (Red-Edge):</span>
                    <div style={{ fontWeight: 700, color: selectedTree.status === 'infected' ? '#F87171' : '#34D399' }}>{selectedTree.ndre}</div>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ color: '#94A3B8', fontSize: '0.9rem', textAlign: 'center', margin: 'auto 0' }}>
                <div style={{ fontSize: '2rem', marginBottom: '8px' }}>👆</div>
                Click any palm tree on the plantation grid to inspect its subsurface diagnostic data.
              </div>
            )}

            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', marginTop: '1rem' }}>
              <a
                href="https://drganoderma.librae.work"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  background: '#10B981',
                  color: '#000A1A',
                  fontWeight: 800,
                  padding: '8px 18px',
                  borderRadius: '6px',
                  fontSize: '0.82rem',
                  textDecoration: 'none',
                }}
              >
                Launch Live Portal (drganoderma.librae.work) ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
