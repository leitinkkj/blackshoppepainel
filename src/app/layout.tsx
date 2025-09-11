
import './globals.css';
import { Inter, Orbitron, Audiowide } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Sidebar } from '@/components/launcher/Sidebar';
import { ParticleBackground } from '@/components/launcher/ParticleBackground';

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['700'],
  variable: '--font-orbitron',
});

const audiowide = Audiowide({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-audiowide',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-inter',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        'dark',
        orbitron.variable,
        audiowide.variable,
        inter.variable
      )}
      suppressHydrationWarning
    >
      <head>
        <title>BLACK SHOPPE LAUNCHER</title>
        <meta
          name="description"
          content="A futuristic and premium launcher experience."
        />
      </head>
      <body className="font-sans overflow-hidden">
        <div className="relative w-full h-screen flex bg-background">
          <ParticleBackground />
          <Sidebar />
          <div className="flex-1 flex flex-col overflow-hidden">
            <main className="flex-1 overflow-y-auto p-5">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
