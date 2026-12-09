'use client';

import React from 'react';
import styled from 'styled-components';
import { useActiveSection } from './sections/shared';

const stops = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/** A ruler down the right edge: one tick per section, the current one drawn long and orange. */
export function SectionRail() {
  const active = useActiveSection(stops.map((s) => s.id));
  return (
    <Rail aria-label="Sections">
      {stops.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-current={active === s.id ? 'true' : undefined}
          onClick={(e) => {
            e.preventDefault();
            document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}>
          <span>{s.label}</span>
          <i aria-hidden />
        </a>
      ))}
    </Rail>
  );
}

const Rail = styled.nav`
  position: fixed;
  right: var(--space-md);
  top: 50%;
  translate: 0 -50%;
  z-index: var(--z-raised);
  display: none;
  flex-direction: column;
  align-items: flex-end;
  @media (min-width: 1360px) { display: flex; }
  a {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    min-height: 28px;
    text-decoration: none;
    font-size: var(--text-xs);
    font-weight: 500;
    color: var(--color-muted);
  }
  a span { opacity: 0; transition: opacity var(--dur-short) var(--ease-out); }
  a:hover span, a:focus-visible span { opacity: 1; }
  a i {
    display: block;
    width: 28px;
    height: var(--rule-hair);
    background: var(--color-mark);
    transform: scaleX(0.43);
    transform-origin: right;
    transition: transform var(--dur-short) var(--ease-out), background-color var(--dur-short) var(--ease-out);
  }
  a[aria-current='true'] i { transform: none; background: var(--color-accent); height: 2px; }
  a:hover i { transform: none; }
`;
