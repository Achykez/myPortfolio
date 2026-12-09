'use client';

import React from 'react';
import styled from 'styled-components';
import { Section, SectionHead, SectionTitle, Label, cropMarks } from './shared';

const facts = [
  ['Now', 'Software Engineer, Tenece Professional Services'],
  ['Experience', '5+ years since Mar 2021'],
  ['Also', 'Lead Engineer, VeelNeel TechCodes'],
  ['Backend', 'Go, .NET Core, Node.js, Rust (dabbling)'],
  ['AI', 'Prompt engineering'],
  ['Cloud', 'Docker, AWS, Microsoft Azure, GCP'],
  ['Frontend', 'Next.js, React, React Native'],
  ['Native mobile', 'SwiftUI, Kotlin, Jetpack Compose'],
  ['Data', 'PostgreSQL, MongoDB, SQL'],
];

export function About() {
  return (
    <Section id="about">
      <SectionHead><SectionTitle>About</SectionTitle></SectionHead>
      <Layout>
        <Portrait>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/achike.jpg" alt="Portrait of Achike Chude" loading="lazy" />
          <figcaption>Achike Chude, Lead and Mobile Engineer</figcaption>
        </Portrait>
        <Right>
          <p>
            I&apos;m a frontend-heavy fullstack engineer who handles the whole path from idea and design to
            implementation and deployment. I have been at Tenece Professional Services since 2021, lead engineering on live products
            at VeelNeel TechCodes, and shipped four production mobile apps at HOLON Labs, working across web, mobile and desktop with React, Next.js, React Native and Electron, backed
            by Go, .NET Core, Node.js and TypeScript services. I work in Agile teams, use Git daily, and
            keep learning the next tool the product needs. I have also moved into AI as a master prompt engineer, and I dabble in Rust.
          </p>
          <Facts>
            {facts.map(([k, v]) => (<div key={k}><dt><Label>{k}</Label></dt><dd>{v}</dd></div>))}
          </Facts>
        </Right>
      </Layout>
    </Section>
  );
}

const Layout = styled.div`
  display: grid;
  gap: var(--gap-columns);
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  align-items: start;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); }
`;
const Right = styled.div`display: grid; gap: var(--space-xl);`;
const Portrait = styled.figure`
  ${cropMarks}
  margin: var(--space-sm);
  max-width: 420px;
  img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; object-position: 50% 20%; border-radius: var(--radius-card); }
  figcaption { padding-top: var(--space-xs); font-size: var(--text-xs); color: var(--color-muted); }
`;
const Facts = styled.dl`
  margin: 0;
  border-top: var(--rule-hair) solid var(--color-ink);
  div { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2.4fr); gap: var(--gap-columns); padding-block: var(--space-sm); border-bottom: var(--rule-hair) solid var(--color-rule); }
  dd { margin: 0; font-weight: 500; }
  dt { margin: 0; }
  @media (max-width: 40rem) { div { grid-template-columns: minmax(0, 1fr); gap: 0; } }
`;
