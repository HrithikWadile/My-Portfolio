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

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = 0;
    let height = 0;
    let animId: number;
    let time = 0;
    let particles: Particle[] = [];

    // Smoothed cursor position (in px). Starts off-screen.
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const buildGrid = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const SPACING = width < 768 ? 34 : 26;
      const cols = Math.ceil(width / SPACING) + 2;
      const rows = Math.ceil(height / SPACING) + 2;

      particles = [];
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          particles.push({
            baseX: i * SPACING,
            baseY: j * SPACING,
            size: Math.random() * 1.1 + 0.4,
          });
        }
      }
    };

    buildGrid();
    window.addEventListener('resize', buildGrid);

    const onMove = (e: MouseEvent) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };
    const onLeave = () => {
      mouse.tx = -9999;
      mouse.ty = -9999;
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseout', onLeave);

    const isDark = () => document.documentElement.classList.contains('dark');

    const RADIUS = 150; // cursor influence radius
    const RADIUS_SQ = RADIUS * RADIUS;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isDark();

      // Ease cursor toward target for buttery motion
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;

      for (const p of particles) {
        // Base flowing wave
        const dx =
          Math.sin(p.baseX * 0.014 + time) * 18 +
          Math.sin(p.baseY * 0.010 + time * 0.8) * 11;
        const dy =
          Math.cos(p.baseX * 0.010 + time * 0.7) * 13 +
          Math.cos(p.baseY * 0.014 + time * 0.6) * 9;

        let px = p.baseX + dx;
        let py = p.baseY + dy;

        // Cursor repulsion
        const mdx = px - mouse.x;
        const mdy = py - mouse.y;
        const distSq = mdx * mdx + mdy * mdy;
        let boost = 0;
        if (distSq < RADIUS_SQ) {
          const dist = Math.sqrt(distSq) || 1;
          const force = (1 - dist / RADIUS) * 26;
          px += (mdx / dist) * force;
          py += (mdy / dist) * force;
          boost = (1 - dist / RADIUS) * 0.5;
        }

        if (px < -10 || px > width + 10 || py < -10 || py > height + 10)
          continue;

        const displacement = Math.sqrt(dx * dx + dy * dy);
        const norm = displacement / 30;

        const opacity =
          (dark ? 0.07 + norm * 0.16 : 0.05 + norm * 0.12) + boost;
        const size = p.size * (0.7 + norm * 0.8 + boost * 1.4);

        ctx.beginPath();
        ctx.arc(px, py, Math.max(0.3, size), 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(167, 139, 250, ${Math.min(opacity, 0.8)})`
          : `rgba(109, 40, 217, ${Math.min(opacity, 0.7)})`;
        ctx.fill();
      }
    };

    const animate = () => {
      time += 0.005;
      draw();
      animId = requestAnimationFrame(animate);
    };

    if (reduceMotion) {
      // Render a single static frame, no loop.
      draw();
    } else {
      animate();
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', buildGrid);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseout', onLeave);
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
