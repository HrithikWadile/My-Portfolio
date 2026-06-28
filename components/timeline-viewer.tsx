'use client';

import { TimelineViewerData } from '@/types/TimelineViewer.types';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

const TimelineViewer = ({ data }: { data: TimelineViewerData[] }) => {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const root = listRef.current;
    if (!root) return;

    const items = Array.from(
      root.querySelectorAll<HTMLLIElement>('[data-timeline-item]')
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const i = Number(el.dataset.index || 0);
            el.style.animationDelay = `${i * 110}ms`;
            el.classList.remove('opacity-0');
            el.classList.add('animate-fade-up');
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.15 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [data]);

  return (
    <ol
      ref={listRef}
      className="relative mb-10 border-s border-border"
    >
      {data.map((item, index) => (
        <li
          key={index}
          data-timeline-item
          data-index={index}
          className="mb-10 ms-6 opacity-0"
        >
          {/* Node dot */}
          <span className="absolute flex items-center justify-center w-6 h-6 rounded-full -start-3 bg-primary/15 ring-8 ring-background">
            <span className="relative flex h-2.5 w-2.5">
              {item.latest && (
                <span className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping bg-primary"></span>
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary"></span>
            </span>
          </span>

          <h3 className="flex items-center mb-1 text-lg font-semibold text-foreground">
            {item.title}
            {item.latest && (
              <span className="ms-3 me-2 rounded-full bg-primary/15 px-2.5 py-0.5 text-sm font-medium text-primary">
                Latest
              </span>
            )}
          </h3>

          <time className="block mb-2 text-sm font-normal leading-none text-muted-foreground">
            {item.date}
          </time>

          <p className="mb-4 text-base font-normal text-muted-foreground">
            {item.description}
          </p>

          {item.credentialLink && (
            <Link
              href={item.credentialLink}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                'group inline-flex items-center rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground',
                'transition-all hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20'
              )}
            >
              View Credential
              <svg
                className="w-4 h-4 ms-2 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </Link>
          )}
        </li>
      ))}
    </ol>
  );
};
export default TimelineViewer;
