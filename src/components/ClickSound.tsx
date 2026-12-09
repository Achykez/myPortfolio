'use client';

import { useEffect } from 'react';
import { bloop, initSound, pop } from '../lib/sound';

const CLICKABLE = 'a[href], button, summary, [role="button"], [role="tab"]';

/** One delegated listener: a soft pop for every click on something clickable. */
export function ClickSound() {
  useEffect(() => {
    initSound();
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(CLICKABLE) as HTMLElement | null;
      if (!el || (el as HTMLButtonElement).disabled) return;
      const opening = el.tagName === 'SUMMARY' && !(el.parentElement as HTMLDetailsElement).open;
      pop(opening ? 'up' : 'pop');
    };
    // Liquid bloop on hover, only where hover effects exist (a mouse, not touch).
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const el = (e.target as HTMLElement).closest(CLICKABLE);
      if (!el || (el as HTMLButtonElement).disabled || el.contains(e.relatedTarget as Node | null)) return;
      bloop();
    };
    document.addEventListener('click', onClick, true);
    document.addEventListener('pointerover', onOver);
    return () => {
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('pointerover', onOver);
    };
  }, []);
  return null;
}
