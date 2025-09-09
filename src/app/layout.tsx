
"use client";

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Oswald } from 'next/font/google'
import { ThemeProvider } from '@/hooks/use-theme';
import { GlobalChat } from '@/components/black-shoppe/GlobalChat';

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
  return (
    <html lang="en" className={`${inter.variable} ${oswald.variable}`} suppressHydrationWarning>
      <head>
        <title>BLACK SHOPPE</title>
        <meta name="description" content="A futuristic and impactful B2B marketplace." />
      </head>
      <body>
        <div className="relative flex min-h-screen">
          <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
          >
            <main className="flex-1">
              {children}
            </main>
            <GlobalChat />
            <Toaster />
          </ThemeProvider>
        </div>
      </body>
    </html>
  );
}
