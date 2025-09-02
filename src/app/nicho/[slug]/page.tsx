
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { AppSidebar } from '@/components/black-shoppe/AppSidebar';
import { NicheHeader } from '@/components/black-shoppe/NicheHeader';
import { SupplierCarousel } from '@/components/black-shoppe/SupplierCarousel';
import { SidebarProvider } from '@/components/ui/sidebar';
import { products, suppliers, niches } from '@/lib/placeholder-data';
import { notFound } from 'next/navigation';

const nicheBackgrounds: Record<string, string> = {
  'perfumes': 'https://i.imgur.com/jBFibw9.png',
  'moda-masculina': 'https://imgur.com/wtM7bBr.png',
  'pods-cigarros-eletronicos': 'https://imgur.com/o7QeyxQ.png',
  'tenis': 'https://imgur.com/9pyL3xl.png',
  'acessorios': 'https://imgur.com/SMsAwUt.png',
  'eletronicos': 'https://imgur.com/RHdJc03.png',
  'relogios': 'https://imgur.com/5p3Gicy.png',
};

export default function NichePage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const niche = niches.find((n) => n.slug === slug);

  if (!niche) {
    notFound();
  }

  const nicheSuppliers = suppliers.filter(s => s.nicheSlug === slug).map(supplier => ({
    ...supplier,
    products: products.filter(p => p.supplierId === supplier.id)
  }));
  
  const { icon, ...nicheData } = niche;

  const backgroundUrl = nicheBackgrounds[slug];

  return (
    <SidebarProvider>
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <main className="flex-1 flex flex-col w-full overflow-y-auto">
            {backgroundUrl ? (
              <div 
                className="relative z-10 flex flex-col items-center justify-center bg-cover bg-center bg-no-repeat py-32 sm:py-48"
                style={{ backgroundImage: `url(${backgroundUrl})` }}
              >
                <div className="absolute inset-0 bg-black/60 z-0"></div>
                <div className="relative z-10">
                  <NicheHeader niche={nicheData} />
                </div>
              </div>
            ) : (
               <NicheHeader niche={nicheData} />
            )}
           
            <div className="flex-1 w-full max-w-screen-2xl mx-auto p-4 md:p-8 lg:pl-[var(--sidebar-width-icon)] group-data-[state=expanded]/sidebar-wrapper:lg:pl-[var(--sidebar-width)] transition-all duration-300 ease-in-out space-y-12">
              {nicheSuppliers.length > 0 ? (
                <section>
                  <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-white soft-glow px-4 md:px-0">Fornecedores em Destaque</h2>
                  <SupplierCarousel suppliers={nicheSuppliers} />
                </section>
              ) : (
                <div className="text-center py-20">
                  <h2 className="text-3xl font-headline font-bold text-white soft-glow">Em Breve</h2>
                  <p className="text-muted-foreground mt-2">Novos fornecedores deste nicho serão adicionados em breve.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
