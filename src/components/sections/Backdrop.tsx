'use client';

import React, { useEffect } from 'react';
import styled, { keyframes, createGlobalStyle } from 'styled-components';
import { motion, useScroll, useSpring, useMotionValue, useMotionTemplate, useReducedMotion } from 'framer-motion';

/* Phones and touch devices: stacked backdrop blurs exhaust GPU memory and crash
   mobile browsers while scrolling long card lists, so drop them there.
   (Kept in styled-components: the CSS pipeline strips the unprefixed property
   from globals.css.) */
const LightEffects = createGlobalStyle`
  @media (max-width: 1024px), (hover: none) {
    *, *::before, *::after {
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
  }
`;

const drift = keyframes`
  0%   { transform: translate3d(0, 0, 0) scale(1); }
  50%  { transform: translate3d(6vw, -4vh, 0) scale(1.15); }
  100% { transform: translate3d(0, 0, 0) scale(1); }
`;

const Layer = styled.div`
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
`;

const Blob = styled.span<{ $x: string; $y: string; $size: string; $delay: string; $alpha: number }>`
  position: absolute;
  left: ${(p) => p.$x};
  top: ${(p) => p.$y};
  width: ${(p) => p.$size};
  height: ${(p) => p.$size};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accent};
  opacity: ${(p) => p.$alpha};
  filter: blur(110px);
  animation: ${drift} 22s ease-in-out infinite;
  animation-delay: ${(p) => p.$delay};
  @media (prefers-reduced-motion: reduce) { animation: none; }
  @media (max-width: 1024px), (hover: none) { animation: none; filter: blur(60px); }
`;

const Grid = styled.div`
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(${({ theme }) => theme.colors.border} 1px, transparent 1px),
    linear-gradient(90deg, ${({ theme }) => theme.colors.border} 1px, transparent 1px);
  background-size: 56px 56px;
  opacity: 0.35;
  mask-image: radial-gradient(ellipse at 50% 20%, #000 20%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 20%, #000 20%, transparent 70%);
`;

const Bar = styled(motion.div)`
  position: fixed;
  top: 0; left: 0; right: 0;
  height: 3px;
  z-index: 1100;
  background: ${({ theme }) => theme.colors.accent};
  transform-origin: 0 50%;
`;

const Spot = styled(motion.div)`
  position: absolute; inset: 0;
  @media (hover: none) { display: none; }
`;

export function Backdrop() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(-400);
  const my = useMotionValue(-400);
  const bg = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(126, 173, 252, 0.10), transparent 70%)`;
  useEffect(() => {
    if (reduce) return;
    const move = (e: MouseEvent) => { mx.set(e.clientX); my.set(e.clientY); };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my, reduce]);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <>
      <LightEffects />
      <Bar style={{ scaleX }} aria-hidden />
      <Layer aria-hidden>
        <Grid />
        <Spot style={{ background: bg }} />
        <Blob $x="-10vw" $y="-15vh" $size="48vw" $delay="0s" $alpha={0.22} />
        <Blob $x="55vw" $y="35vh" $size="40vw" $delay="-8s" $alpha={0.14} />
      </Layer>
    </>
  );
}
