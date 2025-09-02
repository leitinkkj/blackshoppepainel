
// src/app/servicos/buscador-promocoes/page.tsx
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function BuscadorPromocoesPage() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <h1 className="text-4xl font-bold neon-orange-text">Buscador de Promoções</h1>
            <p className="text-muted-foreground mt-4 max-w-2xl">
              Em breve, uma ferramenta poderosa para encontrar as melhores promoções. Nosso mascote irá te incentivar a buscar o que precisa em uma interface com barra de busca gigante e resultados em cards futuristas.
            </p>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
