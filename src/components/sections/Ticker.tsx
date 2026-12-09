'use client';

import React from 'react';
import styled, { keyframes } from 'styled-components';
import { skills } from '../../data';

const names = skills.map((s) => s.tech);

/** A slow band of the stack's own names. Decorative: the Stack section lists them properly. */
export function Ticker() {
  const run = [...names, ...names];
  return (
    <Band aria-hidden>
      <Track>
        {run.map((n, i) => (
          <span key={`${n}-${i}`} data-alt={i % 2 === 1}>{n}</span>
        ))}
      </Track>
    </Band>
  );
}

const slide = keyframes`from { transform: translateX(0); } to { transform: translateX(-50%); }`;

const Band = styled.div`
  overflow: clip;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  padding-block: var(--space-lg);
  &:hover > div { animation-play-state: paused; }
`;
const Track = styled.div`
  display: flex;
  width: max-content;
  gap: var(--space-xl);
  animation: ${slide} 60s linear infinite;
  span {
    font-family: var(--font-display);
    font-size: clamp(2.5rem, 6vw, 5.5rem);
    line-height: 1.1;
    white-space: nowrap;
    letter-spacing: var(--tracking-display);
  }
  span[data-alt='true'] { color: transparent; -webkit-text-stroke: 1px var(--color-ink); }
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;
