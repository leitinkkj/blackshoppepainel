
"use client";

import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { Inter, Oswald } from 'next/font/google'
import { ThemeProvider } from '@/hooks/use-theme';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { usePathname } from 'next/navigation';
import LoadingScreen from './loading';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const oswald = Oswald({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-oswald',
})

function AppContent({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  // Temporariamente desativado para permitir acesso direto
  // if (loading) {
  //   return <LoadingScreen />;
  // }
  
  // // Permite o acesso à página de autenticação mesmo se o usuário ainda não estiver carregado
  // if (!user && pathname !== '/auth') {
  //   // O middleware deve ter redirecionado, mas como uma segurança extra, mostramos o loading.
  //   return <LoadingScreen />;
  // }

  return <>{children}</>;
}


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
        <AuthProvider>
          <ThemeProvider
              attribute="class"
              defaultTheme="dark"
              enableSystem
              disableTransitionOnChange
          >
            <AppContent>{children}</AppContent>
            <Toaster />
          </ThemeProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
