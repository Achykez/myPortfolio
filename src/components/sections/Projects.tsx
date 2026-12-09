'use client';

import React, { useRef } from 'react';
import styled, { keyframes } from 'styled-components';
import { FiPlus } from 'react-icons/fi';
import { SiAppstore, SiGoogleplay } from 'react-icons/si';
import { Project } from '../../types/project';
import { Loader } from '../Loader';
import { Section, SectionHead, SectionTitle, Label, InlineLink, cropMarks, printedPrimary, printed } from './shared';

type Store = 'appstore' | 'playstore';

function CaseStudy({
  project, index, onComingSoon,
}: { project: Project; index: number; onComingSoon: (s: Store) => void }) {
  const num = String(index + 1).padStart(2, '0');
  const host = project.appUrl?.replace(/^https?:\/\/(www\.)?/, '');

  return (
    <Case open={index === 0}>
      <summary data-img={project.image} data-cursor="toggle">
        <Label>{num}</Label>
        <h3>{project.title}</h3>
        <span className="role">{project.role}</span>
        <span className="status">{project.status}</span>
        <FiPlus className="plus" aria-hidden />
      </summary>
      <Panel>
        <Text>
          <p>{project.description}</p>
          {project.highlights && (
            <ul>{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          )}
          {project.tags && <Label>{project.tags.join(', ')}</Label>}
          <Ctas>
            {project.appUrl && (
              <Visit href={project.appUrl} target="_blank" rel="noopener noreferrer">
                Visit live site
              </Visit>
            )}
            {project.comingSoon?.map((s) => (
              <Soon key={s} type="button" onClick={() => onComingSoon(s)}>
                {s === 'appstore' ? <SiAppstore aria-hidden /> : <SiGoogleplay aria-hidden />}
                {s === 'appstore' ? 'App Store' : 'Google Play'}, coming soon
              </Soon>
            ))}
          </Ctas>
        </Text>
        {project.image && (
          <Figure>
            <Frame>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.image} alt={`${project.title} website preview`} loading="lazy" />
            </Frame>
            {host && (
              <figcaption>
                <InlineLink href={project.appUrl} target="_blank" rel="noopener noreferrer">{host}</InlineLink>
              </figcaption>
            )}
          </Figure>
        )}
      </Panel>
    </Case>
  );
}

function MiniRow({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <Mini
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(project)}>
      <h4>{project.title}</h4>
      <p>{project.description}</p>
      <Label>{(project.tags || []).slice(0, 3).join(', ')}</Label>
    </Mini>
  );
}

export function Projects({
  projects, loading, onOpen, onComingSoon,
}: {
  projects: Project[]; loading: boolean;
  onOpen: (p: Project) => void; onComingSoon: (s: Store) => void;
}) {
  const featured = projects.filter((p) => p.image);
  const more = projects.filter((p) => !p.image);
  const preview = useRef<HTMLDivElement>(null);

  // A closed row shows its screenshot beside the pointer (mouse only; transform and opacity only).
  const follow = (e: React.PointerEvent) => {
    const box = preview.current;
    if (!box) return;
    const row = e.pointerType === 'mouse'
      ? ((e.target as HTMLElement).closest('summary[data-img]') as HTMLElement | null)
      : null;
    if (!row || (row.parentElement as HTMLDetailsElement).open) { box.dataset.show = 'false'; return; }
    const img = box.firstElementChild as HTMLImageElement;
    if (img.getAttribute('src') !== row.dataset.img) img.src = row.dataset.img || '';
    box.dataset.show = 'true';
    box.style.transform = `translate3d(${e.clientX + 28}px, ${e.clientY - 110}px, 0)`;
  };
  return (
    <Section id="projects">
      <SectionHead><SectionTitle>Selected work</SectionTitle></SectionHead>
      <Index onPointerMove={follow} onPointerLeave={() => { if (preview.current) preview.current.dataset.show = 'false'; }}>
        {featured.map((p, i) => (
          <CaseStudy key={p._id || p.title} project={p} index={i} onComingSoon={onComingSoon} />
        ))}
      </Index>
      <Preview ref={preview} data-show="false" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" />
      </Preview>
      {(more.length > 0 || loading) && (
        <>
          <MoreTitle>More projects</MoreTitle>
          {loading && more.length === 0 ? (
            <Center><Loader size="small" /></Center>
          ) : (
            <MiniList>
              {more.map((p) => <MiniRow key={p._id || p.title} project={p} onOpen={onOpen} />)}
            </MiniList>
          )}
        </>
      )}
    </Section>
  );
}

const Preview = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--z-raised);
  width: 320px;
  pointer-events: none;
  opacity: 0;
  overflow: hidden;
  border-radius: var(--radius-control);
  box-shadow: var(--shadow-sheet);
  background: var(--color-paper-hi);
  transition: opacity var(--dur-short) var(--ease-out);
  &[data-show='true'] { opacity: 1; }
  img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; }
  @media (hover: none), (max-width: 1024px) { display: none; }
`;
const Frame = styled.div`
  overflow: hidden;
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-sheet);
  background: var(--color-paper-hi);
  img {
    transform: scale(1.08);
    @supports (animation-timeline: view()) {
      @media (prefers-reduced-motion: no-preference) {
        animation: frame-drift linear both;
        animation-timeline: view();
      }
    }
  }
  @keyframes frame-drift { from { transform: translateY(-4%) scale(1.08); } to { transform: translateY(4%) scale(1.08); } }
