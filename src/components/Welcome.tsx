'use client';

import React, { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { pop, unlockAudio } from '../lib/sound';
import { printedPrimary } from './sections/shared';

/** The way in. Browsers keep audio locked until a tap or click, and a page cannot skip that, so the
 *  site opens on a welcome screen: pressing continue is the gesture that switches the sound on (unless the
 *  visitor turned sound off earlier). Without JavaScript the screen is hidden. */
export function Welcome() {
  const [open, setOpen] = useState(true);
  const [phase, setPhase] = useState<'idle' | 'fill' | 'hold' | 'lift'>('idle');
  const [origin, setOrigin] = useState({ x: 0, y: 0, r: 0 });
  const enterRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    enterRef.current?.focus({ preventScroll: true });
    return () => { document.body.style.overflow = prev; };
  }, [open]);

  // Pressing the button is the gesture that unlocks audio. Then, in two beats: colour floods out from the
  // button until it fills the screen, and the screen lifts away like a curtain while the name is written
  // on the page underneath.
  const enter = () => {
    if (phase !== 'idle') return;
    unlockAudio();
    pop('up'); // silent if the visitor turned sound off
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = enterRef.current?.getBoundingClientRect();
    const x = box ? box.left + box.width / 2 : window.innerWidth / 2;
    const y = box ? box.top + box.height / 2 : window.innerHeight / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    setOrigin({ x, y, r });
    if (reduce) {
      window.dispatchEvent(new Event('welcome:done'));
      setOpen(false);
      return;
    }
    setPhase('fill');
    window.setTimeout(() => setPhase('hold'), FILL_MS);
    window.setTimeout(() => {
      setPhase('lift');
      window.dispatchEvent(new Event('welcome:done'));
    }, FILL_MS + HOLD_MS);
    window.setTimeout(() => setOpen(false), FILL_MS + HOLD_MS + LIFT_MS);
  };

  if (!open) return null;
  return (
    <>
      <noscript><style>{'[data-welcome]{display:none !important}'}</style></noscript>
      <Screen data-welcome role="dialog" aria-modal="true" aria-label="Welcome" $phase={phase} className="proof">
        <Fill aria-hidden $on={phase !== 'idle'} style={{ left: origin.x, top: origin.y, width: origin.r * 2, height: origin.r * 2 }} />
        <Go aria-hidden $phase={phase}>Here we go</Go>
        <Inner $phase={phase}>
          <Name>Achike Chude</Name>
          <Role>Lead engineer and mobile engineer shipping production web and mobile software.</Role>
          <Enter ref={enterRef} type="button" onClick={enter}>Take a tour</Enter>
        </Inner>
      </Screen>
    </>
  );
}

type Phase = 'idle' | 'fill' | 'hold' | 'lift';
const FILL_MS = 800;
const HOLD_MS = 2100; // the colour holds while "Here we go" is written
const LIFT_MS = 1100;

const up = keyframes`from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; }`;
const Screen = styled.div<{ $phase: Phase }>`
  position: fixed;
  inset: 0;
  z-index: var(--z-tooltip);
  display: grid;
  place-items: center;
  padding: var(--gutter);
  background-color: var(--color-paper);
  overscroll-behavior: contain;
  touch-action: none;
  overflow: hidden;
  transition: transform ${LIFT_MS}ms cubic-bezier(0.76, 0, 0.24, 1), border-radius ${LIFT_MS}ms cubic-bezier(0.76, 0, 0.24, 1);
  ${(p) => p.$phase === 'lift' && css`
    transform: translateY(-100%);
    border-radius: 0 0 50% 50% / 0 0 12vh 12vh;
    pointer-events: none;
  `}
  ${(p) => p.$phase !== 'idle' && css`pointer-events: none;`}
`;
/* The flood: a disc centred on the button that grows (transform only) until it covers the screen. */
const Fill = styled.div<{ $on: boolean }>`
  position: absolute;
  border-radius: 50%;
  background: var(--color-accent);
  transform: translate(-50%, -50%) scale(0);
  transition: transform ${FILL_MS}ms cubic-bezier(0.65, 0, 0.35, 1);
  ${(p) => p.$on && css`transform: translate(-50%, -50%) scale(1);`}
`;
const Inner = styled.div<{ $phase: Phase }>`
  position: relative;
  display: grid;
  gap: var(--space-lg);
  justify-items: center;
  text-align: center;
  max-width: 40rem;
  > * { animation: ${up} var(--dur-long) var(--ease-out) both; }
  > :nth-child(2) { animation-delay: 120ms; }
  > :nth-child(3) { animation-delay: 240ms; }
  /* The text steps back as the colour floods in. */
  ${(p) => p.$phase !== 'idle' && css`
    > :not(:last-child) { transition: opacity 400ms var(--ease-out), transform 400ms var(--ease-out); opacity: 0; transform: translateY(-12px); animation: none; }
    > :last-child { animation: none; transition: opacity 300ms var(--ease-out) 150ms, transform ${FILL_MS}ms var(--ease-out); opacity: 0; transform: scale(1.4); }
  `}
  @media (prefers-reduced-motion: reduce) { > * { animation: none; } }
`;
/* "Here we go": written on the orange the way the name is, then it rises away with the curtain. */
const writeGo = keyframes`
  from { clip-path: inset(-20% 100% -30% -2%); }
  to { clip-path: inset(-20% -4% -30% -2%); }
`;
const Go = styled.p<{ $phase: Phase }>`
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  translate: 0 -50%;
  text-align: center;
  font-family: var(--font-script);
  font-size: clamp(3.5rem, 15vw, 8rem);
  line-height: 1.2;
  color: #fff;
  white-space: nowrap;
  pointer-events: none;
  visibility: hidden;
  ${(p) => p.$phase === 'hold' && css`
    visibility: visible;
    animation: ${writeGo} ${HOLD_MS - 500}ms cubic-bezier(0.45, 0.05, 0.35, 1) both;
  `}
  ${(p) => p.$phase === 'lift' && css`
    visibility: visible;
    opacity: 0;
    transform: translateY(-30px);
    transition: opacity 800ms var(--ease-out), transform ${LIFT_MS}ms var(--ease-out);
  `}
`;
const Name = styled.p`
  font-family: var(--font-script);
  font-weight: 400;
  font-size: clamp(4rem, 17vw, 9rem);
  line-height: 1.2;
  white-space: nowrap;
`;
const Role = styled.p`color: var(--color-ink-2); max-width: 32rem;`;
const Enter = styled.button`${printedPrimary}`;
