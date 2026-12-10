'use client';
import { useEffect, useRef, useState } from 'react';

export default function SynapseVisualizer() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('synapse'); // 'conventional' | 'synapse'

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    let isVisible = true;

    const width = (canvas.width = canvas.parentElement.clientWidth || 600);
    const height = (canvas.height = 340);

    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.1 });
    observer.observe(canvas);

    // Drones / nodes
    const nodeCount = 9;
    const nodes = Array.from({ length: nodeCount }, (_, i) => ({
      x: width * 0.2 + (i % 3) * (width * 0.3) + (Math.random() * 40 - 20),
      y: 60 + Math.floor(i / 3) * 90 + (Math.random() * 30 - 15),
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      targetX: 0,
      targetY: 0,
    }));

    let step = 0;

    const render = () => {
      if (isVisible) {
        step += 0.015;
        ctx.clearRect(0, 0, width, height);

        // Update positions slightly (floating drone feel)
        nodes.forEach((n, idx) => {
          n.x += Math.sin(step + idx) * 0.45;
          n.y += Math.cos(step * 0.8 + idx) * 0.45;
        });

        // Draw connections
        if (mode === 'conventional') {
          // All-to-all messy broadcast lines (radio congestion)
          for (let i = 0; i < nodeCount; i++) {
            for (let j = i + 1; j < nodeCount; j++) {
              ctx.strokeStyle = 'rgba(239, 68, 68, 0.25)';
              ctx.lineWidth = 1;
              ctx.setLineDash([4, 4]);
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(nodes[j].x, nodes[j].y);
              ctx.stroke();
            }
          }
          ctx.setLineDash([]);
        } else {
          // Synapse: Minimal local spatial awareness vectors (emerald & gold)
          for (let i = 0; i < nodeCount; i++) {
            // Only connect to nearest 2 neighbors
            const neighbors = nodes
              .map((other, idx) => ({ idx, dist: Math.hypot(other.x - nodes[i].x, other.y - nodes[i].y) }))
              .filter((item) => item.idx !== i)
              .sort((a, b) => a.dist - b.dist)
              .slice(0, 2);

            neighbors.forEach((nbr) => {
              const targetNode = nodes[nbr.idx];
              const grad = ctx.createLinearGradient(nodes[i].x, nodes[i].y, targetNode.x, targetNode.y);
              grad.addColorStop(0, 'rgba(16, 185, 129, 0.7)');
              grad.addColorStop(1, 'rgba(212, 175, 55, 0.7)');
              ctx.strokeStyle = grad;
              ctx.lineWidth = 2;
              ctx.beginPath();
              ctx.moveTo(nodes[i].x, nodes[i].y);
              ctx.lineTo(targetNode.x, targetNode.y);
              ctx.stroke();

              // Moving packet pulse along the line
              const pulsePos = (step * 2 + i * 0.3) % 1;
              const px = nodes[i].x + (targetNode.x - nodes[i].x) * pulsePos;
              const py = nodes[i].y + (targetNode.y - nodes[i].y) * pulsePos;
              ctx.fillStyle = '#F0D060';
              ctx.beginPath();
              ctx.arc(px, py, 2.5, 0, Math.PI * 2);
              ctx.fill();
            });
          }
        }

        // Draw Drone Nodes
        nodes.forEach((n, i) => {
          // Halo
          ctx.fillStyle = mode === 'synapse' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 18, 0, Math.PI * 2);
          ctx.fill();

          // Body
          ctx.fillStyle = mode === 'synapse' ? '#10B981' : '#F87171';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
          ctx.fill();

          // Drone icon glyph
          ctx.fillStyle = '#000A1A';
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
          ctx.fill();

          // Label
          ctx.fillStyle = '#94A3B8';
          ctx.font = '10px Space Mono, monospace';
          ctx.fillText(`UAV-0${i + 1}`, n.x - 16, n.y + 24);
        });
      }

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
      observer.disconnect();
    };
  }, [mode]);

  return (
    <div className="librae-demo-shell" style={{
      background: 'rgba(0, 10, 26, 0.85)',
      borderRadius: '16px',
      border: '1px solid rgba(212, 175, 55, 0.2)',
      padding: '1.75rem',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        marginBottom: '1rem',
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
            SYNAPSE COORDINATION LAB
          </span>
          <h4 style={{ color: '#F0F4FF', fontSize: '1.15rem', marginTop: '2px' }}>
            Machine Swarm Communication Density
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
            onClick={() => setMode('conventional')}
            style={{
              padding: '6px 14px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: mode === 'conventional' ? 'rgba(239, 68, 68, 0.25)' : 'transparent',
              color: mode === 'conventional' ? '#F87171' : '#94A3B8',
            }}
          >
            Conventional Network (36 Channels)
          </button>
          <button
            onClick={() => setMode('synapse')}
            style={{
              padding: '6px 16px',
              borderRadius: '100px',
              fontSize: '0.78rem',
              fontFamily: 'Space Mono, monospace',
              cursor: 'pointer',
              border: 'none',
              background: mode === 'synapse' ? 'rgba(16, 185, 129, 0.25)' : 'transparent',
              color: mode === 'synapse' ? '#34D399' : '#94A3B8',
            }}
          >
            ✨ Synapse Spatial Mesh (8 Channels)
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} style={{ width: '100%', height: '340px', borderRadius: '10px', background: '#000814' }} />

      <div style={{
        marginTop: '1rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '1rem',
        fontSize: '0.8rem',
        color: '#A0B0CC',
      }}>
        <div style={{
          background: 'rgba(0, 20, 50, 0.4)',
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          <div style={{ color: mode === 'synapse' ? '#34D399' : '#F87171', fontWeight: 700, marginBottom: '2px' }}>
            {mode === 'synapse' ? 'Reduced Network Crowding' : 'Excessive Broadcast Chatter'}
          </div>
          {mode === 'synapse'
            ? 'Nodes share spatial vectors only with immediate local neighbors. 78% reduction in telemetry load.'
            : 'Every machine broadcasts state to every other machine continuously, causing network collisions as the fleet scales.'}
        </div>
        <div style={{
          background: 'rgba(0, 20, 50, 0.4)',
          padding: '10px 14px',
          borderRadius: '8px',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}>
          <div style={{ color: '#F0D060', fontWeight: 700, marginBottom: '2px' }}>Research Status</div>
          Hardware design & computer-simulation stage. Physical ASIC validation remains ahead.
        </div>
      </div>
    </div>
  );
}