`;
const Index = styled.div`
  display: grid;
  border-top: var(--rule-hair) solid var(--color-rule);
  /* While one row is under the pointer, the others step back. */
  @media (hover: hover) { &:hover details:not(:hover):not([open]) { opacity: 0.4; } }
`;
const Case = styled.details`
  border-bottom: var(--rule-hair) solid var(--color-rule);
  summary {
    display: grid;
    grid-template-columns: 3rem minmax(0, 5fr) minmax(0, 3fr) minmax(0, 3fr) auto;
    gap: var(--gap-columns);
    align-items: baseline;
    padding-block: var(--space-lg);
    list-style: none;
    cursor: pointer;
  }
  summary::-webkit-details-marker { display: none; }
  summary h3 { font-size: clamp(1.75rem, 2.2vw + 1rem, 2.75rem); line-height: 1.05; }
  summary .role, summary .status { font-size: var(--text-sm); color: var(--color-ink-2); }
  summary .plus { align-self: center; transition: transform var(--dur-short) var(--ease-out); }
  summary h3 { transition: transform var(--dur-long) var(--ease-out); }
  summary:hover h3, summary:focus-visible h3 { transform: translateX(var(--space-md)); }
  transition: opacity var(--dur-short) var(--ease-out);
  &[open] summary .plus { transform: rotate(45deg); }
  /* Closing: the content fades out before it collapses (browsers that support ::details-content). */
  @media (prefers-reduced-motion: no-preference) {
    @supports selector(::details-content) {
      &::details-content {
        opacity: 0;
        transition: opacity var(--dur-short) var(--ease-out), content-visibility var(--dur-short) allow-discrete;
      }
      &[open]::details-content { opacity: 1; }
    }
  }
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    summary { grid-template-columns: 2.5rem minmax(0, 1fr) auto; gap: var(--space-2xs) var(--space-md); }
    summary h3 { grid-column: 2; }
    summary .role, summary .status { grid-column: 2; }
    summary .plus { grid-column: 3; grid-row: 1; }
  }
`;
const panelIn = keyframes`from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; }`;
const figureIn = keyframes`from { opacity: 0; transform: translateY(40px) scale(0.97); clip-path: inset(0 0 100% 0 round var(--radius-card)); } to { opacity: 1; transform: none; clip-path: inset(0 0 0 0 round var(--radius-card)); }`;
const Panel = styled.div`
  /* Opening a row: the text steps in line by line, then the preview rises and unrolls from the top.
     Only transform, opacity and a clip, so nothing reflows while it plays. */
  @media (prefers-reduced-motion: no-preference) {
    details[open] > & > div > * { animation: ${panelIn} var(--dur-long) var(--ease-out) both; }
    details[open] > & > div > :nth-child(2) { animation-delay: 70ms; }
    details[open] > & > div > :nth-child(3) { animation-delay: 140ms; }
    details[open] > & > div > :nth-child(4) { animation-delay: 210ms; }
    details[open] > & > figure { animation: ${figureIn} 700ms var(--ease-out) 120ms both; }
  }
  display: grid;
  grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
  gap: var(--gap-columns);
  padding: 0 0 var(--space-xl) calc(3rem + var(--gap-columns));
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); padding-left: 0; }
`;
const Text = styled.div`
  display: grid;
  gap: var(--space-md);
  align-content: start;
  p { color: var(--color-ink-2); }
  ul { display: grid; gap: var(--space-xs); list-style: none; padding: 0; margin: 0; }
  li { padding-top: var(--space-xs); border-top: var(--rule-hair) solid var(--color-rule); font-size: var(--text-sm); }
`;
const Ctas = styled.div`display: flex; flex-wrap: wrap; gap: var(--space-sm); margin-top: var(--space-xs);`;
const Visit = styled.a`${printedPrimary}`;
const Soon = styled.button`${printed} font-size: var(--text-sm);`;
const Figure = styled.figure`
  ${cropMarks}
  margin: var(--space-sm);
  img { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; display: block; }
  figcaption { padding: var(--space-sm) var(--space-xs) 0; font-size: var(--text-xs); color: var(--color-muted); }
`;
const MoreTitle = styled.h3`margin: var(--space-3xl) 0 var(--space-md); font-size: var(--text-xl);`;
const Center = styled.div`display: flex; justify-content: center; padding: var(--space-xl) 0;`;
const MiniList = styled.div`display: grid; border-top: var(--rule-hair) solid var(--color-rule);`;
const Mini = styled.article`
  display: grid;
  grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) minmax(0, 3fr);
  gap: var(--gap-columns);
  align-items: baseline;
  padding-block: var(--space-md);
  border-bottom: var(--rule-hair) solid var(--color-rule);
  cursor: pointer;
  h4 { font-family: var(--font-display); font-weight: 400; font-size: var(--text-xl); }
  p { font-size: var(--text-sm); color: var(--color-ink-2); }
  &:hover h4 { text-decoration: underline; text-decoration-color: var(--color-accent); }
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { grid-template-columns: minmax(0, 1fr); gap: var(--space-2xs); }
`;
