'use client';
import { useEffect, useRef } from 'react';

export default function EarthHorizonCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let isVisible = true;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Observer to pause animation when off-screen
    const observer = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    }, { threshold: 0.1 });
    observer.observe(canvas);

    // Stars
    const starCount = 140;
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * (height * 0.75),
      size: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.8 + 0.2,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
    }));

    let time = 0;

    const render = () => {
      if (isVisible) {
        time += 0.008;
        ctx.clearRect(0, 0, width, height);

        // 1. Deep space background
        const spaceGrad = ctx.createLinearGradient(0, 0, 0, height);
        spaceGrad.addColorStop(0, '#000511');
        spaceGrad.addColorStop(0.5, '#00081C');
        spaceGrad.addColorStop(1, '#001433');
        ctx.fillStyle = spaceGrad;
        ctx.fillRect(0, 0, width, height);

        // 2. Stars
        stars.forEach((s) => {
          const a = s.alpha + Math.sin(time * 10 * s.twinkleSpeed) * 0.25;
          ctx.fillStyle = `rgba(220, 235, 255, ${Math.max(0.1, Math.min(1, a))})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
          ctx.fill();
        });

        // 3. Earth Horizon Arc
        // Center the massive sphere below the canvas so only the top curve is visible
        const earthRadius = Math.max(width, height) * 1.4;
        const earthCenterX = width * 0.55;
        const earthCenterY = height + earthRadius - height * 0.38;

        // Sunlight origin (crests slightly to the right of center)
        const sunX = width * 0.72;
        const sunY = height * 0.62;

        // 3a. Deep Earth Core Fill
        ctx.save();
        ctx.beginPath();
        ctx.arc(earthCenterX, earthCenterY, earthRadius, 0, Math.PI * 2);
        const earthBodyGrad = ctx.createRadialGradient(
          sunX, sunY, earthRadius * 0.1,
          earthCenterX, earthCenterY, earthRadius
        );
        earthBodyGrad.addColorStop(0, '#002554');
        earthBodyGrad.addColorStop(0.35, '#001330');
        earthBodyGrad.addColorStop(0.7, '#000818');
        earthBodyGrad.addColorStop(1, '#00030A');
        ctx.fillStyle = earthBodyGrad;
        ctx.fill();

        // 3b. City night lights on the shadow side (left hemisphere)
        ctx.fillStyle = 'rgba(250, 204, 21, 0.45)';
        for (let i = 0; i < 40; i++) {
          const angle = Math.PI * 1.35 + (i * 0.007);
          const r = earthRadius - (i % 5) * 4 - 8;
          const lx = earthCenterX + Math.cos(angle) * r;
          const ly = earthCenterY + Math.sin(angle) * r;
          if (lx < sunX - 120 && ly < height) {
            ctx.beginPath();
            ctx.arc(lx, ly, (i % 3 === 0 ? 1.6 : 1.1), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();

        // 4. Atmospheric Rayleigh Scattering Glow (The Blue Rim)
        ctx.save();
        ctx.beginPath();
        ctx.arc(earthCenterX, earthCenterY, earthRadius + 22, 0, Math.PI * 2);
        ctx.arc(earthCenterX, earthCenterY, earthRadius - 8, 0, Math.PI * 2, true);
        const atmoGrad = ctx.createRadialGradient(
          sunX, sunY, 30,
          sunX, sunY, width * 0.9
        );
        atmoGrad.addColorStop(0, 'rgba(212, 235, 255, 0.95)'); // Solar corona rim
        atmoGrad.addColorStop(0.12, 'rgba(56, 189, 248, 0.85)'); // Vibrant cyan-blue
        atmoGrad.addColorStop(0.3, 'rgba(14, 116, 214, 0.4)'); // Deep royal blue
        atmoGrad.addColorStop(0.65, 'rgba(2, 44, 99, 0.12)');
        atmoGrad.addColorStop(1, 'rgba(0, 10, 26, 0)');
        ctx.fillStyle = atmoGrad;
        ctx.fill();
        ctx.restore();

        // 5. Emerging Solar Dawn Flare
        ctx.save();
        const flareGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 380);
        flareGrad.addColorStop(0, 'rgba(255, 250, 230, 0.85)');
        flareGrad.addColorStop(0.08, 'rgba(253, 224, 71, 0.6)');
        flareGrad.addColorStop(0.2, 'rgba(56, 189, 248, 0.35)');
        flareGrad.addColorStop(0.5, 'rgba(14, 116, 214, 0.1)');
        flareGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = flareGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 380, 0, Math.PI * 2);
        ctx.fill();

        // Subtle horizontal anamorphic solar lens flare beam
        const beamGrad = ctx.createLinearGradient(sunX - width * 0.5, sunY, sunX + width * 0.5, sunY);
        beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        beamGrad.addColorStop(0.4, 'rgba(253, 224, 71, 0.25)');
        beamGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.7)');
        beamGrad.addColorStop(0.6, 'rgba(56, 189, 248, 0.25)');
        beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(0, sunY - 1.5, width, 3);
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
