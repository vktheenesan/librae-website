'use client';
import { useState } from 'react';

export default function UpgradedSynapseDroneDemo() {
  const [mode, setMode] = useState('synapse'); // 'synapse' | 'central'

  const drones = [
    { id: 1, x: 20, y: 35, role: 'Survey Leader' },
    { id: 2, x: 45, y: 20, role: 'Infrared Scout' },
    { id: 3, x: 75, y: 30, role: 'LiDAR Mapper' },
    { id: 4, x: 35, y: 70, role: 'Pest Detector' },
    { id: 5, x: 65, y: 65, role: 'Perimeter Guard' },
  ];

  return (
    <div className="librae-demo-shell synapse-demo-shell" style={{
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
            Autonomous Swarm Coordination
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Synapse Mesh Network vs. Centralized Radio Tower
          </h4>
        </div>

        {/* Mode Toggle */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.05)', padding: '4px', borderRadius: '8px' }}>
          <button
            onClick={() => setMode('synapse')}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: mode === 'synapse' ? '#10B981' : 'transparent',
              color: mode === 'synapse' ? '#000A1A' : '#94A3B8',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Synapse Peer-Mesh (78% Bandwidth Cut)
          </button>
          <button
            onClick={() => setMode('central')}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: mode === 'central' ? '#EF4444' : 'transparent',
              color: '#FFF',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Central Tower (Radio Jam / High Delay)
          </button>
        </div>
      </div>

      {/* Visual Arena */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <div style={{
          position: 'relative',
          height: '280px',
          background: 'radial-gradient(circle at center, #0B192C 0%, #030712 100%)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
          marginBottom: '1.5rem',
        }}>
          {/* Central Base Station (Shown in Central Mode) */}
          {mode === 'central' && (
            <div style={{
              position: 'absolute',
              top: '15px',
              left: '50%',
              transform: 'translateX(-50%)',
              textAlign: 'center',
            }}>
              <div style={{ fontSize: '2rem' }}>📡</div>
              <span style={{ fontSize: '0.7rem', color: '#EF4444', fontWeight: 700, background: 'rgba(0,0,0,0.7)', padding: '2px 8px', borderRadius: '4px' }}>
                Central Base Station (Congested Bottleneck)
              </span>
            </div>
          )}

          {/* SVG Connection Beams */}
          <svg className="synapse-beams" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
            {mode === 'synapse' ? (
              // Decentralized Peer-to-Peer Mesh Lines
              <>
                <line x1="20%" y1="35%" x2="45%" y2="20%" stroke="#10B981" strokeWidth="2" strokeDasharray="4" />
                <line x1="45%" y1="20%" x2="75%" y2="30%" stroke="#10B981" strokeWidth="2" strokeDasharray="4" />
                <line x1="20%" y1="35%" x2="35%" y2="70%" stroke="#10B981" strokeWidth="2" strokeDasharray="4" />
                <line x1="35%" y1="70%" x2="65%" y2="65%" stroke="#10B981" strokeWidth="2" strokeDasharray="4" />
                <line x1="75%" y1="30%" x2="65%" y2="65%" stroke="#10B981" strokeWidth="2" strokeDasharray="4" />
                <line x1="45%" y1="20%" x2="65%" y2="65%" stroke="#10B981" strokeWidth="1" strokeOpacity="0.4" />
              </>
            ) : (
              // Everyone funneling back to Central Base Station
              <>
                <line x1="50%" y1="25px" x2="20%" y2="35%" stroke="#EF4444" strokeWidth="1.5" />
                <line x1="50%" y1="25px" x2="45%" y2="20%" stroke="#EF4444" strokeWidth="1.5" />
                <line x1="50%" y1="25px" x2="75%" y2="30%" stroke="#EF4444" strokeWidth="1.5" />
                <line x1="50%" y1="25px" x2="35%" y2="70%" stroke="#EF4444" strokeWidth="1.5" />
                <line x1="50%" y1="25px" x2="65%" y2="65%" stroke="#EF4444" strokeWidth="1.5" />
              </>
            )}
          </svg>

          {/* Drones */}
          {drones.map((d) => (
            <div
              key={d.id}
              className="synapse-drone-node"
              style={{
                position: 'absolute',
                top: `${d.y}%`,
                left: `${d.x}%`,
                transform: 'translate(-50%, -50%)',
                textAlign: 'center',
                transition: 'all 0.5s ease',
              }}
            >
              <div style={{
                fontSize: '1.8rem',
                filter: mode === 'synapse' ? 'drop-shadow(0 0 8px rgba(16, 185, 129, 0.6))' : 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.4))',
              }}>
                🛸
              </div>
              <div style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                color: mode === 'synapse' ? '#6EE7B7' : '#FCA5A5',
                background: 'rgba(0, 0, 0, 0.75)',
                padding: '2px 6px',
                borderRadius: '4px',
                whiteSpace: 'nowrap',
              }}>
                Drone #{d.id} · {d.role}
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Callouts */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '1rem',
        }}>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Swarm Communication Model</span>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: mode === 'synapse' ? '#10B981' : '#EF4444', marginTop: '4px' }}>
              {mode === 'synapse' ? 'Local Peer Mesh (No Base Station)' : 'Single Point of Failure (Base Tower)'}
            </div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Radio Telemetry Bandwidth <span style={{ color: '#10B981', fontSize: '0.65rem' }}>*RF Swarm Simulation</span></span>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: mode === 'synapse' ? '#10B981' : '#F59E0B', marginTop: '4px' }}>
              {mode === 'synapse' ? '78% Less Radio Noise (*Simulation Model)' : 'Congested Radio Channels'}
            </div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>GPS / Jamming Resilience</span>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#F0F4FF', marginTop: '4px' }}>
              {mode === 'synapse' ? 'Flies Even If 1 Drone Is Lost' : 'Collapses If Tower Is Jammed'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
