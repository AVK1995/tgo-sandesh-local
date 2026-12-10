'use client';

import { useEffect, useState } from 'react';

const KEY = 'tgo-sandesh.spots.start';
const START = 9;
/* Seconds after a visitor's first view at which each spot goes; it stops at START minus the list length. */
const DROPS_AT = [6, 46, 120, 300];

function firstSeen(): number {
  const now = Date.now();
  try {
    const stored = Number(window.localStorage.getItem(KEY) || 0);
    if (stored) return stored;
    window.localStorage.setItem(KEY, String(now));
  } catch {
    /* private mode */
  }
  return now;
}

export function SpotsLeft({ className = '' }: { className?: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const since = firstSeen();
    const timers: number[] = [];
    const update = () => {
      const elapsed = (Date.now() - since) / 1000;
      setLeft(START - DROPS_AT.filter((t) => elapsed >= t).length);
    };
    update();
    for (const t of DROPS_AT) {
      const wait = since + t * 1000 - Date.now();
      if (wait > 0) timers.push(window.setTimeout(update, wait));
    }
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  if (left === null) return null;

  return (
    <p className={`spots-left${className ? ` ${className}` : ''}`} aria-live="polite">
      <span className="spots-dot" aria-hidden />
      Only{' '}
      <b key={left} className="spots-num">
        {left}
      </b>{' '}
      spots left this week
    </p>
  );
}
