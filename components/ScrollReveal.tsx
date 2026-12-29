'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Fades + slides content in as it scrolls into view, site-wide.
 * Content stays fully visible if JavaScript is off or the user prefers reduced motion.
 */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const sections = Array.from(document.querySelectorAll('main > section')).slice(1);
    const targets = new Set<HTMLElement>();

    sections.forEach((section) => {
      section.querySelectorAll<HTMLElement>(':scope > .container-x > *').forEach((el) => {
        // Animate grid children individually for a staggered effect
        if (el.matches('[class*="grid"]') && el.children.length > 1) {
          Array.from(el.children).forEach((child, i) => {
            const c = child as HTMLElement;
            c.style.transitionDelay = `${Math.min(i, 5) * 90}ms`;
            targets.add(c);
          });
        } else {
          targets.add(el);
        }
      });
    });

    const pending = new Set<HTMLElement>();

    const show = (el: HTMLElement) => {
      pending.delete(el);
      el.classList.add('reveal-in');
      // Clean up afterwards so hover effects on cards keep working
      const delay = parseFloat(el.style.transitionDelay || '0');
      window.setTimeout(() => {
        el.classList.remove('reveal', 'reveal-in');
        el.style.transitionDelay = '';
      }, 800 + delay);
    };

    // Reveal anything that has entered the viewport OR been scrolled past
    // (e.g. jumping straight to the footer or following an anchor link).
    let frame = 0;
    const check = () => {
      frame = 0;
      const limit = window.innerHeight * 0.9;
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top < limit) show(el);
      });
      if (pending.size === 0) cleanup();
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };
    const cleanup = () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };

    targets.forEach((el) => {
      // Skip anything already on screen so there's no flash
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return;
      el.classList.add('reveal');
      pending.add(el);
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cleanup();
      // Never leave content hidden when navigating away
      pending.forEach((el) => {
        el.classList.remove('reveal', 'reveal-in');
        el.style.transitionDelay = '';
      });
    };
  }, [pathname]);

  return null;
}
