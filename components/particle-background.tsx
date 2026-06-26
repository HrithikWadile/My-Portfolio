'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  baseX: number;
  baseY: number;
  size: number;
}

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId: number;
    let time = 0;
    let particles: Particle[] = [];

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      const SPACING = width < 768 ? 38 : 28;
      const cols = Math.ceil(width / SPACING) + 2;
      const rows = Math.ceil(height / SPACING) + 2;

      particles = [];
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          particles.push({
            baseX: i * SPACING,
            baseY: j * SPACING,
            size: Math.random() * 1.0 + 0.4,
          });
        }
      }
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);

    const isDark = () =>
      document.documentElement.classList.contains('dark');

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      time += 0.005;

      const dark = isDark();

      for (const p of particles) {
        const dx =
          Math.sin(p.baseX * 0.013 + time) * 16 +
          Math.sin(p.baseY * 0.009 + time * 0.8) * 10;
        const dy =
          Math.cos(p.baseX * 0.009 + time * 0.7) * 12 +
          Math.cos(p.baseY * 0.013 + time * 0.6) * 8;

        const px = p.baseX + dx;
        const py = p.baseY + dy;

        if (px < -10 || px > width + 10 || py < -10 || py > height + 10)
          continue;

        const displacement = Math.sqrt(dx * dx + dy * dy);
        const norm = displacement / 26;

        const opacity = dark ? 0.06 + norm * 0.14 : 0.04 + norm * 0.1;
        const size = p.size * (0.7 + norm * 0.7);

        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.3, size), 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(167, 139, 250, ${opacity})`
          : `rgba(109, 40, 217, ${opacity})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildGrid);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
