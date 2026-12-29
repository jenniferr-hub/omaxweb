'use client';

import { useEffect, useState } from 'react';

export default function RotatingWord({
  words,
  className = '',
  interval = 2200
}: {
  words: string[];
  className?: string;
  interval?: number;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className={`relative inline-block ${className}`} aria-live="polite">
      <span key={index} className="animate-word inline-block">
        {words[index]}
      </span>
    </span>
  );
}
