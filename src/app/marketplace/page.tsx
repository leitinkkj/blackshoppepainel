
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products, niches, showcaseSlides } from '@/lib/placeholder-data';
import type { Product, Niche } from '@/lib/placeholder-data';
import { Pagination } from '@/components/ui/pagination';
import { ShowcaseCarousel } from '@/components/black-shoppe/ShowcaseCarousel';
import { CategoryFilter } from '@/components/black-shoppe/CategoryFilter';

const PRODUCTS_PER_PAGE = 20;

export default function MarketplacePage() {
    const [allProducts] = React.useState<Product[]>(() => {
        const sortedProducts = [...products].sort((a, b) => (a.id > b.id ? 1 : -1));
        return Array(3).fill(null).flatMap((_, i) => 
            sortedProducts.map(p => ({ ...p, id: `${p.id}-${i}` }))
        );
    });

    const [currentPage, setCurrentPage] = React.useState(1);
    const [selectedCategory, setSelectedCategory] = React.useState<string>('all');

    const filteredProducts = React.useMemo(() => {
        if (selectedCategory === 'all') {
            return allProducts;
        }
        const niche = niches.find(n => n.slug === selectedCategory);
        if (niche) {
            // Se for uma categoria principal (ex: 'eletronicos'), filtra pelo slug do nicho
            return allProducts.filter(p => {
                const productNiche = niches.find(n => n.name === p.category || n.slug === p.category.toLowerCase().replace(/ /g, '-'));
                // Esta lógica é um placeholder, o ideal seria ter `nicheSlug` em cada produto.
                // Por agora, vamos simplificar.
                return p.category.toLowerCase().includes(niche.name.toLowerCase());
            });
        }
        // Se for uma subcategoria (ex: 'Celulares Xiaomi')
        return allProducts.filter(p => p.category === selectedCategory);
    }, [allProducts, selectedCategory]);

    React.useEffect(() => {
        setCurrentPage(1);
    }, [selectedCategory]);

    const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
    const currentProducts = filteredProducts.slice(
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

        {/* Seção Principal com Sidebar e Produtos */}
        <section className="px-4 md:px-8 space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">Explore a Black Shoppe</h2>
                <p className="text-lg text-muted-foreground max-w-3xl">
                    Navegue por um universo de produtos e encontre exatamente o que você precisa para sua loja.
                </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar de Filtros */}
                <aside className="lg:col-span-1">
                    <div className="sticky top-24">
                        <CategoryFilter
                            selectedCategory={selectedCategory}
                            onCategoryChange={setSelectedCategory}
                        />
                    </div>
                </aside>

                {/* Grade de Produtos e Paginação */}
                <div className="lg:col-span-3">
                    {currentProducts.length > 0 ? (
                        <ProductGrid products={currentProducts} />
                    ) : (
                        <div className="flex items-center justify-center h-64 rounded-lg bg-card border border-border">
                            <p className="text-muted-foreground">Nenhum produto encontrado para esta categoria.</p>
                        </div>
                    )}

                    {totalPages > 1 && (
                        <div className="flex justify-center mt-8">
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={(page) => setCurrentPage(page)}
                            />
                        </div>
                    )}
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
