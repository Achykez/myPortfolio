'use client';

import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../contexts/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

const ToggleButton = styled.button`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: var(--rule-hair) solid var(--color-ink);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  transition: background-color var(--dur-short) var(--ease-out), transform var(--dur-micro) var(--ease-out);
  &:hover { background: var(--color-paper-2); }
  &:active { transform: translateY(1px); }
`;

export function ThemeToggle() {
  const { themeMode, toggleTheme } = useTheme();
  const next = themeMode === 'light' ? 'dark' : 'light';

  return (
    <ToggleButton type="button" onClick={toggleTheme} aria-label={`Switch to ${next} mode`}>
      {themeMode === 'light' ? <FiMoon size={20} aria-hidden /> : <FiSun size={20} aria-hidden />}
    </ToggleButton>
  );
}
