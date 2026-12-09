'use client';

import { useEffect } from 'react';
import { heartbeatTo, unlockAudio } from '../lib/sound';

/** Scrolling plays the heartbeat: louder the faster you scroll, fading out when you stop. Works on touch. */
export function ScrollSound() {
  useEffect(() => {
    // The first tap or click unlocks audio; touch devices have no hover, so this is their way in.
    const unlock = () => unlockAudio();
    window.addEventListener('pointerdown', unlock, { once: true });

    let lastY = window.scrollY;
    let lastT = performance.now();
    let lastEvent = 0;
    let target = 0;
    let level = 0;
    let raf = 0;

    const loop = () => {
      if (performance.now() - lastEvent > 140) target = 0;
      level += (target - level) * 0.1;
      heartbeatTo(level);
      if (level > 0.01 || target > 0) raf = requestAnimationFrame(loop);
      else { level = 0; heartbeatTo(0); raf = 0; }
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
    const onHide = () => { if (document.hidden) { target = 0; level = 0; heartbeatTo(0); } };
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onHide);
      cancelAnimationFrame(raf);
      heartbeatTo(0);
    };
  }, []);
  return null;
}
