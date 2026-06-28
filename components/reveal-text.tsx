'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

interface RevealTextProps {
  text: string;
  className?: string;
  /** Per-word stagger in ms */
  stagger?: number;
  /** Delay before the first word reveals, in ms */
  delay?: number;
  as?: 'h1' | 'h2' | 'p' | 'span' | 'div';
}

/**
 * Splits `text` into words and reveals each from behind an invisible
 * mask line (translateY 110% -> 0) with a staggered delay, triggered
 * when the element scrolls into view. The Fable-style headline effect.
 */
export function RevealText({
  text,
  className,
  stagger = 55,
  delay = 0,
  as: Tag = 'span',
}: RevealTextProps) {
  const ref = useRef<HTMLDivElement>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const wordEls = Array.from(
      el.querySelectorAll<HTMLElement>('.reveal-word')
    );

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          wordEls.forEach((w, i) => {
            w.style.animationDelay = `${delay + i * stagger}ms`;
            w.classList.add('is-visible');
          });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, stagger]);

  return (
    <Tag ref={ref as never} className={cn(className)}>
      <span className="reveal-line">
        {words.map((word, i) => (
          <span
            key={i}
            className="reveal-word"
            style={{ marginRight: i < words.length - 1 ? '0.28em' : 0 }}
          >
            {word}
          </span>
        ))}
      </span>
    </Tag>
  );
}
