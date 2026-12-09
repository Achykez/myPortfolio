'use client';

import React, { useState } from 'react';
import styled from 'styled-components';
import { skills, Skill, SkillCategory } from '../../data';
import { Section, SectionHead, SectionTitle, iconMap, Label } from './shared';

const categories: ('All' | SkillCategory)[] = ['All', 'Frontend', 'Backend', 'Mobile', 'Data', 'Desktop', 'AI', 'Cloud'];

export function TechStack() {
  const [active, setActive] = useState<'All' | SkillCategory>('All');
  const shown = skills
    .filter((s) => active === 'All' || s.category === active)
    .sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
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

      <Tiles>
        {shown.map((s: Skill) => (
          <Tile key={s.id}>
            <i aria-hidden>{iconMap[s.icon]}</i>
            <span>{s.tech}</span>
            <Label>{s.isNew ? `Recently added, ${s.category}` : s.category}</Label>
            {s.isNew && s.blurb && <small>{s.blurb}</small>}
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
`;
const Tile = styled.div`
  /* Each tile drifts in as it enters the viewport and out as it leaves (scroll-driven; phones included).
     Visible by default: browsers without scroll timelines, and reduced motion, simply show the list. */
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      animation: tile-flow linear both;
      animation-timeline: view();
    }
  }
  @keyframes tile-flow {
    0% { opacity: 0; transform: translateY(32px) scale(0.96); }
    28% { opacity: 1; transform: none; }
    72% { opacity: 1; transform: none; }
    100% { opacity: 0; transform: translateY(-32px) scale(0.96); }
  }
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: var(--space-sm);
  align-items: center;
  padding: var(--space-md) var(--space-md) var(--space-md) 0;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  i { display: grid; font-size: 1.5rem; color: var(--color-ink); grid-row: span 2; }
  span { font-weight: 500; }
  small { grid-column: 2; font-size: var(--text-sm); color: var(--color-ink-2); }
`;
