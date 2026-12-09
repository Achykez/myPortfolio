'use client';

import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { motion, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { socialLinks } from '../../data';
import { fadeInUp, stagger, iconMap, Magnetic } from './shared';

const roles = [
  'Software Engineer at Tenece Professional Services',
  'Lead Engineer at VeelNeel TechCodes',
  'Fullstack: Next.js · Go · .NET Core',
  'Shipping live products to production',
];

function Rotator() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [text, setText] = useState(reduce ? roles[0] : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const full = roles[i];
    const t = setTimeout(
      () => {
        if (!deleting) {
          setText(full.slice(0, text.length + 1));
          if (text.length + 1 === full.length) setTimeout(() => setDeleting(true), 1400);
        } else {
          setText(full.slice(0, text.length - 1));
          if (text.length - 1 === 0) { setDeleting(false); setI((i + 1) % roles.length); }
        }
      },
      deleting ? 28 : 55,
    );
    return () => clearTimeout(t);
  }, [text, deleting, i, reduce]);

  return <Role aria-label={roles[i]}>{text}<Caret aria-hidden /></Role>;
}

const shots = [
  { src: '/projects/licoleverage.jpg', name: 'Lico Leverage', x: 0, y: 0, r: -9, z: 1 },
  { src: '/projects/aeteron.jpg', name: 'Aeteron Robotics', x: 40, y: 54, r: 5, z: 2 },
  { src: '/projects/discova.jpg', name: 'Discova', x: -14, y: 118, r: -4, z: 3 },
  { src: '/projects/mednexa.jpg', name: 'MedNexa', x: 52, y: 176, r: 7, z: 4 },
];

function HeroStack() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (reduce) return;
    const move = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [mx, my, reduce]);

  return (
    <Stack aria-hidden>
      {shots.map((s, i) => (
        <StackItem key={s.name} s={s} i={i} sx={sx} sy={sy} />
      ))}
    </Stack>
  );
}

function StackItem({ s, i, sx, sy }: { s: (typeof shots)[number]; i: number; sx: ReturnType<typeof useSpring>; sy: ReturnType<typeof useSpring> }) {
  const depth = 14 + i * 12;
  const x = useTransform(sx, (v) => v * depth);
  const y = useTransform(sy, (v) => v * depth);
  return (
    <Frame
      style={{ x, y, zIndex: s.z, top: s.y, left: s.x }}
      initial={{ opacity: 0, scale: 0.85, rotate: s.r - 6 }}
      animate={{ opacity: 1, scale: 1, rotate: s.r }}
      transition={{ delay: 0.5 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <FrameBar><i /><i /><i /><b>{s.name}</b></FrameBar>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={s.src} alt="" />
    </Frame>
  );
}

export function Hero() {
  return (
    <Wrap id="home" initial="hidden" animate="visible" variants={stagger}>
      <Intro variants={fadeInUp}>
        <Avatar>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/achike.jpg" alt="Achike Chude" />
        </Avatar>
        <Status><Dot /> Open to new opportunities</Status>
      </Intro>
      <Name variants={fadeInUp}>Achike Chude</Name>
      <motion.div variants={fadeInUp}><Rotator /></motion.div>
      <Lede variants={fadeInUp}>
        I build and ship production software end to end, from React and Next.js interfaces to Go
        and .NET Core services. Software engineer with 5+ years of experience: frontend at Tenece Professional Services, leading engineering at VeelNeel TechCodes, and 4 production mobile apps shipped at HOLON Labs.
      </Lede>
      <Actions variants={fadeInUp}>
        <Magnetic><Primary href="#projects">See live work</Primary></Magnetic>
        <Magnetic><Ghost href="#contact">Hire me</Ghost></Magnetic>
        <Socials>
          {socialLinks.map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" aria-label={l.name}>
              {iconMap[l.icon]}
            </a>
          ))}
        </Socials>
      </Actions>
      <HeroStack />
      <Scroll href="#skills" aria-label="Scroll to stack" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
        <FiArrowDown />
      </Scroll>
    </Wrap>
  );
}

