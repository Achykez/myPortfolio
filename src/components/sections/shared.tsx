'use client';

import React, { useSyncExternalStore } from 'react';
import styled from 'styled-components';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaReact, FaNode, FaCss3Alt,
} from 'react-icons/fa';
import {
  SiNextdotjs, SiTypescript, SiJavascript, SiMysql, SiPython, SiElectron,
  SiMongodb, SiExpo, SiPostgresql, SiTailwindcss, SiExpress, SiGo, SiDotnet, SiRedux,
} from 'react-icons/si';

export const iconMap: Record<string, React.ReactNode> = {
  FaGithub: <FaGithub />, FaLinkedin: <FaLinkedin />, FaReact: <FaReact />,
  FaNode: <FaNode />, FaCss3Alt: <FaCss3Alt />, SiNextdotjs: <SiNextdotjs />,
  SiTypescript: <SiTypescript />, SiJavascript: <SiJavascript />, SiMysql: <SiMysql />,
  SiPython: <SiPython />, SiElectron: <SiElectron />, SiMongodb: <SiMongodb />,
  SiExpo: <SiExpo />, SiPostgresql: <SiPostgresql />, SiTailwindcss: <SiTailwindcss />,
  SiExpress: <SiExpress />, SiGo: <SiGo />, SiDotnet: <SiDotnet />, SiRedux: <SiRedux />,
};

export const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09 } },
};

export const revealProps = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, amount: 'some' },
  variants: stagger,
} as const;

export const Section = styled(motion.section)`
  position: relative;
  max-width: 1100px;
  margin: 0 auto;
  padding: 7rem 2rem;
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 4.5rem 1.25rem;
  }
`;

export const Eyebrow = styled(motion.p)`
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.accent};
  margin-bottom: 0.75rem;
`;

export const SectionTitle = styled(motion.h2)`
  font-size: clamp(2rem, 4.5vw, 3rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 3rem;
  max-width: 18ch;
`;

/** Magnetic wrapper: element drifts toward the cursor. Disabled for reduced motion. */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  return (
    <motion.div
      style={{ x, y, display: 'inline-block' }}
      onMouseMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}>
      {children}
    </motion.div>
  );
}

/** True on phones/tablets or touch-only devices. Used to skip GPU-heavy effects. */
export function useLightMode() {
  return useSyncExternalStore(
    (cb) => {
      const m = window.matchMedia('(max-width: 1024px), (hover: none)');
      m.addEventListener('change', cb);
      return () => m.removeEventListener('change', cb);
    },
    () => window.matchMedia('(max-width: 1024px), (hover: none)').matches,
    () => false,
  );
}
