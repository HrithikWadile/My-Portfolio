'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';

// three.js (~150KB gz) stays out of the initial bundle; the fluid
// fades in a moment after first paint.
const LiquidEther = dynamic(() => import('@/components/LiquidEther'), {
  ssr: false,
});

/**
 * Site-wide LiquidEther fluid simulation background.
 * Fixed behind all content (z-0), click-through, skipped entirely
 * when the user prefers reduced motion.
 */
export function LiquidEtherBackground() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setEnabled(!mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 opacity-40 transition-opacity duration-1000 dark:opacity-60"
    >
      <LiquidEther
        colors={['#5227FF', '#FF9FFC', '#B497CF']}
        mouseForce={20}
        cursorSize={100}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />
    </div>
  );
}
