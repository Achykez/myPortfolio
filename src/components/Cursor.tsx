'use client';

import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';

/** A trailing ring: small at rest, larger over links, a labelled disc over [data-cursor] targets. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const el = ring.current;
    if (!el) return;
    let x = -100, y = -100, tx = -100, ty = -100, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; el.dataset.on = 'true'; };
    const over = (e: PointerEvent) => {
      const t = e.target as HTMLElement;
      const c = t.closest('[data-cursor]') as HTMLElement | null;
      if (c && label.current) {
        const open = (c.parentElement as HTMLDetailsElement).open;
        label.current.textContent = c.dataset.cursor === 'toggle' ? (open ? 'Close' : 'Open') : c.dataset.cursor || '';
        el.dataset.mode = 'label';
      } else if (t.closest('a, button, input, textarea, [role="button"], [role="tab"]')) {
        el.dataset.mode = 'link';
      } else {
        el.dataset.mode = 'idle';
      }
    };
    const leave = () => { el.dataset.on = 'false'; };
    const tick = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    document.documentElement.addEventListener('pointerleave', leave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <Ring ref={ring} data-on="false" data-mode="idle" aria-hidden>
      <i><span ref={label} /></i>
    </Ring>
  );
}

const Ring = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--z-tooltip);
  pointer-events: none;
  opacity: 0;
  transition: opacity var(--dur-short) var(--ease-out);
  &[data-on='true'] { opacity: 1; }
  @media (pointer: coarse), (prefers-reduced-motion: reduce) { display: none; }
  i {
    position: absolute;
    left: -48px;
    top: -48px;
    display: grid;
    place-items: center;
    width: 96px;
    height: 96px;
    border-radius: 50%;
    border: var(--rule-hair) solid var(--color-accent);
    background: transparent;
    transform: scale(0.28);
    transition: transform var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out);
  }
  &[data-mode='link'] i { transform: scale(0.6); background: color-mix(in oklab, var(--color-accent) 18%, transparent); }
  &[data-mode='label'] i { transform: scale(1); background: var(--color-accent); }
  span {
    font-size: var(--text-sm);
    font-weight: 500;
    color: var(--color-accent-ink);
    opacity: 0;
    transition: opacity var(--dur-short) var(--ease-out);
  }
  &[data-mode='label'] span { opacity: 1; }
`;
