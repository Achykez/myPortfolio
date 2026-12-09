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
          <Item key={e.company} variants={fadeInUp}>
            <Node $current={!!e.current} aria-hidden />
            <Head>
              <h3>{e.role}</h3>
              {(e.current || e.role.startsWith('Former')) && (
                <Badge $current={!!e.current}>{e.current ? 'Current' : 'Former'}</Badge>
              )}
            </Head>
            <Company>
              {e.url ? (
                <a href={e.url} target="_blank" rel="noopener noreferrer">{e.company} <FiArrowUpRight aria-hidden /></a>
              ) : e.company}
            </Company>
            <p>{e.summary}</p>
          </Item>
        ))}
      </List>
    </Section>
  );
}

const List = styled(motion.ol)`position: relative; list-style: none; display: grid; gap: 2.25rem; padding-left: 2.5rem; max-width: 760px;`;
const Rail = styled.span`
  position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: ${({ theme }) => theme.colors.border};
`;
const Fill = styled(motion.span)`
  position: absolute; inset: 0; transform-origin: top; background: ${({ theme }) => theme.colors.accent};
`;
const Item = styled(motion.li)`
  position: relative; display: grid; gap: 0.35rem;
  p { color: ${({ theme }) => theme.colors.textSecondary}; line-height: 1.65; }
`;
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
const Badge = styled.span<{ $current: boolean }>`
  font-size: 0.68rem; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 0.2rem 0.55rem; border-radius: 6px;
  background: ${({ theme, $current }) => ($current ? theme.colors.accent : 'transparent')};
  color: ${({ theme, $current }) => ($current ? '#06121f' : theme.colors.textSecondary)};
  border: 1px solid ${({ theme, $current }) => ($current ? theme.colors.accent : theme.colors.border)};
`;
const Company = styled.div`
  font-weight: 600; a { display: inline-flex; align-items: center; gap: 0.3rem; color: ${({ theme }) => theme.colors.accent}; text-decoration: none; }
  a:hover { text-decoration: underline; }
`;
