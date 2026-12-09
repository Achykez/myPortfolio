'use client';

import React from 'react';
import styled from 'styled-components';
import { Section, SectionHead, SectionTitle, Label } from './shared';

const services = [
  {
    title: 'Web applications',
    text: 'Fast, accessible product interfaces, from design system to production deploy.',
    stack: ['Next.js', 'React', 'TypeScript'], proof: 'MedNexa, Discova, Aeteron',
  },
  {
    title: 'Mobile apps',
    text: 'iOS and Android apps, cross-platform or fully native, that share logic with the web product.',
    stack: ['React Native', 'Expo', 'SwiftUI', 'Kotlin', 'Jetpack Compose'], proof: '4 apps at HOLON Labs, Lico Leverage',
  },
  {
    title: 'Backend services & APIs',
    text: 'Typed, tested services and APIs that hold up under real traffic.',
    stack: ['Go', '.NET Core', 'Node.js', 'Express'], proof: 'Go and .NET Core, newly added',
  },
  {
    title: 'Data & storage',
    text: 'Schema design and queries for relational and document data.',
    stack: ['PostgreSQL', 'MongoDB', 'SQL'], proof: 'Production data models',
  },
  {
    title: 'Desktop apps',
    text: 'Cross-platform desktop software built on the same web skills.',
    stack: ['Electron.js', 'TypeScript'], proof: 'Web tech, native reach',
  },
  {
    title: 'Cloud & deployment',
    text: 'Containerised apps shipped to the major clouds, from build to running service.',
    stack: ['Docker', 'AWS', 'Microsoft Azure', 'GCP'], proof: 'Docker plus the three major clouds',
  },
  {
    title: 'AI & prompt engineering',
    text: 'Prompt design and AI-assisted workflows that fit into real products.',
    stack: ['Prompt engineering', 'AI integration'], proof: 'Master prompt engineer, with Rust on the side',
  },
  {
    title: 'Engineering leadership',
    text: 'Owning architecture, delivery and quality across several live products at once.',
    stack: ['Agile', 'Git', 'Code review'], proof: 'Lead Engineer, VeelNeel TechCodes',
  },
];

export function Services() {
  return (
    <Section id="services">
      <SectionHead><SectionTitle>What I do</SectionTitle></SectionHead>
      <List>
        {services.map((s) => (
          <Row key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <Meta>
              <span>{s.stack.join(', ')}</span>
              <Label>{s.proof}</Label>
            </Meta>
          </Row>
        ))}
      </List>
    </Section>
  );
}

const List = styled.div`display: grid;`;
const Row = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 5fr) minmax(0, 3fr);
  gap: var(--gap-columns);
  align-items: baseline;
  padding-block: var(--space-lg);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  &:first-child { padding-top: 0; }
  h3 { font-size: var(--text-xl); }
  p { color: var(--color-ink-2); }
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); gap: var(--space-xs); }
`;
const Meta = styled.div`display: grid; gap: var(--space-2xs); font-size: var(--text-sm);`;
