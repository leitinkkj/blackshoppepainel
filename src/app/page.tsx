import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Hero } from '@/components/black-shoppe/Hero';
import { HomePageContent } from '@/components/black-shoppe/HomePageContent';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col">
          <Hero />
          <div className="flex flex-1">
            <AppSidebar />
            <div className="flex-1">
              <HomePageContent />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
