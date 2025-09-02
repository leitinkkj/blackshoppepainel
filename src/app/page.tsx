
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { HomePageContent } from '@/components/black-shoppe/HomePageContent';
import { BlackShoppeLogo } from '@/components/black-shoppe/BlackShoppeLogo';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col w-full overflow-y-auto">
            {/* Seção do Logo com fundo padrão */}
            <div className="relative z-10 flex flex-col items-center justify-center bg-background py-16 sm:py-24">
              <BlackShoppeLogo />
            </div>

            {/* Seção de Conteúdo com a nova imagem de fundo */}
            <div 
              className="flex-1 w-full bg-cover bg-center bg-no-repeat bg-fixed relative"
              style={{ backgroundImage: 'url(https://i.imgur.com/HlTsiin.png)' }}
            >
              <div className="absolute inset-0 bg-black/70 z-0"></div>
              <div className="relative z-10">
                <div className="w-full max-w-screen-2xl mx-auto lg:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]/sidebar-wrapper:lg:pl-[var(--sidebar-width)] transition-all duration-300 ease-in-out">
                  <HomePageContent />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
