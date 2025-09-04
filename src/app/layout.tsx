
"use client";

import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Oswald } from 'next/font/google'
import { useTheme } from '@/hooks/use-theme';

// Does not work with server components, but we need a client component to get the theme
// export const metadata: Metadata = {
//   title: 'BLACK SHOPPE',
//   description: 'A futuristic and impactful B2B marketplace.',
// };

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-oswald',
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { theme } = useTheme();

  return (
    <html lang="en" className={`${theme} ${inter.variable} ${oswald.variable}`}>
       <head>
        <title>BLACK SHOPPE</title>
        <meta name="description" content="A futuristic and impactful B2B marketplace." />
      </head>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
