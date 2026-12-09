import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { ThemeProvider } from '../contexts/ThemeContext';
import StyledComponentsRegistry from '../lib/StyledComponentsRegistry';
import { PageLoaderWrapper } from '../components/PageLoaderWrapper';

const inter = localFont({
  src: [
    {
      path: '../assets/fonts/Inter-Regular.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Inter-SemiBold.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../assets/fonts/Inter-Bold.woff2',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Achike Chude | Lead Engineer & Fullstack Developer',
  description:
    'Portfolio of Achike Chude - Frontend-Heavy Fullstack Developer Lead Engineer at VeelNeel TechCodes building live products with Next.js, React Native, Go, .NET Core, Node.js and TypeScript.',
  keywords: [
    'Achike Chude',
    'Fullstack Developer',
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
    title: 'Achike Chude | Lead Engineer & Fullstack Developer',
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
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <StyledComponentsRegistry>
          <ThemeProvider>
            <PageLoaderWrapper>{children}</PageLoaderWrapper>
          </ThemeProvider>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}

