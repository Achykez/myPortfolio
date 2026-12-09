'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { experience } from '../../data';
import { Section, Eyebrow, SectionTitle, fadeInUp, revealProps } from './shared';

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <Section id="experience" {...revealProps}>
      <Eyebrow variants={fadeInUp}>Experience</Eyebrow>
      <SectionTitle variants={fadeInUp}>Where I&apos;ve built.</SectionTitle>
      <List ref={ref}>
        <Rail aria-hidden><Fill style={{ scaleY }} /></Rail>
        {experience.map((e) => (
          <Item key={`${e.company}-${e.role}`} variants={fadeInUp}>
            <Node $current={!!e.current} aria-hidden />
            <Head>
              <h3>{e.role}</h3>
              {e.current && <Badge>Current</Badge>}
              {e.role.startsWith('Former') && <Badge $muted>Former</Badge>}
            </Head>
            <Company>
              <strong>{e.company}</strong>
              {e.period && <time>{e.period}</time>}
              {e.links?.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                  {l.label} <FiArrowUpRight aria-hidden />
                </a>
              ))}
            </Company>
            <Bullets>{e.bullets.map((b) => <li key={b}>{b}</li>)}</Bullets>
            {e.tags && <Tags>{e.tags.map((t) => <li key={t}>{t}</li>)}</Tags>}
          </Item>
        ))}
      </List>
    </Section>
  );
}

const List = styled(motion.ol)`position: relative; list-style: none; display: grid; gap: 2.75rem; padding-left: 2.5rem; max-width: 820px;`;
const Rail = styled.span`
  position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: ${({ theme }) => theme.colors.border};
`;
const Fill = styled(motion.span)`
  position: absolute; inset: 0; transform-origin: top; background: ${({ theme }) => theme.colors.accent};
`;
const Item = styled(motion.li)`position: relative; display: grid; gap: 0.5rem;`;
const Node = styled.span<{ $current: boolean }>`
  position: absolute; left: -2.5rem; top: 0.45rem; width: 16px; height: 16px; border-radius: 50%;
  background: ${({ theme, $current }) => ($current ? theme.colors.accent : theme.colors.bg)};
  border: 2px solid ${({ theme }) => theme.colors.accent};
  box-shadow: ${({ theme, $current }) => ($current ? `0 0 0 5px ${theme.colors.accent}33` : 'none')};
`;
const Head = styled.div`
  display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem;
  h3 { font-size: 1.3rem; letter-spacing: -0.02em; color: ${({ theme }) => theme.colors.text}; }
`;
const Badge = styled.span<{ $muted?: boolean }>`
  font-size: 0.68rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.2rem 0.55rem; border-radius: 6px;
  background: ${({ theme, $muted }) => ($muted ? 'transparent' : theme.colors.accent)};
  color: ${({ theme, $muted }) => ($muted ? theme.colors.textSecondary : '#06121f')};
  border: 1px solid ${({ theme, $muted }) => ($muted ? theme.colors.border : theme.colors.accent)};
`;
const Company = styled.div`
  display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem 1rem; font-size: 0.95rem;
  strong { color: ${({ theme }) => theme.colors.text}; }
  time { color: ${({ theme }) => theme.colors.textSecondary}; }
  a { display: inline-flex; align-items: center; gap: 0.25rem; color: ${({ theme }) => theme.colors.accent}; text-decoration: none; font-weight: 600; }
  a:hover { text-decoration: underline; }
`;
const Bullets = styled.ul`
  display: grid; gap: 0.5rem; list-style: none; margin-top: 0.25rem;
  li { position: relative; padding-left: 1.1rem; line-height: 1.65; color: ${({ theme }) => theme.colors.textSecondary}; }
  li::before { content: ''; position: absolute; left: 0; top: 0.7em; width: 5px; height: 5px; border-radius: 50%; background: ${({ theme }) => theme.colors.accent}; }
`;
const Tags = styled.ul`
  display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none; margin-top: 0.4rem;
  li { font-size: 0.75rem; padding: 0.25rem 0.65rem; border-radius: 999px;
       color: ${({ theme }) => theme.colors.textSecondary}; border: 1px solid ${({ theme }) => theme.colors.border}; }
`;
