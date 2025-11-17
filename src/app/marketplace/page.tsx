
'use client';

import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { CategoryGrid } from '@/components/black-shoppe/CategoryGrid';
import { products, niches, showcaseSlides } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import { Pagination } from '@/components/ui/pagination';
import { ShowcaseCarousel } from '@/components/black-shoppe/ShowcaseCarousel';


const categoryImages = niches
  .filter(niche => niche.imageUrl)
  .map((niche) => ({
    title: niche.name,
    slug: niche.slug,
    imageUrl: niche.imageUrl!,
    size: ["pods-cigarros-eletronicos", "street-wear", "perfumes", "acessorios", "relogios", "eletronicos"].includes(niche.slug) ? "large" as const : "small" as const,
    bgColor: `bg-card`
  }))
  .sort((a, b) => {
    // Prioriza "large"
    if (a.size === 'large' && b.size !== 'large') return -1;
    if (b.size === 'large' && a.size !== 'large') return 1;
    return 0;
  })
  .slice(0, 8);


const PRODUCTS_PER_PAGE = 20;

export default function MarketplacePage() {
    const [allProducts, setAllProducts] = useState<(typeof products)>([]);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
      // Ordena os produtos de forma consistente para evitar a mudança de ordem a cada carregamento
      const sortedProducts = [...products].sort((a, b) => (a.id > b.id ? 1 : -1));
      const expandedProducts = Array(3).fill(null).flatMap((_, i) => 
        sortedProducts.map(p => ({ ...p, id: `${p.id}-${i}` }))
      );
      setAllProducts(expandedProducts);
    }, []);

    const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
    const currentProducts = allProducts.slice(
        (currentPage - 1) * PRODUCTS_PER_PAGE,
        currentPage * PRODUCTS_PER_PAGE
    );
    

  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto space-y-16 md:space-y-20 pb-16 pt-8">
        
        {/* Carrossel de Destaque */}
        <section className="px-4 md:px-8 animate-fade-in-up">
            <ShowcaseCarousel slides={showcaseSlides} />
        </section>

        {/* Categorias */}
        <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="text-center px-4 md:px-8">
                <h2 
                    className="relative inline-block text-5xl md:text-7xl font-headline font-bold text-white glitch-text uppercase"
                    data-text="CATEGORIAS"
                >
                    CATEGORIAS
                </h2>
            </div>
            <CategoryGrid categories={categoryImages} />
        </section>

        {/* Todos os Produtos */}
        <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">Explore a Black Shoppe</h2>
                <p className="text-lg text-muted-foreground max-w-3xl">
                    Navegue por um universo de produtos e encontre exatamente o que você precisa para sua loja.
                </p>
            </div>
            <div className="px-4 md:px-8">
               <ProductGrid products={currentProducts} />
            </div>
             {totalPages > 1 && (
                <div className="px-4 md:px-8 flex justify-center mt-8">
                    <Pagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={(page) => setCurrentPage(page)}
                    />
                </div>
            )}
        </section>
      </main>
    </div>
  );
}

