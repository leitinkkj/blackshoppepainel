
// src/app/servicos/grupo-achadinhos/page.tsx
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function GrupoAchadinhosPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <h1 className="text-4xl font-bold neon-orange-text">Grupo de Achadinhos Black</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Em breve, uma área para compartilhar e descobrir os melhores achados. Será um feed social futurista onde nosso mascote celebrará suas interações.
            </p>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
