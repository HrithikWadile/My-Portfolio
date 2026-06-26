'use client';

interface TickerProps {
  items: string[];
  speed?: number;
}

export function Ticker({ items, speed = 38 }: TickerProps) {
  const doubled = [...items, ...items];

  return (
    <div className="overflow-hidden border-y border-border/40 py-3 my-8 select-none">
      <div
        className="flex w-max"
        style={{ animation: `ticker ${speed}s linear infinite` }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="mx-6 text-muted-foreground text-xs font-medium tracking-[0.18em] uppercase"
          >
            {item}
            <span className="text-primary ml-6">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
