'use client';

import React, { useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { printed, printedPrimary, Magnetic, cropMarks } from './shared';

/** Real metrics of the face the name is set in, in units of 1000, measured in the browser. */
type Glyph = { ch: string; left: number; width: number; adv: number };
type Metrics = { asc: number; cap: number; x: number; desc: number; base: number; size: number; glyphs: Glyph[] };

function measure(h1: HTMLElement, probe: HTMLElement, wrap: HTMLElement): Metrics | null {
  const cs = getComputedStyle(h1);
  const ctx = document.createElement('canvas').getContext('2d');
  if (!ctx) return null;
  const size = parseFloat(cs.fontSize);
  ctx.font = `1000px ${cs.fontFamily}`;
  const top = (ch: string) => Math.round(ctx.measureText(ch).actualBoundingBoxAscent);
  const bottom = (ch: string) => Math.round(ctx.measureText(ch).actualBoundingBoxDescent);
  const wr = wrap.getBoundingClientRect();
  const base = probe.getBoundingClientRect().bottom - wr.top;
  // One rect per letter from the live text, so kerning is preserved; advance is measured at 1000px.
  const node = h1.firstChild as Text;
  const glyphs: Glyph[] = [];
  const range = document.createRange();
  [...(node.textContent || '')].forEach((ch, i) => {
    if (ch === ' ') return;
    range.setStart(node, i);
    range.setEnd(node, i + 1);
    const r = range.getBoundingClientRect();
    glyphs.push({ ch, left: r.left - wr.left, width: r.width, adv: Math.round(ctx.measureText(ch).width) });
  });
  return { asc: top('d'), cap: top('H'), x: top('x'), desc: bottom('g'), base, size, glyphs };
}

function Mark() {
  const wrap = useRef<HTMLDivElement>(null);
  const h1 = useRef<HTMLHeadingElement>(null);
  const probe = useRef<HTMLSpanElement>(null);
  const [m, setM] = useState<Metrics | null>(null);
  const [hot, setHot] = useState<number | null>(null);

  useEffect(() => {
    let live = true;
    const run = () => {
      if (!live || !wrap.current || !h1.current || !probe.current) return;
      setM(measure(h1.current, probe.current, wrap.current));
    };
    document.fonts.ready.then(run);
    window.addEventListener('resize', run);

    // Each time the name scrolls back into view it is written again.
    const el = h1.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let armed = false; // false until it has first left the screen, so the load animation is not doubled
    const io = new IntersectionObserver(
      ([en]) => {
        if (!el) return;
        if (en.intersectionRatio < 0.15) { armed = true; return; }
        if (en.intersectionRatio >= 0.6 && armed && !reduce) {
          armed = false;
          el.style.animation = 'none';
          void el.offsetWidth; // restart the CSS animation
          el.style.animation = '';
        }
      },
      { threshold: [0, 0.15, 0.6] },
    );
    if (el) io.observe(el);
    // The welcome screen covers the first write, so the name is written again as the site opens.
    const replay = () => {
      if (!el || reduce) return;
      el.style.animation = 'none';
      void el.offsetWidth;
      el.style.animation = '';
    };
    window.addEventListener('welcome:done', replay);
    return () => { live = false; io.disconnect(); window.removeEventListener('resize', run); window.removeEventListener('welcome:done', replay); };
  }, []);

  const guides = m && [
    { label: 'Ascender', v: m.asc, y: m.base - (m.asc * m.size) / 1000 },
    { label: 'Cap height', v: m.cap, y: m.base - (m.cap * m.size) / 1000 },
    { label: 'x-height', v: m.x, y: m.base - (m.x * m.size) / 1000 },
    { label: 'Baseline', v: 0, y: m.base },
    { label: 'Descender', v: -m.desc, y: m.base + (m.desc * m.size) / 1000 },
  ];

  return (
    <MarkWrap
      ref={wrap}
      onPointerMove={(e) => {
        if (!m || !wrap.current) return;
        const x = e.clientX - wrap.current.getBoundingClientRect().left;
        const i = m.glyphs.findIndex((g) => x >= g.left && x <= g.left + g.width);
        setHot(i < 0 ? null : i);
      }}
      onPointerLeave={() => setHot(null)}>
      <Name ref={h1}>
        Achike Chude<span ref={probe} aria-hidden style={{ display: 'inline-block', width: 0, height: 0 }} />
      </Name>
      {m && hot !== null && m.glyphs[hot] && (
        <Measure
          aria-hidden
          style={{
            left: m.glyphs[hot].left,
            width: m.glyphs[hot].width,
            top: m.base - (m.asc * m.size) / 1000,
            height: ((m.asc + m.desc) * m.size) / 1000,
          }}>
          <b>{m.glyphs[hot].ch}, advance {m.glyphs[hot].adv}</b>
        </Measure>
      )}
      {guides && (
        <Guides aria-hidden>
          {guides.map((g, i) => (
            <Guide key={g.label} style={{ top: g.y, animationDelay: `${i * 90}ms` }}>
              <i />
              <small>{g.label} {g.v}</small>
            </Guide>
          ))}
        </Guides>
      )}
    </MarkWrap>
  );
}

export function Hero() {
  return (
    <Wrap id="home" className="proof">
      <Inner>
        <Hi>Hi, I&apos;m</Hi>
        <Mark />
        <Foot>
          <p className="lead">Lead engineer and mobile engineer shipping production web and mobile software.</p>
          <Actions>
            <Magnetic><Primary href="#projects">See selected work</Primary></Magnetic>
            <Magnetic><Ghost href="#contact">Hire me</Ghost></Magnetic>
          </Actions>
        </Foot>
      </Inner>
    </Wrap>
  );
}

const hiIn = keyframes`from { opacity: 0; transform: translateY(0.4em); } to { opacity: 1; transform: none; }`;
const Hi = styled.p`
  margin: 0 0 calc(-1 * var(--space-md));
  font-family: var(--font-hedvig), serif;
  font-size: clamp(1.5rem, 1rem + 2.4vw, 2.5rem);
  line-height: 1.1;
  color: var(--color-ink-2);
  animation: ${hiIn} var(--dur-long) var(--ease-out) 150ms both;
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;
const draw = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

const Wrap = styled.section`
  position: relative;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  scroll-margin-top: 0;
`;
const Inner = styled.div`
  max-width: var(--container);
  margin-inline: auto;
  padding: var(--space-xl) var(--gutter) var(--space-2xl);
  display: grid;
  gap: var(--space-xl);
`;
const MarkWrap = styled.div`
  position: relative;
  cursor: crosshair;
  padding-block: var(--space-lg);
`;
/* The name is written left to right, as if signed: a clip edge sweeps across with an uneven pen speed. */
const write = keyframes`
  0% { clip-path: inset(-20% 100% -30% -2%); }
  18% { clip-path: inset(-20% 78% -30% -2%); }
  46% { clip-path: inset(-20% 46% -30% -2%); }
  62% { clip-path: inset(-20% 38% -30% -2%); }
  100% { clip-path: inset(-20% -4% -30% -2%); }
`;
const Name = styled.h1`
  font-family: var(--font-script);
  font-weight: 400;
  animation: ${write} 2.8s cubic-bezier(0.45, 0.05, 0.35, 1) 0.2s both;
  @media (prefers-reduced-motion: reduce) { animation: none; }
  max-width: none;
  font-size: clamp(4rem, 15.5vw, 14rem);
  line-height: 1.2;
  letter-spacing: 0;
  white-space: nowrap;
`;
const Measure = styled.div`
  ${cropMarks}
  --o: 6px;
  position: absolute;
  pointer-events: none;
  border-radius: var(--radius-control);
  background: color-mix(in oklab, var(--color-accent) 14%, transparent);
  border-inline: var(--rule-hair) solid var(--color-accent);
  b {
    position: absolute;
    left: 0;
    bottom: calc(100% + 6px);
    white-space: nowrap;
    padding: 2px var(--space-xs);
    background: var(--color-ink);
    color: var(--color-paper);
    font-size: var(--text-xs);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
`;
const Guides = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`;
const Guide = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  height: 0;
  i {
    position: absolute;
    left: 0;
    right: 0;
    height: var(--rule-hair);
    background: var(--color-accent);
    transform-origin: left;
    animation: ${draw} var(--dur-long) var(--ease-out) both;
    animation-delay: inherit;
  }
  small {
    position: absolute;
    right: 0;
    bottom: 3px;
    padding-inline: var(--space-xs);
    background: var(--color-paper);
    color: var(--color-muted);
    font-size: var(--text-xs);
    font-weight: 500;
    font-variant-numeric: tabular-nums;
  }
  @media (max-width: 40rem) { small { display: none; } }
`;
const Foot = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
  gap: var(--gap-columns);
  align-items: end;
  @media (max-width: 60rem) { grid-template-columns: minmax(0, 1fr); }
`;
const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-md);
  justify-content: flex-end;
  @media (max-width: 60rem) { justify-content: flex-start; }
`;
const Primary = styled.a`${printedPrimary}`;
const Ghost = styled.a`${printed}`;
