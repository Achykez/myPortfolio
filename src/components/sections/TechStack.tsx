'use client';

import React, { useEffect, useRef, useState } from 'react';
import styled, { css, keyframes } from 'styled-components';
import { skills, Skill, SkillCategory } from '../../data';
import { Section, SectionHead, SectionTitle, iconMap, Label } from './shared';

const categories: ('All' | SkillCategory)[] = ['All', 'Frontend', 'Backend', 'Mobile', 'Data', 'Desktop', 'AI', 'Cloud'];

export function TechStack() {
  const [active, setActive] = useState<'All' | SkillCategory>('All');
  // Once the filter has changed, tiles animate in on every change; the first render stays still.
  const [prev, setPrev] = useState(active);
  const [go, setGo] = useState(false);
  if (prev !== active) { setPrev(active); setGo(true); }
  const shown = skills
    .filter((s) => active === 'All' || s.category === active)
    .sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
  // Scroll-driven animation (CSS view timelines) is missing from many phone browsers, notably iPhone Safari
  // and Firefox on Android. There, an IntersectionObserver flips each tile in and out as it crosses the
  // screen and CSS does the easing. Without JavaScript nothing is hidden.
  const tilesRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const root = tilesRef.current;
    if (!root || active !== 'All') return;
    if (CSS.supports('animation-timeline', 'view()')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const tiles = Array.from(root.querySelectorAll<HTMLElement>('[data-tile]'));
    tiles.forEach((t) => { t.dataset.in = 'false'; });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { (e.target as HTMLElement).dataset.in = e.isIntersecting ? 'true' : 'false'; }),
      { rootMargin: '-8% 0px -8% 0px', threshold: 0.2 },
    );
    tiles.forEach((t) => io.observe(t));
    return () => { io.disconnect(); tiles.forEach((t) => { delete t.dataset.in; }); };
  }, [active, shown.length]);
  const counts = (c: string) => (c === 'All' ? skills.length : skills.filter((s) => s.category === c).length);

  return (
    <Section id="skills">
      <SectionHead><SectionTitle>Stack</SectionTitle></SectionHead>

      <Filters role="tablist" aria-label="Filter technologies">
        {categories.map((c) => (
          <Tab key={c} type="button" role="tab" aria-selected={active === c} onClick={() => setActive(c)}>
            {c} <sup>{counts(c)}</sup>
          </Tab>
        ))}
      </Filters>

      <Tiles ref={tilesRef}>
        {shown.map((s: Skill, i) => (
          <Tile key={s.id} data-tile $flow={active === 'All'}>
            <Enter key={active} $go={go} style={{ '--i': Math.min(i, 9) } as React.CSSProperties}>
              <i aria-hidden>{iconMap[s.icon]}</i>
              <span>{s.tech}</span>
              <Label>{s.isNew ? `Recently added, ${s.category}` : s.category}</Label>
              {s.isNew && s.blurb && <small>{s.blurb}</small>}
            </Enter>
          </Tile>
        ))}
      </Tiles>
    </Section>
  );
}

const Filters = styled.div`display: flex; flex-wrap: wrap; gap: var(--space-xs) var(--space-lg); margin-bottom: var(--space-lg);`;
const Tab = styled.button`
  padding: var(--space-xs) 0;
  min-height: 44px;
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  color: var(--color-muted);
  font-weight: 500;
  transition: color var(--dur-short) var(--ease-out), border-color var(--dur-short) var(--ease-out);
  sup { font-size: var(--text-xs); font-variant-numeric: tabular-nums; }
  &:hover { color: var(--color-ink); }
  &[aria-selected='true'] { color: var(--color-ink); border-bottom-color: var(--color-accent); }
`;
const Tiles = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 220px), 1fr));
  border-top: var(--rule-hair) solid var(--color-rule);
  /* Phones: two columns. */
  @media (max-width: 639px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: var(--space-md);
  }
`;
const Tile = styled.div<{ $flow: boolean }>`
  /* Each tile drifts in as it enters the viewport and out as it leaves (scroll-driven; phones included).
     Visible by default: browsers without scroll timelines, and reduced motion, simply show the list. */
  /* Only in the full list. A filtered list just shows. */
  ${(p) => p.$flow && css`
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        animation: tile-flow linear both;
        animation-timeline: view();
      }
    }
  `}
  /* No scroll timelines (iPhone Safari, Firefox on Android): the observer sets data-in, CSS eases it. */
  ${(p) => p.$flow && css`
    @supports not (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        transition: opacity 700ms var(--ease-out), transform 700ms var(--ease-out);
        &[data-in='false'] { opacity: 0; transform: translateY(32px) scale(0.96); }
      }
    }
  `}
  @keyframes tile-flow {
    0% { opacity: 0; transform: translateY(32px) scale(0.96); }
    28% { opacity: 1; transform: none; }
    72% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translateY(-32px) scale(0.96); }
  }
  @keyframes tile-from-left {
    0% { opacity: 0; transform: translateX(-56px); }
    30% { opacity: 1; transform: none; }
    70% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translateX(-56px); }
  }
  @keyframes tile-from-right {
    0% { opacity: 0; transform: translateX(56px); }
    30% { opacity: 1; transform: none; }
    70% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translateX(56px); }
  }
  border-bottom: var(--rule-hair) solid var(--color-rule);

  /* Phones, two columns: icon above the name; the left tile slides in from the left, the right one
     from the right, and each leaves the way it came. */
  @media (max-width: 639px) {
    ${(p) => p.$flow && css`
      @supports (animation-timeline: view()) {
        @media (prefers-reduced-motion: no-preference) {
          &:nth-child(odd) { animation-name: tile-from-left; }
          &:nth-child(even) { animation-name: tile-from-right; }
        }
      }
      @supports not (animation-timeline: view()) {
        @media (prefers-reduced-motion: no-preference) {
          &[data-in='false']:nth-child(odd) { transform: translateX(-56px); }
          &[data-in='false']:nth-child(even) { transform: translateX(56px); }
        }
      }
    `}
  }
`;

const inFromBelow = keyframes`from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; }`;
const inFromLeft = keyframes`from { opacity: 0; transform: translateX(-56px); } to { opacity: 1; transform: none; }`;
const inFromRight = keyframes`from { opacity: 0; transform: translateX(56px); } to { opacity: 1; transform: none; }`;
/* The tile's contents. After a filter click they animate in: phones, left column from the left and right
   column from the right; larger screens rise from below. Staggered by position. */
const Enter = styled.div<{ $go: boolean }>`
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--space-sm);
  align-items: center;
  padding: var(--space-md) var(--space-md) var(--space-md) 0;
  i { display: grid; font-size: 1.5rem; color: var(--color-ink); grid-row: span 2; }
  span { font-weight: 500; }
  small { grid-column: 2; font-size: var(--text-sm); color: var(--color-ink-2); }
  @media (prefers-reduced-motion: no-preference) {
    ${(p) => p.$go && css`
      animation: ${inFromBelow} var(--dur-long) var(--ease-out) both;
      animation-delay: calc(var(--i) * 50ms);
    `}
  }
  @media (max-width: 639px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
    align-content: start;
    row-gap: var(--space-2xs);
    padding: var(--space-md) 0;
    i { grid-row: auto; margin-bottom: var(--space-xs); }
    small { grid-column: 1; }
    @media (prefers-reduced-motion: no-preference) {
      ${(p) => p.$go && css`
        ${Tile}:nth-child(odd) > & { animation-name: ${inFromLeft}; }
        ${Tile}:nth-child(even) > & { animation-name: ${inFromRight}; }
      `}
    }
  }
`;
