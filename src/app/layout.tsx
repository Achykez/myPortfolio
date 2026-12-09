import type { Metadata } from 'next';
import { Hedvig_Letters_Serif, Geist, Allura } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '../contexts/ThemeContext';
import StyledComponentsRegistry from '../lib/StyledComponentsRegistry';
import { PageLoaderWrapper } from '../components/PageLoaderWrapper';

const display = Hedvig_Letters_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-hedvig',
  display: 'swap',
});

const script = Allura({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script-next',
  display: 'swap',
});

const body = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

// Sets data-theme before first paint so a saved dark mode does not flash light.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){}})()`;

export const metadata: Metadata = {
  title: 'Achike Chude | Lead Engineer, Mobile Engineer & Fullstack Developer',
  description:
    'Portfolio of Achike Chude - Frontend-Heavy Fullstack Developer Lead Engineer and Mobile Engineer at VeelNeel TechCodes building live products with Next.js, React Native, SwiftUI, Kotlin, Go, .NET Core, Node.js and TypeScript.',
  keywords: [
    'Achike Chude',
    'Fullstack Developer',
    'Mobile Engineer',
    'Next.js',
    'React Native',
    'TypeScript',
    'Portfolio',
  ],
  authors: [{ name: 'Achike Chude' }],
  icons: {
    icon: '/images/favicon.ico',
  },
  openGraph: {
    title: 'Achike Chude | Lead Engineer, Mobile Engineer & Fullstack Developer',
    description:
      'Lead Engineer shipping live products: MedNexa, Discova and Aeteron Robotics. Next.js, Go, .NET Core, TypeScript.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${script.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <PageLoaderWrapper>{children}</PageLoaderWrapper>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

