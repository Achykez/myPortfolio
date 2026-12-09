'use client';

import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import Marquee from 'react-fast-marquee';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useTheme } from '../../contexts/ThemeContext';
import { skills, Skill, SkillCategory } from '../../data';
import { Section, Eyebrow, SectionTitle, iconMap, fadeInUp, revealProps } from './shared';

const categories: ('All' | SkillCategory)[] = ['All', 'Frontend', 'Backend', 'Mobile', 'Data', 'Desktop'];
const spotlight = skills.filter((s) => s.isNew);

function trackMouse(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
}

export function TechStack() {
  const { theme } = useTheme();
  const reduce = useReducedMotion();
  const [active, setActive] = useState<'All' | SkillCategory>('All');
  const rest = skills.filter((s) => !s.isNew && (active === 'All' || s.category === active));
  const counts = (c: string) => (c === 'All' ? skills.length : skills.filter((s) => s.category === c).length);

  return (
    <Section id="skills" {...revealProps}>
      <Eyebrow variants={fadeInUp}>Stack</Eyebrow>
      <SectionTitle variants={fadeInUp}>Frontend to backend, one engineer.</SectionTitle>

      <Spotlights variants={fadeInUp}>
        {spotlight.map((s) => (
          <Feature key={s.id} $color={s.color || theme.colors.accent} onMouseMove={trackMouse}>
            <Ring $color={s.color || theme.colors.accent}><i>{iconMap[s.icon]}</i></Ring>
            <div>
              <Pill>New · {s.category}</Pill>
              <h3>{s.tech}</h3>
              <p>{s.blurb}</p>
            </div>
          </Feature>
        ))}
      </Spotlights>

      <Filters variants={fadeInUp} role="tablist" aria-label="Filter technologies">
        {categories.map((c) => (
          <Chip key={c} role="tab" aria-selected={active === c} $on={active === c} onClick={() => setActive(c)}>
            <b>{c}</b><sup>{counts(c)}</sup>
            {active === c && <Pip layoutId="stack-pip" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
          </Chip>
        ))}
      </Filters>

      <Tiles layout>
        <AnimatePresence mode="popLayout">
          {rest.map((s: Skill) => (
            <Tile
              key={s.id}
              layout
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ type: 'spring', stiffness: 380, damping: 30 }}
              whileHover={reduce ? undefined : { y: -6, rotate: -1.2 }}
              $color={s.color || theme.colors.accent}
              onMouseMove={trackMouse}>
              <i>{iconMap[s.icon]}</i>
              <span>{s.tech}</span>
              <small>{s.category}</small>
            </Tile>
          ))}
        </AnimatePresence>
      </Tiles>

      <Ribbon aria-hidden>
        <Marquee speed={reduce ? 0 : 45} gradient gradientColor={theme.colors.bg} gradientWidth={90} pauseOnHover>
          {skills.map((s) => (
            <Logo key={s.id} $color={s.color || theme.colors.text}>{iconMap[s.icon]}</Logo>
          ))}
        </Marquee>
      </Ribbon>
    </Section>
  );
}

const spin = keyframes`to { transform: rotate(360deg); }`;
const pulse = keyframes`0%,100% { opacity: 0.55; } 50% { opacity: 1; }`;

const Spotlights = styled(motion.div)`
  display: grid; gap: 1.25rem; grid-template-columns: 1fr 1fr; margin-bottom: 2.5rem;
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) { grid-template-columns: 1fr; }
`;
const Feature = styled.div<{ $color: string }>`
  --mx: 50%; --my: 50%;
  position: relative; display: flex; align-items: center; gap: 1.5rem; padding: 1.75rem; border-radius: 24px; overflow: hidden;
  background:
    radial-gradient(360px circle at var(--mx) var(--my), ${({ $color }) => $color}30, transparent 70%),
    ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ $color }) => $color}66;
  backdrop-filter: blur(14px);
  box-shadow: 0 30px 70px -40px ${({ $color }) => $color};
  h3 { font-size: 2rem; letter-spacing: -0.03em; color: ${({ theme }) => theme.colors.text}; margin: 0.4rem 0 0.25rem; }
  p { color: ${({ theme }) => theme.colors.textSecondary}; font-size: 0.95rem; }
`;
const Ring = styled.span<{ $color: string }>`
  position: relative; flex: none; display: grid; place-items: center; width: 92px; height: 92px; border-radius: 50%;
  &::before { content: ''; position: absolute; inset: 0; border-radius: 50%;
    border: 2px dashed ${({ $color }) => $color}; opacity: 0.7; animation: ${spin} 14s linear infinite; }
  &::after { content: ''; position: absolute; inset: 10px; border-radius: 50%; background: ${({ $color }) => $color}22;
    animation: ${pulse} 3s ease-in-out infinite; }
  i { position: relative; z-index: 1; display: grid; font-size: 2.6rem; color: ${({ $color }) => $color}; }
  @media (prefers-reduced-motion: reduce) { &::before, &::after { animation: none; } }
`;
const Pill = styled.span`
  font-size: 0.65rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; padding: 0.2rem 0.55rem;
  border-radius: 6px; background: ${({ theme }) => theme.colors.accent}; color: #06121f;
`;
const Filters = styled(motion.div)`display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1.5rem;`;
const Chip = styled.button<{ $on: boolean }>`
  position: relative; font: inherit; font-size: 0.9rem; font-weight: 600; cursor: pointer; padding: 0.55rem 1.1rem; border-radius: 999px;
  color: ${({ theme, $on }) => ($on ? '#06121f' : theme.colors.text)}; background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  sup { margin-left: 0.35rem; font-size: 0.65rem; opacity: 0.7; position: relative; z-index: 1; }
  b { position: relative; z-index: 1; font-weight: 600; }
`;
const Pip = styled(motion.span)`
  position: absolute; inset: -1px; border-radius: 999px; z-index: 0; background: ${({ theme }) => theme.colors.accent};
`;
const Tiles = styled(motion.div)`
  display: grid; gap: 0.9rem; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
`;
const Tile = styled(motion.div)<{ $color: string }>`
  --mx: 50%; --my: 50%;
  position: relative; display: grid; justify-items: start; gap: 0.35rem; padding: 1.1rem 1.2rem; border-radius: 18px; overflow: hidden; cursor: default;
  background:
    radial-gradient(180px circle at var(--mx) var(--my), ${({ $color }) => $color}33, transparent 70%),
    ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border}; backdrop-filter: blur(14px);
  transition: border-color 0.25s, box-shadow 0.25s;
  &:hover { border-color: ${({ $color }) => $color}; box-shadow: 0 18px 40px -22px ${({ $color }) => $color}; }
  i { display: grid; font-size: 2rem; color: ${({ $color }) => $color}; transition: transform 0.3s; }
  &:hover i { transform: scale(1.18) rotate(-6deg); }
  span { font-weight: 700; color: ${({ theme }) => theme.colors.text}; }
  small { font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase; color: ${({ theme }) => theme.colors.textSecondary}; }
`;
const Ribbon = styled.div`margin-top: 3rem; opacity: 0.75;`;
const Logo = styled.span<{ $color: string }>`
  display: grid; margin: 0 1.6rem; font-size: 2rem; color: ${({ $color }) => $color};
  filter: saturate(0.9); transition: transform 0.2s; &:hover { transform: scale(1.25); }
`;
