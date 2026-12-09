'use client';

import React from 'react';
import styled from 'styled-components';
import { socialLinks } from '../../data';

export function Footer() {
  return (
    <Foot>
      <Inner>
        <Mark>Achike Chude</Mark>
        <Links>
          {socialLinks.map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer">{l.name}</a>
          ))}
          <a href="#home">Back to top</a>
        </Links>
      </Inner>
    </Foot>
  );
}

const Foot = styled.footer`
  max-width: var(--container);
  margin: var(--section-gap-s) auto 0;
  padding: 0 var(--gutter) var(--space-xl);
`;
const Inner = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--space-md) var(--space-lg);
  border-top: var(--rule-hair) solid var(--color-ink);
  padding-top: var(--space-lg);
`;
const Mark = styled.p`font-family: var(--font-display); font-size: var(--text-2xl); letter-spacing: var(--tracking-display);`;
const Links = styled.div`
  display: flex; flex-wrap: wrap; gap: var(--space-xs) var(--space-lg); font-size: var(--text-sm); font-weight: 500;
  a { display: inline-flex; align-items: center; min-height: 44px; }
  a:hover { text-decoration: underline; text-decoration-color: var(--color-accent); text-decoration-thickness: 2px; text-underline-offset: 6px; }
`;
