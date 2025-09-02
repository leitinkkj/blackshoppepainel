
// src/app/servicos/metodo-6/page.tsx
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function Metodo6Page() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <h1 className="text-4xl font-bold neon-orange-text">O Método 6</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Em breve, uma plataforma de curso premium para te transformar em fornecedor. Nosso mascote será seu mentor, guiando você através dos módulos em cards com barras de progresso.
            </p>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