const Wrap = styled(motion.section)`
  min-height: 100svh;
  max-width: 1100px;
  margin: 0 auto;
  padding: 8rem 2rem 5rem;
  display: flex; flex-direction: column; justify-content: center; gap: 1.5rem;
  position: relative;
  @media (min-width: 1025px) { padding-right: 40%; }
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) { padding: 7rem 1.25rem 4rem; }
`;
const Stack = styled.div`
  position: absolute; right: 1.5rem; top: 50%; width: min(34vw, 460px); height: 520px; transform: translateY(-46%);
  pointer-events: none;
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) { display: none; }
`;
const Frame = styled(motion.div)`
  position: absolute; width: 78%; border-radius: 12px; overflow: hidden;
  background: #0b0f14; border: 1px solid ${({ theme }) => theme.colors.border};
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.7);
  img { display: block; width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; }
`;
const FrameBar = styled.div`
  display: flex; align-items: center; gap: 5px; padding: 0.45rem 0.7rem; background: #151b22;
  i { width: 8px; height: 8px; border-radius: 50%; background: #3a4350; }
  b { margin-left: 0.5rem; font-size: 0.65rem; font-weight: 600; color: #8b97a7; }
`;
const Intro = styled(motion.div)`display: flex; align-items: center; gap: 0.9rem;`;
const Avatar = styled.span`
  width: 56px; height: 56px; border-radius: 50%; overflow: hidden; flex: none;
  border: 2px solid ${({ theme }) => theme.colors.accent};
  box-shadow: 0 0 0 4px ${({ theme }) => theme.colors.bg}, 0 10px 30px -10px ${({ theme }) => theme.colors.accent};
  img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 18%; }
`;
const Status = styled.span`
  display: inline-flex; align-items: center; gap: 0.6rem;
  padding: 0.4rem 0.9rem; border-radius: 999px; font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};
  backdrop-filter: blur(14px);
`;
const Dot = styled.span`
  width: 8px; height: 8px; border-radius: 50%; background: #34d399;
  box-shadow: 0 0 0 0 #34d39980; animation: ping 2s infinite;
  @keyframes ping { 70% { box-shadow: 0 0 0 9px #34d39900; } 100% { box-shadow: 0 0 0 0 #34d39900; } }
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;
const Name = styled(motion.h1)`
  font-size: clamp(3rem, 8vw, 6.2rem); line-height: 0.95; letter-spacing: -0.045em;
  color: ${({ theme }) => theme.colors.text};
`;
const Role = styled.p`
  font-size: clamp(1.1rem, 2.6vw, 1.6rem); color: ${({ theme }) => theme.colors.accent};
  min-height: 1.6em; font-weight: 500;
`;
const Caret = styled.span`
  display: inline-block; width: 2px; height: 1.1em; margin-left: 3px; vertical-align: -0.15em;
  background: currentColor; animation: blink 1s steps(1) infinite;
  @keyframes blink { 50% { opacity: 0; } }
  @media (prefers-reduced-motion: reduce) { animation: none; }
`;
const Lede = styled(motion.p)`
  max-width: 52ch; font-size: 1.1rem; line-height: 1.7; color: ${({ theme }) => theme.colors.textSecondary};
`;
const Actions = styled(motion.div)`display: flex; flex-wrap: wrap; align-items: center; gap: 1rem; margin-top: 0.5rem;`;
const btn = `
  display: inline-block; padding: 0.9rem 1.6rem; border-radius: 12px; font-weight: 600;
  text-decoration: none; transition: background 0.2s, border-color 0.2s;
`;
const Primary = styled.a`
  ${btn}
  background: ${({ theme }) => theme.colors.button}; color: #06121f;
  &:hover { background: ${({ theme }) => theme.colors.buttonHover}; }
`;
const Ghost = styled.a`
  ${btn}
  color: ${({ theme }) => theme.colors.text}; border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.card}; backdrop-filter: blur(14px);
  &:hover { border-color: ${({ theme }) => theme.colors.accent}; }
`;
const Socials = styled.div`
  display: flex; gap: 0.5rem; margin-left: 0.5rem;
  a { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%; font-size: 1.3rem;
      color: ${({ theme }) => theme.colors.text}; border: 1px solid ${({ theme }) => theme.colors.border};
      transition: transform 0.2s, border-color 0.2s; }
  a:hover { transform: translateY(-3px); border-color: ${({ theme }) => theme.colors.accent}; }
`;
const Scroll = styled(motion.a)`
  position: absolute; bottom: 2rem; left: 2rem; font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) { display: none; }
`;
