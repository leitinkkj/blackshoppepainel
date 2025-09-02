
// src/app/servicos/assistente-virtual/page.tsx
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function AssistenteVirtualPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <h1 className="text-4xl font-bold neon-orange-text">Assistente Virtual de Negócios</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Em breve, seu coach de IA para te ajudar a resolver qualquer problema em sua empresa. Terá um dashboard futurista, com nosso mascote dando as boas-vindas e interagindo com você.
            </p>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
