'use client';

import React, { useEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import {
  FaGithub, FaLinkedin, FaInstagram, FaReact, FaNode, FaCss3Alt, FaAws,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { VscAzure } from 'react-icons/vsc';
import { FiCpu } from 'react-icons/fi';
import {
  SiNextdotjs, SiTypescript, SiJavascript, SiMysql, SiPython, SiElectron,
  SiMongodb, SiRust, SiSwift, SiKotlin, SiJetpackcompose, SiDocker, SiGooglecloud, SiExpo, SiPostgresql, SiTailwindcss, SiExpress, SiGo, SiDotnet, SiRedux,
} from 'react-icons/si';

export const iconMap: Record<string, React.ReactNode> = {
  SiSwift: <SiSwift />, SiKotlin: <SiKotlin />, SiJetpackcompose: <SiJetpackcompose />, FaGithub: <FaGithub />, FaLinkedin: <FaLinkedin />, FaInstagram: <FaInstagram />, FaXTwitter: <FaXTwitter />, FaReact: <FaReact />,
  FaNode: <FaNode />, FaCss3Alt: <FaCss3Alt />, SiNextdotjs: <SiNextdotjs />,
  SiTypescript: <SiTypescript />, SiJavascript: <SiJavascript />, SiMysql: <SiMysql />,
  SiPython: <SiPython />, SiElectron: <SiElectron />, SiMongodb: <SiMongodb />,
  SiExpo: <SiExpo />, SiPostgresql: <SiPostgresql />, SiTailwindcss: <SiTailwindcss />,
  SiExpress: <SiExpress />, SiGo: <SiGo />, SiDotnet: <SiDotnet />, SiRedux: <SiRedux />, SiRust: <SiRust />, FiCpu: <FiCpu />,
  SiDocker: <SiDocker />, FaAws: <FaAws />, VscAzure: <VscAzure />, SiGooglecloud: <SiGooglecloud />,
};

/** Crop marks: eight 1px ticks set off the corners of a printed piece. */
export const cropMarks = css`
  position: relative;
  --l: 8px;
  --o: 12px;
  &::before {
    content: '';
    position: absolute;
    inset: calc(-1 * var(--o));
    pointer-events: none;
    background:
      linear-gradient(var(--color-mark), var(--color-mark)) 0 var(--o) / var(--l) 1px no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) var(--o) 0 / 1px var(--l) no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) 100% var(--o) / var(--l) 1px no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) calc(100% - var(--o)) 0 / 1px var(--l) no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) 0 calc(100% - var(--o)) / var(--l) 1px no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) var(--o) 100% / 1px var(--l) no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) 100% calc(100% - var(--o)) / var(--l) 1px no-repeat,
      linear-gradient(var(--color-mark), var(--color-mark)) calc(100% - var(--o)) 100% / 1px var(--l) no-repeat;
  }
`;

/** One printed control: 1px ink border, a second rule inset 2px. On hover an ink disc rises from below and the label flips. */
export const printed = css`
  position: relative;
  isolation: isolate;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-xs);
  min-height: 48px;
  padding: 0 var(--space-lg);
  border: var(--rule-hair) solid var(--color-ink);
  border-radius: var(--radius-pill);
  background: transparent;
  color: var(--color-ink);
  font-weight: 500;
  text-decoration: none;
  transition: color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out);
  &::before {
    content: '';
    position: absolute;
    z-index: -1;
    left: 50%;
    top: 100%;
    width: 140%;
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--color-ink);
    transform: translate(-50%, 0) scale(0);
    transform-origin: 50% 0;
    transition: transform var(--dur-long) var(--ease-out);
  }
  &::after {
    content: '';
    position: absolute;
    inset: 3px;
    border: var(--rule-hair) solid var(--color-mark);
    border-radius: var(--radius-pill);
    pointer-events: none;
  }
  &:hover:not(:disabled), &:focus-visible { color: var(--color-paper); }
  &:hover:not(:disabled)::before, &:focus-visible::before { transform: translate(-50%, -50%) scale(1); }
  &:active { transform: translateY(1px); }
  &:disabled, &[aria-disabled='true'] { opacity: 0.5; cursor: not-allowed; }
`;

export const printedPrimary = css`
  ${printed}
  background: var(--color-accent);
  color: var(--color-accent-ink);
`;

export const Section = styled.section`
  max-width: var(--container);
  margin-inline: auto;
  padding: var(--section-gap-s) var(--gutter) 0;
  scroll-margin-top: var(--space-2xl);
`;

/** A set opens with an ink rule; the heading sits in the left columns, the content to its right. */
export const SectionHead = styled.div`
  position: relative;
  border-top: var(--rule-hair) solid var(--color-ink);
  padding-top: var(--space-md);
  margin-bottom: var(--space-xl);
  /* Where scroll-driven animation exists, an orange guide draws along the rule as the section arrives. */
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      &::after {
        content: '';
        position: absolute;
        top: -2px;
        left: 0;
        width: 100%;
        height: 3px;
        background: var(--color-accent);
        transform-origin: left;
        animation: head-draw linear both;
        animation-timeline: view();
        animation-range: entry 10% entry 90%;
      }
    }
  }
  @keyframes head-draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
`;

export const SectionTitle = styled.h2`
  font-size: var(--text-section);
`;

export const TwoCol = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: var(--gap-columns);
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); }
`;

export const Label = styled.span`
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-muted);
  font-variant-numeric: tabular-nums;
`;

export const InlineLink = styled.a`
  color: var(--color-ink);
  text-decoration: underline;
  text-decoration-color: var(--color-rule);
  &:hover { text-decoration-color: var(--color-accent); }
`;

/** The section whose body crosses the middle of the viewport. Drives the nav and the section rail. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(',');
  useEffect(() => {
    const els = key.split(',').map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActive(en.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
  return active;
}

/** Drifts toward the pointer. Fine pointers only, off for reduced motion; transform only. */
export function Magnetic({ children, strength = 0.22 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const skip = () => window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches;
  return (
    <span
      ref={ref}
      style={{ display: 'inline-block', transition: 'transform var(--dur-short) var(--ease-out)' }}
      onPointerMove={(e) => {
        if (skip() || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        ref.current.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * strength}px, ${(e.clientY - r.top - r.height / 2) * strength}px)`;
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ''; }}>
      {children}
    </span>
  );
}
