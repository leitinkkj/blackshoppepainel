

'use client';
import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { NicheHeader } from '@/components/black-shoppe/NicheHeader';
import { SupplierCarousel } from '@/components/black-shoppe/SupplierCarousel';
import { products, suppliers, niches } from '@/lib/placeholder-data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ElectronicsPageLayout } from '@/components/black-shoppe/ElectronicsPageLayout';
import { StreetwearPageLayout } from '@/components/black-shoppe/StreetwearPageLayout';
import { AccessoriesPageLayout } from '@/components/black-shoppe/AccessoriesPageLayout';
import { PodsPageLayout } from '@/components/black-shoppe/PodsPageLayout';
import { PerfumesPageLayout } from '@/components/black-shoppe/PerfumesPageLayout';

export default function NichePage({ params }: { params: { slug: string } }) {
  const resolvedParams = React.use(params as any) || params;
  const { slug } = resolvedParams;
  const niche = niches.find((n) => n.slug === slug);

  if (!niche) {
    notFound();
  }
  
  const renderContent = () => {
      if (slug === 'eletronicos') {
        return <ElectronicsPageLayout />;
      }

      if (slug === 'street-wear') {
        return <StreetwearPageLayout />;
      }
      
      if (slug === 'acessorios') {
        return <AccessoriesPageLayout />;
      }

      if (slug === 'pods-cigarros-eletronicos') {
        return <PodsPageLayout />;
      }

      if (slug === 'perfumes') {
        return <PerfumesPageLayout />;
      }

      const nicheSuppliers = suppliers.filter(s => s.nicheSlug === slug).map(supplier => ({
        ...supplier,
        products: products.filter(p => p.supplierId === supplier.id)
      }));

      if (nicheSuppliers.length > 0) {
        return (
            <div className="flex-1 w-full max-w-screen-2xl mx-auto p-4 md:p-8 space-y-12">
                <section>
                <div className="flex items-center justify-between px-4 md:px-0">
                    <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow">Fornecedores em Destaque</h2>
                    <div className="relative animate-fade-in-up">
                        <Image 
                            src="https://i.imgur.com/6SPCgVK.png" 
                            alt="Mascote Black Shoppe Comemorando" 
                            width={120}
                            height={120}
                            className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                        />
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-max glassmorphism p-2 px-4 rounded-full border border-white/10 text-center">
                            <p className="font-headline text-sm soft-glow">Os melhores estão aqui!</p>
                        </div>
                    </div>
                </div>
                <SupplierCarousel suppliers={nicheSuppliers} />
                </section>
            </div>
        )
      }

      return (
         <div className="text-center py-20 flex flex-col items-center">
              <div className="relative mb-4">
                    <Image 
                        src="https://i.imgur.com/lOmxGhh.png" 
                        alt="Mascote Black Shoppe Pensativo" 
                        width={150}
                        height={150}
                        className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)]"
                    />
                 </div>
              <h2 className="text-3xl font-headline font-bold text-white soft-glow">Em Breve</h2>
              <p className="text-muted-foreground mt-2">Novos fornecedores deste nicho serão adicionados em breve.</p>
            </div>
      )
  }


  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto">
         <NicheHeader niche={niche} />
         {renderContent()}
      </main>
    </div>
  );
}

    
