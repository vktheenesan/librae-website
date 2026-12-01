'use client';

import React from 'react';

// ── 1. LATO: Cyber Threat Observatory Motion ──
export function LatoCyberMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      {/* Radar Sweep Ring */}
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <defs>
          <radialGradient id="radarSweep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#0284C7" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </radialGradient>
          <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Concentric Defense Rings */}
        <circle cx="500" cy="300" r="140" fill="none" stroke="rgba(56,189,248,0.2)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="500" cy="300" r="240" fill="none" stroke="rgba(56,189,248,0.15)" strokeWidth="1" />
        <circle cx="500" cy="300" r="340" fill="none" stroke="rgba(56,189,248,0.1)" strokeWidth="1" strokeDasharray="8 8" />

        {/* Rotating Radar Scanner Line */}
        <line x1="500" y1="300" x2="840" y2="300" stroke="#38BDF8" strokeWidth="2" filter="url(#glowCyan)" opacity="0.8">
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 500 300"
            to="360 500 300"
            dur="6s"
            repeatCount="indefinite"
          />
        </line>

        {/* Cyber Threat Nodes & Interdiction Blips */}
        {[
          { cx: 380, cy: 220, label: 'BRUTE_FORCE [BLOCKED]', color: '#EF4444' },
          { cx: 620, cy: 190, label: 'PORT_SCAN [NEUTRALIZED]', color: '#F59E0B' },
          { cx: 340, cy: 380, label: 'DDOS_BURST [MITIGATED]', color: '#EF4444' },
          { cx: 660, cy: 370, label: 'CRED_LEAK [ALERTED]', color: '#38BDF8' },
        ].map((node, i) => (
          <g key={i}>
            <circle cx={node.cx} cy={node.cy} r="4" fill={node.color} filter="url(#glowCyan)">
              <animate attributeName="r" values="3;7;3" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.4;1;0.4" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <circle cx={node.cx} cy={node.cy} r="14" fill="none" stroke={node.color} strokeWidth="1" opacity="0.4">
              <animate attributeName="r" values="6;22;6" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0;0.8" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <text x={node.cx + 10} y={node.cy + 4} fill="#F8FAFC" fontSize="9" fontFamily="Space Mono, monospace" opacity="0.85">
              {node.label}
            </text>
          </g>
        ))}

        {/* Packet Stream Trajectories */}
        <path d="M 120 180 Q 350 250 500 300" fill="none" stroke="rgba(56,189,248,0.4)" strokeWidth="1.5" strokeDasharray="6 6">
          <animate attributeName="stroke-dashoffset" values="50;0" dur="2s" repeatCount="indefinite" />
        </path>
        <path d="M 880 140 Q 680 200 500 300" fill="none" stroke="rgba(239,68,68,0.4)" strokeWidth="1.5" strokeDasharray="6 6">
          <animate attributeName="stroke-dashoffset" values="50;0" dur="2.5s" repeatCount="indefinite" />
        </path>
      </svg>
    </div>
  );
}

