
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { HomePageContent } from '@/components/black-shoppe/HomePageContent';
import { Hero } from '@/components/black-shoppe/Hero';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col w-full overflow-y-auto">
            <Hero />
            <div className="flex-1 w-full max-w-screen-2xl mx-auto lg:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]/sidebar-wrapper:lg:pl-[var(--sidebar-width)] transition-all duration-300 ease-in-out">
              <HomePageContent />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
