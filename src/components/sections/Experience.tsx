'use client';

import React from 'react';
import styled from 'styled-components';
import { experience } from '../../data';
import { Section, SectionHead, SectionTitle, Label, InlineLink } from './shared';

export function Experience() {
  return (
    <Section id="experience">
      <SectionHead><SectionTitle>Experience</SectionTitle></SectionHead>
      <List>
        {experience.map((e) => (
          <Item key={`${e.company}-${e.role}`}>
            <When>
              <strong>{e.company}</strong>
              {e.period ? <Label>{e.period}</Label> : e.current && <Label>Current</Label>}
              {e.links?.map((l) => (
                <InlineLink key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</InlineLink>
              ))}
            </When>
            <What>
              <h3>{e.role}</h3>
              <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              {e.tags && <Label>{e.tags.join(', ')}</Label>}
            </What>
          </Item>
        ))}
      </List>
    </Section>
  );
}

const List = styled.ol`list-style: none; padding: 0; margin: 0; border-top: var(--rule-hair) solid var(--color-rule);`;
const Item = styled.li`
  display: grid;
  grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
  gap: var(--gap-columns);
  padding-block: var(--space-xl);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); gap: var(--space-md); }
`;
const When = styled.div`display: grid; gap: var(--space-2xs); align-content: start; font-size: var(--text-sm); strong { font-weight: 500; font-size: var(--text-md); }`;
const What = styled.div`
  display: grid;
  gap: var(--space-sm);
  align-content: start;
  h3 { font-size: var(--text-title); }
  ul { display: grid; gap: var(--space-xs); list-style: none; padding: 0; margin: 0; }
  li { color: var(--color-ink-2); max-width: 65ch; }
`;