// ── 2. LIA: Counter-Drone Interdiction Motion ──
export function LiaInterdictionMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <defs>
          <filter id="glowAmber" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Dynamic Flight Trajectory Curve */}
        <path
          d="M 50 520 Q 420 380 620 220 T 920 110"
          fill="none"
          stroke="rgba(245, 158, 11, 0.5)"
          strokeWidth="2"
          strokeDasharray="8 6"
        >
          <animate attributeName="stroke-dashoffset" values="100;0" dur="2s" repeatCount="indefinite" />
        </path>

        {/* Target Reticle (Tracking Drone Target) */}
        <g transform="translate(620, 220)">
          <circle cx="0" cy="0" r="32" fill="none" stroke="#F59E0B" strokeWidth="1.5" filter="url(#glowAmber)">
            <animate attributeName="r" values="30;36;30" dur="1.8s" repeatCount="indefinite" />
          </circle>
          <circle cx="0" cy="0" r="48" fill="none" stroke="rgba(245, 158, 11, 0.3)" strokeWidth="1" strokeDasharray="6 4">
            <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="10s" repeatCount="indefinite" />
          </circle>
          <line x1="-40" y1="0" x2="-12" y2="0" stroke="#F59E0B" strokeWidth="2" />
          <line x1="12" y1="0" x2="40" y2="0" stroke="#F59E0B" strokeWidth="2" />
          <line x1="0" y1="-40" x2="0" y2="-12" stroke="#F59E0B" strokeWidth="2" />
          <line x1="0" y1="12" x2="0" y2="40" stroke="#F59E0B" strokeWidth="2" />
          <circle cx="0" cy="0" r="3" fill="#EF4444" />
          <text x="42" y="-12" fill="#F59E0B" fontSize="10" fontFamily="Space Mono, monospace" fontWeight="700">
            TARGET ACQUIRED · 12ms LOCK
          </text>
          <text x="42" y="4" fill="#94A3B8" fontSize="8" fontFamily="Space Mono, monospace">
            VELOCITY: 180 KM/H · VECTOR: 042°
          </text>
        </g>

        {/* Kinetic Interception Pulse */}
        <circle cx="620" cy="220" r="0" fill="none" stroke="#F59E0B" strokeWidth="2" opacity="0.8">
          <animate attributeName="r" values="0;120" dur="2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

// ── 3. LEI: Spatial Reasoning & Physical Intelligence ──
export function LeiSpatialMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Ground Depth Grid */}
        <g stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1">
          <line x1="100" y1="480" x2="900" y2="480" />
          <line x1="160" y1="520" x2="840" y2="520" />
          <line x1="220" y1="560" x2="780" y2="560" />
          <line x1="500" y1="440" x2="200" y2="600" />
          <line x1="500" y1="440" x2="400" y2="600" />
          <line x1="500" y1="440" x2="600" y2="600" />
          <line x1="500" y1="440" x2="800" y2="600" />
        </g>

        {/* 3D Predictive Bounding Box (Vehicle / Drone) */}
        <g transform="translate(480, 240)">
          <rect x="-110" y="-70" width="220" height="140" fill="rgba(56, 189, 248, 0.05)" stroke="#38BDF8" strokeWidth="1.5" />
          <rect x="-95" y="-85" width="220" height="140" fill="none" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="-110" y1="-70" x2="-95" y2="-85" stroke="#38BDF8" strokeWidth="1" />
          <line x1="110" y1="-70" x2="125" y2="-85" stroke="#38BDF8" strokeWidth="1" />
          <line x1="-110" y1="70" x2="-95" y2="55" stroke="#38BDF8" strokeWidth="1" />
          <line x1="110" y1="70" x2="125" y2="55" stroke="#38BDF8" strokeWidth="1" />

          {/* Coordinate Tag */}
          <rect x="-110" y="-95" width="160" height="20" fill="rgba(2, 6, 23, 0.85)" stroke="#38BDF8" strokeWidth="1" />
          <text x="-102" y="-81" fill="#38BDF8" fontSize="9" fontFamily="Space Mono, monospace" fontWeight="700">
            LEI-SPATIAL: XYZ [2.4, 0.8, -1.2]
          </text>
        </g>

        {/* Spatial Scanning Laser Line */}
        <line x1="200" y1="180" x2="800" y2="180" stroke="rgba(56, 189, 248, 0.7)" strokeWidth="2">
          <animate attributeName="y1" values="180;420;180" dur="4s" repeatCount="indefinite" />
          <animate attributeName="y2" values="180;420;180" dur="4s" repeatCount="indefinite" />
        </line>
      </svg>
    </div>
  );
}

