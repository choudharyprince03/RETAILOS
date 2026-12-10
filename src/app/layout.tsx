import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'MOAR | Retail AI & Automation',
  description:
    'Better product information. Better store decisions. More efficient content production. Your systems stay. MOAR handles the implementation work.',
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
      suppressHydrationWarning
      className={poppins.variable}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('moar_theme');if(t){document.documentElement.setAttribute('data-theme',t);}}catch(e){}try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('m-on');setTimeout(function(){d.classList.remove('m-on');},8000);}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${poppins.className} font-sans`}>{children}</body>
    </html>
  );
}
