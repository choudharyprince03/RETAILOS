import type { Metadata } from 'next';
import { Poppins, Newsreader } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-editorial',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MOAR RetailOS · Operating Infrastructure for Modern Retail',
  description:
    'Advisory, AI, and operational accelerators unified into one guided retail operating platform across 9 lifecycle stages and 26 productized capabilities.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="daylight"
      className={`${poppins.variable} ${newsreader.variable}`}
    >
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
