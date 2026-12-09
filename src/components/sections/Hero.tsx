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
    return () => { live = false; window.removeEventListener('resize', run); };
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
        <Caption>Wordmark, set in Hedvig Letters Serif, measured in units of 1000. Point at a letter to measure it.</Caption>
        <Mark />
        <Foot>
          <p className="lead">Lead engineer shipping production web and mobile software.</p>
          <Actions>
            <Magnetic><Primary href="#projects">See selected work</Primary></Magnetic>
            <Magnetic><Ghost href="#contact">Hire me</Ghost></Magnetic>
          </Actions>
        </Foot>
      </Inner>
    </Wrap>
  );
}

const draw = keyframes`from { transform: scaleX(0); } to { transform: scaleX(1); }`;

const Wrap = styled.section`
  position: relative;
  border-bottom: var(--rule-hair) solid var(--color-rule);
  scroll-margin-top: 0;
`;
const Inner = styled.div`
  max-width: var(--container);
  margin-inline: auto;
  padding: var(--space-lg) var(--gutter) var(--space-2xl);
  display: grid;
  gap: var(--space-xl);
`;
const Caption = styled.p`
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--color-muted);
  border-bottom: var(--rule-hair) solid var(--color-ink);
  padding-bottom: var(--space-xs);
`;
const MarkWrap = styled.div`
  position: relative;
  cursor: crosshair;
  padding-block: var(--space-lg);
`;
const rise = keyframes`from { opacity: 0; transform: translateY(0.12em); } to { opacity: 1; transform: none; }`;
const Name = styled.h1`
  animation: ${rise} var(--dur-long) var(--ease-out) both;
  max-width: none;
  font-size: clamp(3rem, 11.4vw, 10.5rem);
  line-height: 1.12;
  white-space: nowrap;
  letter-spacing: var(--tracking-display);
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
