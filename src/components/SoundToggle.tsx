'use client';

import React, { useSyncExternalStore } from 'react';
import styled from 'styled-components';
import { FiVolume2, FiVolumeX } from 'react-icons/fi';
import { getSoundEnabled, pop, setSoundEnabled, subscribeSound } from '../lib/sound';

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border: var(--rule-hair) solid var(--color-ink);
  border-radius: 50%;
  background: transparent;
  color: var(--color-ink);
  transition: background-color var(--dur-short) var(--ease-out);
  &:hover { background: var(--color-paper-2); }
`;

export function SoundToggle() {
  const on = useSyncExternalStore(subscribeSound, getSoundEnabled, () => true);
  return (
    <Button
      type="button"
      aria-pressed={on}
      aria-label={on ? 'Turn click sounds off' : 'Turn click sounds on'}
      onClick={() => {
        setSoundEnabled(!on);
        if (!on) pop('up');
      }}>
      {on ? <FiVolume2 size={20} aria-hidden /> : <FiVolumeX size={20} aria-hidden />}
    </Button>
  );
}
