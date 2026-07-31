'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'fade-up' | 'blur-in' | 'scale-in' | 'fade-in';

interface AnimateInProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  variant?: Variant;
}

const variantClass: Record<Variant, string> = {
  'fade-up': 'animate-fade-up',
  'blur-in': 'animate-blur-in',
  'scale-in': 'animate-scale-in',
  'fade-in': 'animate-fade-in',
};

export function AnimateIn({
  children,
  delay = 0,
  className,
  variant = 'fade-up',
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.animationDelay = `${delay}ms`;
          el.classList.remove('opacity-0');
          el.classList.add(variantClass[variant]);
          observer.disconnect();
        }
      },
      { threshold: 0.07 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, variant]);

  return (
    <div ref={ref} className={cn('opacity-0', className)}>
      {children}
    </div>
  );
}
