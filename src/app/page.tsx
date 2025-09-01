import { SidebarProvider } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Hero } from '@/components/black-shoppe/Hero';
import { HomePageContent } from '@/components/black-shoppe/HomePageContent';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col">
            <Hero />
            <HomePageContent />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
