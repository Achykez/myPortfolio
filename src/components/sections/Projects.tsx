'use client';

import React, { useRef } from 'react';
import styled from 'styled-components';
import { motion, useScroll, useTransform, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { FiArrowUpRight, FiCheck } from 'react-icons/fi';
import { SiAppstore, SiGoogleplay } from 'react-icons/si';
import { Project } from '../../types/project';
import { Loader } from '../Loader';
import { Section, Eyebrow, SectionTitle, fadeInUp, revealProps, Magnetic, useLightMode } from './shared';

type Store = 'appstore' | 'playstore';

function CaseStudy({
  project, index, total, onComingSoon,
}: { project: Project; index: number; total: number; onComingSoon: (s: Store) => void }) {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const lightMode = useLightMode();
  const reduce = reducedMotion || lightMode;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-7%', '7%']);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), { stiffness: 160, damping: 20 });
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), { stiffness: 160, damping: 20 });
  const accent = project.accent || '#7eadfc';
  const num = String(index + 1).padStart(2, '0');

  return (
    <Card
      ref={ref}
      $accent={accent}
      $i={index}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <Glow $accent={accent} aria-hidden />
      <Info>
        <Meta>
          <Num $accent={accent}>{num}<span> / {String(total).padStart(2, '0')}</span></Num>
          {project.status && <Status $accent={accent}><i />{project.status}</Status>}
        </Meta>
        <h3>{project.title}</h3>
        {project.role && <Role $accent={accent}>{project.role}</Role>}
        <p>{project.description}</p>
        {project.highlights && (
          <Highlights>
            {project.highlights.map((h) => (
              <li key={h}><FiCheck aria-hidden />{h}</li>
            ))}
          </Highlights>
        )}
        {project.tags && <Tags>{project.tags.map((t) => <li key={t}>{t}</li>)}</Tags>}
        <Ctas>
          {project.appUrl && (
            <Magnetic strength={0.2}>
              <Visit href={project.appUrl} target="_blank" rel="noopener noreferrer" $accent={accent}>
                Visit live site <FiArrowUpRight aria-hidden />
              </Visit>
            </Magnetic>
          )}
          {project.comingSoon?.map((s) => (
            <Soon key={s} type="button" onClick={() => onComingSoon(s)}>
              {s === 'appstore' ? <SiAppstore aria-hidden /> : <SiGoogleplay aria-hidden />}
              <span><small>Coming soon</small>{s === 'appstore' ? 'App Store' : 'Google Play'}</span>
            </Soon>
          ))}
        </Ctas>
      </Info>
      <Shot
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 1100 }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          px.set((e.clientX - r.left) / r.width - 0.5);
          py.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onMouseLeave={() => { px.set(0); py.set(0); }}>
        <Chrome>
          <i /><i /><i />
          <span>{project.appUrl?.replace('https://', '')}</span>
        </Chrome>
        <Viewport>
          {project.image && (
            <motion.img src={project.image} alt={`${project.title} website preview`} loading="lazy" style={{ y: imgY }} />
          )}
        </Viewport>
      </Shot>
    </Card>
  );
}

function MiniCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  return (
    <Mini
      variants={fadeInUp}
      whileHover={{ y: -6 }}
      onClick={() => onOpen(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onOpen(project)}>
      <div><h4>{project.title}</h4><FiArrowUpRight aria-hidden /></div>
      <p>{project.description}</p>
      <Tags>{(project.tags || []).slice(0, 3).map((t) => <li key={t}>{t}</li>)}</Tags>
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
  return (
    <Section id="projects" {...revealProps} style={{ maxWidth: 1200 }}>
      <Eyebrow variants={fadeInUp}>Selected work</Eyebrow>
      <SectionTitle variants={fadeInUp}>Products I&apos;ve shipped, not mockups.</SectionTitle>
      <Deck>
        {featured.map((p, i) => (
          <CaseStudy key={p._id || p.title} project={p} index={i} total={featured.length} onComingSoon={onComingSoon} />
        ))}
      </Deck>
      {(more.length > 0 || loading) && (
        <>
          <MoreTitle>More projects</MoreTitle>
          {loading && more.length === 0 ? (
            <Center><Loader size="small" /></Center>
          ) : (
            <MiniGrid initial="hidden" whileInView="visible" viewport={{ once: true, amount: 'some' }}
              variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}>
              {more.map((p) => <MiniCard key={p._id || p.title} project={p} onOpen={onOpen} />)}
            </MiniGrid>
          )}
        </>
      )}
    </Section>
  );
}

