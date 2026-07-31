'use client';

import { useEffect, useRef } from 'react';

/**
 * A ring that trails the cursor with eased motion and grows when
 * hovering interactive elements. The native cursor stays visible.
 * Hidden on touch devices and under prefers-reduced-motion (CSS).
 */
export function CursorFollower() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let visible = false;
    let animId: number;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        ring.style.opacity = '1';
      }

      const target = e.target as Element | null;
      const interactive = target?.closest(
        'a, button, [role="button"], input, textarea, select, .magnetic'
      );
      ring.classList.toggle('is-hovering', Boolean(interactive));
    };

    const onLeave = () => {
      visible = false;
      ring.style.opacity = '0';
    };

    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      ring.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      animId = requestAnimationFrame(loop);
    };

    document.addEventListener('mousemove', onMove);
    document.documentElement.addEventListener('mouseleave', onLeave);
    loop();

    return () => {
      cancelAnimationFrame(animId);
      document.removeEventListener('mousemove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return <div ref={ringRef} className="cursor-ring" aria-hidden />;
}
