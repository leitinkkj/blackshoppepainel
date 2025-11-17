
import './globals.css';
import { Inter, Orbitron, Audiowide } from 'next/font/google';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { AuthProvider } from '@/hooks/use-auth';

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
        <title>BLACK SHOPPE</title>
        <meta
          name="description"
          content="A sua central de negócios para encontrar os melhores fornecedores, produtos e estratégias para decolar sua loja."
        />
      </head>
      <body
        className="font-sans bg-background overflow-x-hidden relative"
        suppressHydrationWarning={true}
      >
        <AuthProvider>
          <div className="relative z-10">{children}</div>
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
