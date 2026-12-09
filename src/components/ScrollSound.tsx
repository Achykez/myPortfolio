'use client';

import { useEffect } from 'react';
import { scrollStreamTo, unlockAudio } from '../lib/sound';

/** Scrolling plays the water stream: louder the faster you scroll, fading out when you stop. Works on touch. */
export function ScrollSound() {
  useEffect(() => {
    // The first real gesture anywhere unlocks audio. Touch only counts on release, so listen to all of them.
    const gestures = ['pointerdown', 'pointerup', 'touchend', 'keydown', 'click'] as const;
    const unlock = () => unlockAudio();
    gestures.forEach((g) => window.addEventListener(g, unlock, { capture: true, passive: true }));

    let lastY = window.scrollY;
    let lastT = performance.now();
    let lastEvent = 0;
    let target = 0;
    let level = 0;
    let raf = 0;

    const loop = () => {
      if (performance.now() - lastEvent > 140) target = 0;
      level += (target - level) * 0.1;
      scrollStreamTo(level);
      if (level > 0.01 || target > 0) raf = requestAnimationFrame(loop);
      else { level = 0; scrollStreamTo(0); raf = 0; }
    };
    const onScroll = () => {
      const now = performance.now();
      const speed = Math.abs(window.scrollY - lastY) / Math.max(now - lastT, 8); // px per ms
      lastY = window.scrollY;
      lastT = now;
      lastEvent = now;
      target = Math.min(1, speed / 2.2);
      if (!raf) raf = requestAnimationFrame(loop);
    };
    // A hidden tab must never keep playing.
    const onHide = () => { if (document.hidden) { target = 0; level = 0; scrollStreamTo(0); } };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      gestures.forEach((g) => window.removeEventListener(g, unlock, { capture: true }));
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onHide);
      cancelAnimationFrame(raf);
      scrollStreamTo(0);
    };
  }, []);
  return null;
}
