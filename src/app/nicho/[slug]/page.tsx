
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { NicheHeader } from '@/components/black-shoppe/NicheHeader';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { SupplierGrid } from '@/components/black-shoppe/SupplierGrid';
import { SidebarProvider } from '@/components/ui/sidebar';
import { products, suppliers, niches } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';


export default function NichePage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const niche = niches.find((n) => n.slug === slug);

  if (!niche) {
    notFound();
  }

  const nicheSuppliers = suppliers.filter(s => s.nicheSlug === slug);
  const nicheProducts = products.filter(p => p.category === niche.name);

  // We should not pass the entire niche object to the client component.
  // The icon is a React component and cannot be serialized.
  const { icon, ...nicheData } = niche;

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col">
          <NicheHeader niche={nicheData} />
          <div className="flex flex-1 w-full max-w-screen-2xl mx-auto">
            <AppSidebar />
            <div className="flex-1 lg:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]/sidebar-wrapper:lg:pl-[var(--sidebar-width)] transition-all duration-300 ease-in-out p-4 md:p-8">
              {nicheSuppliers.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-white soft-glow">Fornecedores</h2>
                  <SupplierGrid suppliers={nicheSuppliers} />
                </section>
              )}

              {nicheProducts.length > 0 && (
                <section>
                  <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-white soft-glow">Produtos em Destaque</h2>
                  <ProductGrid products={nicheProducts} />
                </section>
              )}
            </div>
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
