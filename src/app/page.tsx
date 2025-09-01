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
          <div className="flex flex-1 w-full max-w-screen-2xl mx-auto">
            <AppSidebar />
            <div className="flex-1 lg:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]/sidebar-wrapper:lg:pl-[var(--sidebar-width)] transition-all duration-300 ease-in-out">
              <HomePageContent />
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
