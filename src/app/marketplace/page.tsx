
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products, niches } from '@/lib/placeholder-data';
import type { Product } from '@/lib/placeholder-data';
import { Pagination } from '@/components/ui/pagination';
import { CategoryGrid } from '@/components/black-shoppe/CategoryGrid';
import { Button } from '@/components/ui/button';
import { ArrowRight, Flame } from 'lucide-react';
import Link from 'next/link';

const PRODUCTS_PER_PAGE = 20;

// Função para embaralhar um array (algoritmo Fisher-Yates)
const shuffleArray = (array: any[]) => {
    let currentIndex = array.length, randomIndex;

    // Enquanto ainda houver elementos para embaralhar.
    while (currentIndex !== 0) {
        // Pega um elemento restante.
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;

        // E troca com o elemento atual.
        [array[currentIndex], array[randomIndex]] = [
            array[randomIndex], array[currentIndex]];
    }

    return array;
};


export default function MarketplacePage() {
    const [allProducts, setAllProducts] = React.useState<Product[]>([]);
    const [currentPage, setCurrentPage] = React.useState(1);
    
    React.useEffect(() => {
        // Embaralha os produtos apenas no lado do cliente para evitar problemas de hidratação
        setAllProducts(shuffleArray([...products]));
    }, []);


    // Mapeia os nichos para a grade de categorias
    const categoryCards = React.useMemo(() => niches
        .filter(n => n.imageUrl) // Filtra apenas nichos que têm imagem para o card
        .map(niche => ({
            title: niche.name,
            slug: niche.slug,
            imageUrl: niche.imageUrl || '',
            size: niche.isPromo ? 'large' : 'small',
        })), []);
        
    const promoProducts = React.useMemo(() => allProducts.filter(p => p.isPromo).slice(0, 5), [allProducts]);

    const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
    const currentProducts = allProducts.slice(
        (currentPage - 1) * PRODUCTS_PER_PAGE,
        currentPage * PRODUCTS_PER_PAGE
    );
    
  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto space-y-16 md:space-y-20 pb-16 pt-8">
        
        <section className="px-4 md:px-8 animate-fade-in-up">
            <CategoryGrid categories={categoryCards} />
        </section>
        
        {promoProducts.length > 0 && (
             <section className="px-4 md:px-8 space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                 <div className="flex items-center justify-between">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-white flex items-center gap-3">
                        <Flame className="w-8 h-8 text-primary drop-shadow-glow" />
                        <span className="soft-glow">Hot Deals</span>
                    </h2>
                    <Button variant="ghost" asChild>
                        <Link href="#">
                            Ver Todos <ArrowRight className="ml-2 h-4 w-4"/>
                        </Link>
                    </Button>
                </div>
                <ProductGrid products={promoProducts} />
            </section>
        )}

        <section className="px-4 md:px-8 space-y-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">Explore a Black Shoppe</h2>
                <p className="text-lg text-muted-foreground max-w-3xl">
                    Navegue por um universo de produtos e encontre exatamente o que você precisa para sua loja.
                </p>
            </div>
            
            <div className="w-full">
                {currentProducts.length > 0 ? (
                    <ProductGrid products={currentProducts} />
                ) : (
                    <div className="flex items-center justify-center h-64 rounded-lg bg-card border border-border">
                        <p className="text-muted-foreground">Nenhum produto encontrado.</p>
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
        </section>
      </main>
    </div>
  );
}

