import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products } from '@/lib/placeholder-data';

export default function Home() {
  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex">
        <AppSidebar />
        <div className="flex flex-col flex-1">
          <AppHeader />
          <main className="p-4 sm:p-6 lg:p-8 flex-1">
            <ProductGrid products={products} />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
