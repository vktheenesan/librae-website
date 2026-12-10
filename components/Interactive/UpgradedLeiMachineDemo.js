'use client';
import { useState, useEffect } from 'react';

export default function UpgradedLeiMachineDemo() {
  const [mode, setMode] = useState('lei'); // 'lei' | 'cloud'
  const [carX, setCarX] = useState(10);
  const [obstacleAppeared, setObstacleAppeared] = useState(false);
  const [collisionAvoided, setCollisionAvoided] = useState(false);
  const [decisionTime, setDecisionTime] = useState(null);
  const [running, setRunning] = useState(false);

  const startSimulation = () => {
    setCarX(10);
    setObstacleAppeared(false);
    setCollisionAvoided(false);
    setDecisionTime(null);
    setRunning(true);
  };

  useEffect(() => {
    if (!running) return;

    // Vehicle starts moving
    const timer1 = setTimeout(() => {
      setCarX(40);
      setObstacleAppeared(true);
    }, 600);

    // Obstacle detected
    const timer2 = setTimeout(() => {
      if (mode === 'lei') {
        // LEI responds in 1.8ms
        setDecisionTime('1.8 ms (Local Silicon)');
        setCarX(48); // swerves cleanly
        setCollisionAvoided(true);
        setRunning(false);
      } else {
        // Cloud latency: 420ms delay
        setDecisionTime('420 ms (Cloud Roundtrip)');
        setCarX(65); // too late, emergency stop/impact
        setCollisionAvoided(false);
        setRunning(false);
      }
    }, mode === 'lei' ? 800 : 1600);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [running, mode]);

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
            Real-Time Edge Spatial Demonstration
          </span>
          <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
            Autonomous Machine Response: Local LEI vs. Cloud AI
          </h4>
        </div>

        {/* Mode Switcher */}
        <div style={{ display: 'flex', gap: '8px', background: 'rgba(255, 255, 255, 0.05)', padding: '4px', borderRadius: '8px' }}>
          <button
            onClick={() => { setMode('lei'); setRunning(false); setDecisionTime(null); }}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: mode === 'lei' ? '#0284C7' : 'transparent',
              color: mode === 'lei' ? '#FFF' : '#94A3B8',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            LEI On-Chip (1.5W)
          </button>
          <button
            onClick={() => { setMode('cloud'); setRunning(false); setDecisionTime(null); }}
            style={{
              padding: '6px 14px',
              borderRadius: '6px',
              border: 'none',
              background: mode === 'cloud' ? '#475569' : 'transparent',
              color: mode === 'cloud' ? '#FFF' : '#94A3B8',
              fontWeight: 700,
              cursor: 'pointer',
              fontSize: '0.8rem',
            }}
          >
            Cloud AI (450W + 5G)
          </button>
        </div>
      </div>

      {/* Visual Animation Track */}
      <div style={{ padding: '2rem 1.75rem' }}>
        <div style={{
          position: 'relative',
          height: '140px',
          background: 'radial-gradient(ellipse at bottom, #0C1A30 0%, #030816 100%)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          overflow: 'hidden',
          marginBottom: '1.5rem',
        }}>
          {/* Track Road */}
          <div style={{
            position: 'absolute',
            bottom: '20px',
            left: 0,
            right: 0,
            height: '4px',
            background: 'repeating-linear-gradient(90deg, #334155, #334155 20px, transparent 20px, transparent 40px)',
          }} />

          {/* Autonomous Machine (Inspection Rover) */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            left: `${carX}%`,
            transition: 'left 0.4s ease-out',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <div style={{
              fontSize: '2.2rem',
              transform: mode === 'lei' && collisionAvoided ? 'rotate(-10deg)' : 'none',
              transition: 'transform 0.3s',
            }}>
              🚜
            </div>
            <span style={{ fontSize: '0.65rem', color: '#38BDF8', fontWeight: 700, background: 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: '4px' }}>
              Autonomous Rover
            </span>
          </div>

          {/* Obstacle (Industrial Hazard) */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            left: '68%',
            opacity: obstacleAppeared ? 1 : 0.2,
            transition: 'opacity 0.3s',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}>
            <div style={{ fontSize: '2.2rem' }}>🚧</div>
            <span style={{ fontSize: '0.65rem', color: '#F87171', fontWeight: 700, background: 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: '4px' }}>
              Hazard
            </span>
          </div>

          {/* Spatial Sensor Beam */}
          {obstacleAppeared && (
            <div style={{
              position: 'absolute',
              bottom: '40px',
              left: `${carX + 5}%`,
              width: `${Math.max(0, 68 - carX - 5)}%`,
              height: '2px',
              background: mode === 'lei' ? '#38BDF8' : '#F59E0B',
              boxShadow: mode === 'lei' ? '0 0 10px #38BDF8' : '0 0 10px #F59E0B',
            }} />
          )}
        </div>

        {/* Live Metrics Row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Reaction Latency <span style={{ color: '#38BDF8', fontSize: '0.65rem' }}>*Empirical Silicon</span></span>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: mode === 'lei' ? '#38BDF8' : '#F59E0B', marginTop: '4px' }}>
              {decisionTime || (mode === 'lei' ? '< 1.8 ms' : '420 ms')}
            </div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Power Draw <span style={{ color: '#34D399', fontSize: '0.65rem' }}>*Testbed Spec</span></span>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: mode === 'lei' ? '#34D399' : '#EF4444', marginTop: '4px' }}>
              {mode === 'lei' ? '1.5 Watts' : '450 Watts'}
            </div>
          </div>
          <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
            <span style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase' }}>Connectivity Requirement</span>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#F0F4FF', marginTop: '4px' }}>
              {mode === 'lei' ? '100% Air-Gapped' : 'Constant 5G / Fiber'}
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button
          onClick={startSimulation}
          disabled={running}
          style={{
            background: 'linear-gradient(135deg, #0284C7, #0369A1)',
            color: '#FFFFFF',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '8px',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        >
          {running ? 'Evaluating Spatial Environment...' : 'Simulate Obstacle Encounter →'}
        </button>
      </div>
    </div>
  );
}
