import { Theme } from '../types/theme';

// Colours live in src/app/tokens.css (light at :root, dark under [data-theme="dark"]).
// Components read them through var(), so switching mode is a CSS change only.
const tokenTheme: Theme = {
  colors: {
    primary: 'var(--color-paper)',
    secondary: 'var(--color-paper-2)',
    accent: 'var(--color-accent)',
    bg: 'var(--color-paper)',
    bgSecondary: 'var(--color-paper-2)',
    text: 'var(--color-ink)',
    textSecondary: 'var(--color-ink-2)',
    card: 'var(--color-paper-hi)',
    border: 'var(--color-rule)',
    button: 'var(--color-accent)',
    buttonHover: 'var(--color-accent)',
  },
  fonts: {
    family: 'var(--font-body)',
    weight: { regular: 400, medium: 500, bold: 600 },
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1280px',
  },
};

export const lightTheme: Theme = tokenTheme;
export const darkTheme: Theme = tokenTheme;

export const themes = { light: lightTheme, dark: darkTheme };
