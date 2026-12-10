'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import {
  LatoCyberMotion,
  LiaInterdictionMotion,
  LeiSpatialMotion,
  ComputerHeatFlowMotion,
  CahayaOrbitMotion,
  TaraMaritimeMotion,
  LenudaSubseaMotion,
  GanodermaCanopyMotion,
  BatteryIonFlowMotion,
  BiophysicsAyushMotion,
  GlobalSunriseMotion,
} from './TechMotionOverlays';

export default function CinematicVisualHero({
  imageSrc,
  altText = 'Librae Technology Visual',
  badgeText = 'SOVEREIGN SYSTEM',
  telemetryText = 'LIVE TELEMETRY · 60 FPS',
  aspectRatio = '16/9',
  motionType = 'none',
  caption = '',
}) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const renderMotionOverlay = () => {
    switch (motionType) {
      case 'lato':
        return <LatoCyberMotion />;
      case 'lia':
        return <LiaInterdictionMotion />;
      case 'lei':
        return <LeiSpatialMotion />;
      case 'computer':
        return <ComputerHeatFlowMotion />;
      case 'cahaya':
        return <CahayaOrbitMotion />;
      case 'tara':
        return <TaraMaritimeMotion />;
      case 'lenuda':
        return <LenudaSubseaMotion />;
      case 'ganoderma':
        return <GanodermaCanopyMotion />;
      case 'battery':
        return <BatteryIonFlowMotion />;
      case 'ayush':
        return <BiophysicsAyushMotion />;
      case 'sunrise':
        return <GlobalSunriseMotion />;
      default:
        return null;
    }
  };

  return (
    <div className="librae-cinematic-stage" style={{ maxWidth: '1200px', margin: '0 auto 4rem', padding: '0 1.5rem' }}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio: aspectRatio,
          borderRadius: '20px',
          overflow: 'hidden',
          border: '1px solid rgba(212, 175, 55, 0.3)',
          background: '#01040D',
          boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.9), 0 0 30px rgba(56, 189, 248, 0.15)',
          perspective: '1000px',
        }}
      >
        {/* Base Layer: High-Resolution Photographic/3D Render with Subtle Ken Burns Pan */}
        <div
          style={{
            position: 'absolute',
            inset: '-5%',
            width: '110%',
            height: '110%',
            transform: `translate3d(${mousePos.x * 14}px, ${mousePos.y * 14}px, 0) scale(1.03)`,
            transition: 'transform 0.25s cubic-bezier(0.25, 1, 0.5, 1)',
            willChange: 'transform',
          }}
        >
          <Image
            src={imageSrc}
            alt={altText}
            fill
            sizes="(max-width: 1200px) 100vw, 1200px"
            priority
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
            }}
          />
        </div>

        {/* Cinematic Lighting Vignette Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 50%, rgba(2, 6, 23, 0) 40%, rgba(2, 6, 23, 0.75) 100%), linear-gradient(180deg, rgba(2,6,23,0.4) 0%, transparent 20%, transparent 80%, rgba(2,6,23,0.9) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* Dynamic Technology-Explaining Motion Layer (SVGs/Canvases) */}
        {renderMotionOverlay()}

        {/* Top Header HUD: Badges & Sensor Coordinates */}
        <div
          style={{
            position: 'absolute',
            top: '20px',
            left: '24px',
            right: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pointerEvents: 'none',
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '100px',
              background: 'rgba(2, 6, 23, 0.8)',
              border: '1px solid rgba(212, 175, 55, 0.5)',
              backdropFilter: 'blur(8px)',
            }}
          >
            <span
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: '#10B981',
                boxShadow: '0 0 10px #10B981',
                display: 'inline-block',
              }}
            />
            <span
              style={{
                fontSize: '0.75rem',
                fontFamily: 'Space Mono, monospace',
                fontWeight: 700,
                color: '#F0D060',
                letterSpacing: '1px',
                textTransform: 'uppercase',
              }}
            >
              {badgeText}
            </span>
          </div>

          <div
            style={{
              padding: '6px 14px',
              borderRadius: '100px',
              background: 'rgba(2, 6, 23, 0.75)',
              border: '1px solid rgba(56, 189, 248, 0.3)',
              backdropFilter: 'blur(8px)',
              fontSize: '0.72rem',
              fontFamily: 'Space Mono, monospace',
              color: '#38BDF8',
              letterSpacing: '0.5px',
            }}
          >
            {telemetryText}
          </div>
        </div>

        {/* Bottom Editorial Caption Bar */}
        {caption && (
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '24px 28px',
              background: 'linear-gradient(0deg, rgba(2, 6, 23, 0.95) 0%, rgba(2, 6, 23, 0.6) 70%, transparent 100%)',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              zIndex: 10,
            }}
          >
            <p
              style={{
                margin: 0,
                fontSize: '0.9rem',
                color: '#E2E8F0',
                lineHeight: 1.5,
                maxWidth: '850px',
              }}
            >
              {caption}
            </p>
            <span
              style={{
                fontSize: '0.7rem',
                fontFamily: 'Space Mono, monospace',
                color: '#94A3B8',
                letterSpacing: '1px',
              }}
            >
              LIBRAE PHYSICAL VISUAL LAYER
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