// ── 4. Librae Computer: Zero-Water Conductive Thermal Conduits ──
export function ComputerHeatFlowMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="heatGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#D4AF37" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Conductive Thermal Bus Lines (Heat Moving to Solid Heat Sink) */}
        {[80, 160, 240, 320, 400, 480].map((y, i) => (
          <g key={i}>
            <line x1="150" y1={y} x2="850" y2={y} stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
            <line
              x1="150"
              y1={y}
              x2="850"
              y2={y}
              stroke="url(#heatGradient)"
              strokeWidth="2"
              strokeDasharray="40 180"
            >
              <animate attributeName="stroke-dashoffset" values="220;0" dur={`${3 + i * 0.4}s`} repeatCount="indefinite" />
            </line>
          </g>
        ))}

        {/* Computing Node Matrix Markers */}
        <g transform="translate(750, 80)">
          <rect x="0" y="0" width="160" height="50" rx="8" fill="rgba(2, 6, 23, 0.85)" stroke="#10B981" strokeWidth="1" />
          <text x="12" y="22" fill="#10B981" fontSize="10" fontFamily="Space Mono, monospace" fontWeight="700">
            WATER USAGE: 0.00 L
          </text>
          <text x="12" y="38" fill="#94A3B8" fontSize="8" fontFamily="Space Mono, monospace">
            SOLID CONDUCTIVE CHILL
          </text>
        </g>
      </svg>
    </div>
  );
}

// ── 5. CAHAYA: Orbital Satellite Swath Scanner ──
export function CahayaOrbitMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Orbital Path Trail */}
        <path
          d="M 100 80 Q 500 260 900 480"
          fill="none"
          stroke="rgba(56, 189, 248, 0.4)"
          strokeWidth="2"
          strokeDasharray="8 6"
        />

        {/* Multispectral Ground Swath Beam */}
        <polygon
          points="500,180 320,520 680,520"
          fill="url(#swathGrad)"
          opacity="0.25"
        />
        <defs>
          <linearGradient id="swathGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Sweeping Ground Scanline */}
        <line x1="300" y1="520" x2="700" y2="520" stroke="#10B981" strokeWidth="2.5" opacity="0.8">
          <animate attributeName="x1" values="240;360;240" dur="5s" repeatCount="indefinite" />
          <animate attributeName="x2" values="640;760;640" dur="5s" repeatCount="indefinite" />
        </line>

        {/* Satellite Position Blip */}
        <circle cx="500" cy="180" r="5" fill="#38BDF8">
          <animate attributeName="r" values="4;7;4" dur="2s" repeatCount="indefinite" />
        </circle>
        <circle cx="500" cy="180" r="16" fill="none" stroke="#38BDF8" strokeWidth="1" opacity="0.6">
          <animate attributeName="r" values="8;24;8" dur="2s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

