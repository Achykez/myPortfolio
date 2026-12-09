'use client';

import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Section, Eyebrow, SectionTitle, fadeInUp, revealProps } from './shared';

const facts = [
  ['Now', 'Software Engineer, Tenece Professional Services'],
  ['Experience', '5+ years since Mar 2021'],
  ['Also', 'Lead Engineer, VeelNeel TechCodes'],
  ['Backend', 'Go · .NET Core · Node.js'],
  ['Frontend', 'Next.js · React · React Native'],
  ['Data', 'PostgreSQL · MongoDB · SQL'],
];

export function About() {
  return (
    <Section id="about" {...revealProps}>
      <Eyebrow variants={fadeInUp}>About</Eyebrow>
      <SectionTitle variants={fadeInUp}>Versatile, fast to learn, built for production.</SectionTitle>
      <Layout>
        <Portrait variants={fadeInUp}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/achike.jpg" alt="Portrait of Achike Chude" loading="lazy" />
          <Tag>Achike Chude<small>Lead Engineer</small></Tag>
        </Portrait>
        <Right>
        <Text variants={fadeInUp}>
          I&apos;m a frontend-heavy fullstack engineer who handles the whole path from idea and design to
          implementation and deployment. I have been at Tenece Professional Services since 2021, lead engineering on live products
          at VeelNeel TechCodes, and shipped four production mobile apps at HOLON Labs, working across web, mobile and desktop with React, Next.js, React Native and Electron, backed
          by Go, .NET Core, Node.js and TypeScript services. I work in Agile teams, use Git daily, and
          keep learning the next tool the product needs.
        </Text>
        <Facts variants={fadeInUp}>
          {facts.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </Facts>
        </Right>
      </Layout>
    </Section>
  );
}

const Layout = styled.div`
  display: grid; gap: 3rem; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); align-items: center;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: 1fr; }
`;
const Text = styled(motion.p)`font-size: 1.1rem; line-height: 1.85; color: ${({ theme }) => theme.colors.textSecondary};`;
const Facts = styled(motion.dl)`
  display: grid; gap: 1px; border-radius: 16px; overflow: hidden; align-self: start;
  background: ${({ theme }) => theme.colors.border};
  border: 1px solid ${({ theme }) => theme.colors.border};
  div { padding: 1rem 1.25rem; background: ${({ theme }) => theme.colors.card}; backdrop-filter: blur(14px); }
  dt { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; color: ${({ theme }) => theme.colors.textSecondary}; }
  dd { margin-top: 0.25rem; font-weight: 600; color: ${({ theme }) => theme.colors.text}; }
`;
const Right = styled.div`display: grid; gap: 2rem;`;
const Portrait = styled(motion.figure)`
  position: relative; border-radius: 28px; overflow: hidden; aspect-ratio: 4 / 5; max-width: 420px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 40px 80px -40px ${({ theme }) => theme.colors.accent}88;
  img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 20%; display: block; transition: transform 0.8s ease; }
  &:hover img { transform: scale(1.04); }
  &::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
    background: linear-gradient(to top, rgba(0,0,0,0.55), transparent 40%); }
`;
const Tag = styled.figcaption`
  position: absolute; left: 1.1rem; bottom: 1.1rem; z-index: 1; display: grid; gap: 0.1rem;
  font-weight: 700; color: #fff;
  small { font-weight: 500; font-size: 0.8rem; color: rgba(255,255,255,0.8); }
`;