const Deck = styled.div`display: grid; gap: 2rem;`;
const Card = styled(motion.article)<{ $accent: string; $i: number }>`
  position: sticky;
  top: ${({ $i }) => 84 + $i * 14}px;
  display: grid; grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.25fr); gap: 2.5rem; align-items: center;
  padding: 2.5rem; min-height: 520px; border-radius: 28px; overflow: hidden; isolation: isolate;
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(18px);
  box-shadow: 0 30px 80px -40px ${({ $accent }) => $accent}66;
  h3 { font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -0.035em; line-height: 1; color: ${({ theme }) => theme.colors.text}; }
  p { color: ${({ theme }) => theme.colors.textSecondary}; line-height: 1.7; }
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    position: relative; top: auto; grid-template-columns: 1fr; padding: 1.5rem; gap: 1.75rem; min-height: 0;
  }
`;
const Glow = styled.span<{ $accent: string }>`
  position: absolute; z-index: -1; right: -10%; top: -20%; width: 60%; aspect-ratio: 1; border-radius: 50%;
  background: ${({ $accent }) => $accent}; opacity: 0.18; filter: blur(90px);
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}), (hover: none) { display: none; }
`;
const Info = styled.div`display: grid; gap: 1rem; align-content: center;`;
const Meta = styled.div`display: flex; flex-wrap: wrap; align-items: center; gap: 0.9rem;`;
const Num = styled.span<{ $accent: string }>`
  font-weight: 700; font-size: 0.9rem; color: ${({ $accent }) => $accent}; letter-spacing: 0.08em;
  span { color: ${({ theme }) => theme.colors.textSecondary}; font-weight: 500; }
`;
const Status = styled.span<{ $accent: string }>`
  display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.75rem; font-weight: 600;
  padding: 0.3rem 0.7rem; border-radius: 999px; color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  i { width: 7px; height: 7px; border-radius: 50%; background: ${({ $accent }) => $accent}; box-shadow: 0 0 10px ${({ $accent }) => $accent}; }
`;
const Role = styled.span<{ $accent: string }>`font-size: 1rem; font-weight: 600; color: ${({ $accent }) => $accent};`;
const Highlights = styled.ul`
  display: grid; gap: 0.5rem; list-style: none;
  li { display: flex; gap: 0.6rem; align-items: flex-start; font-size: 0.95rem; color: ${({ theme }) => theme.colors.text}; }
  svg { flex: none; margin-top: 0.25rem; color: ${({ theme }) => theme.colors.accent}; }
`;
const Tags = styled.ul`
  display: flex; flex-wrap: wrap; gap: 0.4rem; list-style: none;
  li { font-size: 0.75rem; padding: 0.25rem 0.65rem; border-radius: 999px;
       color: ${({ theme }) => theme.colors.textSecondary}; border: 1px solid ${({ theme }) => theme.colors.border}; }
`;
const Ctas = styled.div`display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 0.5rem;`;
const Visit = styled.a<{ $accent: string }>`
  display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.85rem 1.4rem; border-radius: 12px;
  font-weight: 600; text-decoration: none; background: ${({ $accent }) => $accent}; color: #06121f;
  transition: filter 0.2s; &:hover { filter: brightness(1.1); }
`;
const Soon = styled.button`
  display: inline-flex; align-items: center; gap: 0.7rem; padding: 0.55rem 1.1rem; border-radius: 12px; cursor: pointer;
  font: inherit; color: ${({ theme }) => theme.colors.text}; background: transparent;
  border: 1px dashed ${({ theme }) => theme.colors.border}; transition: border-color 0.2s;
  &:hover { border-color: ${({ theme }) => theme.colors.accent}; }
  svg { font-size: 1.4rem; }
  span { display: grid; text-align: left; font-weight: 600; font-size: 0.9rem; line-height: 1.2; }
  small { font-size: 0.65rem; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: ${({ theme }) => theme.colors.textSecondary}; }
`;
const Shot = styled(motion.div)`
  border-radius: 14px; overflow: hidden; transform-style: preserve-3d;
  background: #0b0f14; border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 40px 90px -30px rgba(0, 0, 0, 0.7);
`;
const Chrome = styled.div`
  display: flex; align-items: center; gap: 6px; padding: 0.65rem 0.9rem; background: #151b22;
  i { width: 10px; height: 10px; border-radius: 50%; background: #3a4350; }
  span { margin-left: 0.75rem; font-size: 0.72rem; color: #8b97a7; padding: 0.15rem 0.7rem; border-radius: 6px; background: #0b0f14; }
`;
const Viewport = styled.div`
  position: relative; aspect-ratio: 16 / 10; overflow: hidden;
  img { position: absolute; top: -15%; left: 0; width: 100%; height: 130%; object-fit: cover; object-position: top; }
`;
const MoreTitle = styled.h3`
  margin: 5rem 0 1.5rem; font-size: 1.25rem; letter-spacing: -0.01em; color: ${({ theme }) => theme.colors.textSecondary};
`;
const Center = styled.div`display: flex; justify-content: center; padding: 3rem 0;`;
const MiniGrid = styled(motion.div)`
  display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr));
`;
const Mini = styled(motion.article)`
  display: grid; gap: 0.75rem; padding: 1.4rem; border-radius: 18px; cursor: pointer;
  background: ${({ theme }) => theme.colors.card}; border: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(14px); transition: border-color 0.2s;
  &:hover, &:focus-visible { border-color: ${({ theme }) => theme.colors.accent}; outline: none; }
  div { display: flex; justify-content: space-between; align-items: center; color: ${({ theme }) => theme.colors.textSecondary}; }
  h4 { font-size: 1.15rem; color: ${({ theme }) => theme.colors.text}; }
  p { font-size: 0.9rem; line-height: 1.6; color: ${({ theme }) => theme.colors.textSecondary};
      display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
`;