// ── 6. TARA: Coastal Maritime Synthetic Aperture Radar ──
export function TaraMaritimeMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Ocean Surface Radar Horizon Scan */}
        <path d="M 0 380 Q 500 370 1000 380" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" fill="none" />
        <path d="M 0 430 Q 500 420 1000 430" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1" fill="none" />
        <path d="M 0 490 Q 500 480 1000 490" stroke="rgba(56, 189, 248, 0.15)" strokeWidth="1" fill="none" />

        {/* Airborne Radar Beam Cones */}
        <polygon points="500,120 180,500 820,500" fill="rgba(56, 189, 248, 0.08)" />

        {/* Vessel Telemetry Markers */}
        {[
          { cx: 340, cy: 440, label: 'VESSEL_ID: IMO 948210 · AIS VERIFIED' },
          { cx: 680, cy: 420, label: 'VESSEL_ID: UNREGISTERED · RADAR TRACK' },
        ].map((v, i) => (
          <g key={i}>
            <circle cx={v.cx} cy={v.cy} r="4" fill="#38BDF8" />
            <circle cx={v.cx} cy={v.cy} r="18" fill="none" stroke="#38BDF8" strokeWidth="1">
              <animate attributeName="r" values="6;24" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.8;0" dur="2s" repeatCount="indefinite" />
            </circle>
            <text x={v.cx + 12} y={v.cy - 6} fill="#F8FAFC" fontSize="9" fontFamily="Space Mono, monospace">
              {v.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ── 7. LENUDA: Subsea ROV & Sonar Ripples ──
export function LenudaSubseaMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Volumetric ROV Light Beam Cones */}
        <polygon points="460,280 150,560 380,560" fill="rgba(255, 255, 255, 0.08)" />
        <polygon points="540,280 620,560 850,560" fill="rgba(255, 255, 255, 0.08)" />

        {/* Subsea Sonar Wavefront Expansion */}
        {[1, 2, 3].map((k) => (
          <circle key={k} cx="500" cy="280" r="0" fill="none" stroke="#38BDF8" strokeWidth="1.5">
            <animate attributeName="r" values="20;320" dur="4s" begin={`${k * 1.3}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0" dur="4s" begin={`${k * 1.3}s`} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Hydrostatic Depth Meter */}
        <g transform="translate(60, 80)">
          <rect x="0" y="0" width="150" height="46" rx="6" fill="rgba(2, 6, 23, 0.85)" stroke="#0284C7" strokeWidth="1" />
          <text x="12" y="20" fill="#38BDF8" fontSize="10" fontFamily="Space Mono, monospace" fontWeight="700">
            DEPTH: -1,842 M
          </text>
          <text x="12" y="36" fill="#94A3B8" fontSize="8" fontFamily="Space Mono, monospace">
            PRESSURE: 185 BAR
          </text>
        </g>
      </svg>
    </div>
  );
}

// ── 8. Dr. Ganoderma: Hyperspectral Canopy Scanner ──
export function GanodermaCanopyMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Hyperspectral Plantation Diagnostic Grid */}
        <g stroke="rgba(16, 185, 129, 0.2)" strokeWidth="1" strokeDasharray="4 4">
          <line x1="200" y1="200" x2="800" y2="200" />
          <line x1="200" y1="280" x2="800" y2="280" />
          <line x1="200" y1="360" x2="800" y2="360" />
          <line x1="300" y1="160" x2="300" y2="400" />
          <line x1="500" y1="160" x2="500" y2="400" />
          <line x1="700" y1="160" x2="700" y2="400" />
        </g>

        {/* Pathogen Detection Highlight Blips */}
        <g transform="translate(420, 270)">
          <rect x="-35" y="-35" width="70" height="70" fill="rgba(239, 68, 68, 0.15)" stroke="#EF4444" strokeWidth="1.5" />
          <circle cx="0" cy="0" r="4" fill="#EF4444" />
          <text x="42" y="4" fill="#EF4444" fontSize="9" fontFamily="Space Mono, monospace" fontWeight="700">
            GANODERMA SPORE SIGNATURE · BSR TIER 1
          </text>
        </g>

        <g transform="translate(680, 210)">
          <rect x="-30" y="-30" width="60" height="60" fill="rgba(16, 185, 129, 0.15)" stroke="#10B981" strokeWidth="1" />
          <circle cx="0" cy="0" r="4" fill="#10B981" />
          <text x="36" y="4" fill="#10B981" fontSize="9" fontFamily="Space Mono, monospace">
            HEALTHY CANOPY · NDVI: 0.84
          </text>
        </g>
      </svg>
    </div>
  );
}

// ── 9. Librae Energy: Solid-State Battery Ion Flow ──
export function BatteryIonFlowMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Ceramic Electrolyte Barrier Interface */}
        <line x1="500" y1="100" x2="500" y2="500" stroke="#10B981" strokeWidth="4" opacity="0.6" strokeDasharray="10 8" />

        {/* Li+ Ion Particles Moving Through Solid Barrier without Dendrite Formation */}
        {[160, 220, 280, 340, 400, 460].map((y, idx) => (
          <circle key={idx} cx="280" cy={y} r="4" fill="#38BDF8">
            <animate attributeName="cx" values="280;720" dur={`${2.5 + (idx % 3) * 0.5}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2.5 + (idx % 3) * 0.5}s`} repeatCount="indefinite" />
          </circle>
        ))}

        {/* Dendrite Suppression Indicator */}
        <g transform="translate(420, 60)">
          <rect x="0" y="0" width="160" height="32" rx="6" fill="rgba(2, 6, 23, 0.85)" stroke="#10B981" strokeWidth="1" />
          <text x="12" y="20" fill="#10B981" fontSize="9" fontFamily="Space Mono, monospace" fontWeight="700">
            DENDRITE INHIBITION: 100%
          </text>
        </g>
      </svg>
    </div>
  );
}

// ── 10. AYUSH & Formulations: Molecular Docking & Solubility Kinetics ──
export function BiophysicsAyushMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Molecular Bond Geometry */}
        <g stroke="rgba(212, 175, 55, 0.4)" strokeWidth="1.5">
          <line x1="450" y1="280" x2="520" y2="240" />
          <line x1="520" y1="240" x2="590" y2="280" />
          <line x1="590" y1="280" x2="590" y2="360" />
          <line x1="590" y1="360" x2="520" y2="400" />
          <line x1="520" y1="400" x2="450" y2="360" />
          <line x1="450" y1="360" x2="450" y2="280" />
        </g>

        {/* Molecular Atoms */}
        {[
          { cx: 450, cy: 280, color: '#D4AF37' },
          { cx: 520, cy: 240, color: '#10B981' },
          { cx: 590, cy: 280, color: '#38BDF8' },
          { cx: 590, cy: 360, color: '#D4AF37' },
          { cx: 520, cy: 400, color: '#10B981' },
          { cx: 450, cy: 360, color: '#38BDF8' },
        ].map((atom, idx) => (
          <circle key={idx} cx={atom.cx} cy={atom.cy} r="6" fill={atom.color}>
            <animate attributeName="r" values="5;7;5" dur="3s" repeatCount="indefinite" />
          </circle>
        ))}

        {/* Hansen Solubility Sphere Pulse */}
        <circle cx="520" cy="320" r="90" fill="none" stroke="rgba(212, 175, 55, 0.2)" strokeWidth="1" strokeDasharray="4 6">
          <animateTransform attributeName="transform" type="rotate" from="0 520 320" to="360 520 320" dur="20s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  );
}

// ── 11. Global Hero: Earth Sunrise Orbital Horizon ──
export function GlobalSunriseMotion() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden' }}>
      <svg viewBox="0 0 1000 600" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        {/* Orbital Starlight Horizon Arc */}
        <path d="M -100 520 Q 500 360 1100 520" fill="none" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="2" />

        {/* Sovereign Deeptech Corridors: Malaysia <-> India */}
        <path
          d="M 420 440 Q 560 380 720 460"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2"
          strokeDasharray="6 6"
        >
          <animate attributeName="stroke-dashoffset" values="50;0" dur="3s" repeatCount="indefinite" />
        </path>

        {/* Malaysia Hub Marker */}
        <circle cx="420" cy="440" r="4" fill="#10B981" />
        <circle cx="420" cy="440" r="14" fill="none" stroke="#10B981" strokeWidth="1">
          <animate attributeName="r" values="4;18;4" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <text x="350" y="470" fill="#F8FAFC" fontSize="9" fontFamily="Space Mono, monospace" fontWeight="700">
          🇲🇾 KUALA LUMPUR (HQ)
        </text>

        {/* India Hub Marker */}
        <circle cx="720" cy="460" r="4" fill="#F59E0B" />
        <circle cx="720" cy="460" r="14" fill="none" stroke="#F59E0B" strokeWidth="1">
          <animate attributeName="r" values="4;18;4" dur="2.5s" repeatCount="indefinite" />
        </circle>
        <text x="680" y="490" fill="#F8FAFC" fontSize="9" fontFamily="Space Mono, monospace" fontWeight="700">
          🇮🇳 CHENNAI (DPIIT)
        </text>
      </svg>
    </div>
  );
}
