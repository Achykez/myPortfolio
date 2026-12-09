'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiGlobe, FiSmartphone, FiServer, FiDatabase, FiMonitor, FiUsers } from 'react-icons/fi';
import { Section, Eyebrow, SectionTitle, fadeInUp, revealProps } from './shared';

const services = [
  {
    icon: <FiGlobe />, title: 'Web applications',
    text: 'Fast, accessible product interfaces, from design system to production deploy.',
    stack: ['Next.js', 'React', 'TypeScript'], proof: 'MedNexa · Discova · Aeteron',
  },
  {
    icon: <FiSmartphone />, title: 'Mobile apps',
    text: 'Cross-platform iOS and Android apps that share logic with the web product.',
    stack: ['React Native', 'Expo'], proof: '4 apps at HOLON Labs · Lico Leverage',
  },
  {
    icon: <FiServer />, title: 'Backend services & APIs',
    text: 'Typed, tested services and APIs that hold up under real traffic.',
    stack: ['Go', '.NET Core', 'Node.js', 'Express'], proof: 'Go and .NET Core, newly added',
  },
  {
    icon: <FiDatabase />, title: 'Data & storage',
    text: 'Schema design and queries for relational and document data.',
    stack: ['PostgreSQL', 'MongoDB', 'SQL'], proof: 'Production data models',
  },
  {
    icon: <FiMonitor />, title: 'Desktop apps',
    text: 'Cross-platform desktop software built on the same web skills.',
    stack: ['Electron.js', 'TypeScript'], proof: 'Web tech, native reach',
  },
  {
    icon: <FiUsers />, title: 'Engineering leadership',
    text: 'Owning architecture, delivery and quality across several live products at once.',
    stack: ['Agile', 'Git', 'Code review'], proof: 'Lead Engineer, VeelNeel TechCodes',
  },
];

export function Services() {
  return (
    <Section id="services" {...revealProps}>
      <Eyebrow variants={fadeInUp}>What I do</Eyebrow>
      <SectionTitle variants={fadeInUp}>From first screen to production backend.</SectionTitle>
      <Grid>
        {services.map((s) => (
          <Card key={s.title} variants={fadeInUp} whileHover={{ y: -6 }}>
            <Icon>{s.icon}</Icon>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Chips>{s.stack.map((t) => <li key={t}>{t}</li>)}</Chips>
            <Proof>{s.proof}</Proof>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}

const Grid = styled(motion.div)`
  display: grid; gap: 1.25rem; grid-template-columns: repeat(3, minmax(0, 1fr));
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) { grid-template-columns: 1fr; }
`;
const Card = styled(motion.article)`
  display: flex; flex-direction: column; gap: 0.8rem; padding: 1.75rem; border-radius: 20px;
  background: ${({ theme }) => theme.colors.card}; border: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(14px); transition: border-color 0.25s;
  &:hover { border-color: ${({ theme }) => theme.colors.accent}; }
  h3 { font-size: 1.25rem; letter-spacing: -0.02em; color: ${({ theme }) => theme.colors.text}; }
  p { flex: 1; line-height: 1.65; color: ${({ theme }) => theme.colors.textSecondary}; }
`;
const Icon = styled.span`
  display: grid; place-items: center; width: 48px; height: 48px; border-radius: 14px; font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.accent};
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.bgSecondary};
`;
const Chips = styled.ul`
  display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none;
  li { font-size: 0.75rem; font-weight: 600; padding: 0.25rem 0.65rem; border-radius: 999px;
       color: ${({ theme }) => theme.colors.text}; border: 1px solid ${({ theme }) => theme.colors.border}; }
`;
const Proof = styled.span`
  font-size: 0.78rem; padding-top: 0.8rem; color: ${({ theme }) => theme.colors.textSecondary};
  border-top: 1px dashed ${({ theme }) => theme.colors.border};
`;
