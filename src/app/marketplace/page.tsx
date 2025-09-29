
'use client';

import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { CategoryGrid } from '@/components/black-shoppe/CategoryGrid';
import { products, niches } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { ImageCarousel } from '@/components/black-shoppe/ImageCarousel';
import { Pagination } from '@/components/ui/pagination';

// Função para embaralhar o array de produtos
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;

  // While there remain elements to shuffle.
  while (currentIndex !== 0) {
    // Pick a remaining element.
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
};

const categoryImages = niches
  .filter(niche => niche.imageUrl)
  .map((niche, index) => ({
    title: niche.name,
    slug: niche.slug,
    imageUrl: niche.imageUrl!,
    size: (index < 4) ? "large" as const : "small" as const, 
    bgColor: `bg-card`
  }));

const showcaseImages = products
  .filter(p => [2, 3, 6, 10, 11, 16, 18, 22, 23, 24].includes(p.id))
  .map(p => ({
    src: p.imageUrl,
    alt: p.name,
    hint: p.imageHint,
  }));

const PRODUCTS_PER_PAGE = 20;

export default function MarketplacePage() {
    const [allProducts, setAllProducts] = useState<(typeof products)>([]);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
      // Esta operação que usa Math.random() agora só roda no cliente.
      const expandedProducts = Array(3).fill([...products]).flat();
      setAllProducts(shuffleArray(expandedProducts));
    }, []);

    const totalPages = Math.ceil(allProducts.length / PRODUCTS_PER_PAGE);
    const currentProducts = allProducts.slice(
        (currentPage - 1) * PRODUCTS_PER_PAGE,
        currentPage * PRODUCTS_PER_PAGE
    );
    

  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto space-y-16 md:space-y-20 pb-16">
        
        {/* Welcome Header */}
        <section className="relative w-full py-16 md:py-20 overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <div 
                className="absolute inset-0 bg-radial-gradient"
                style={{ '--gradient-color': 'hsl(var(--primary) / 0.15)' } as React.CSSProperties}
            ></div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 sm:p-8 text-center">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-headline font-bold uppercase neon-orange-text mb-4 animate-fade-in-up">
                MARKETPLACE
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl animate-fade-in-up" style={{animationDelay: '200ms'}}>
                Bem-vindo ao universo de oportunidades da Black Shoppe.
                </p>
            </div>
        </section>

        {/* Categorias */}
        <section className="space-y-6 animate-fade-in-up">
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

        {/* Novidades Section */}
        <section className="px-4 md:px-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="relative aspect-[16/6] w-full rounded-2xl overflow-hidden border-2 border-primary/30 shadow-[0_0_30px_hsl(var(--primary)/0.4)]">
                <Image 
                    src="https://i.imgur.com/FhMxEPi.png"
                    alt="Novidades Black Shoppe"
                    fill
                    className="object-cover"
                />
                 <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                 <div className="absolute top-1/2 left-0 -translate-y-1/2 p-6 md:p-12 w-full md:w-1/2 lg:w-2/5">
                    <h2 className="font-headline text-2xl md:text-4xl lg:text-5xl font-bold uppercase neon-orange-text mb-4">
                        BLACK SHOPPE
                    </h2>
                    <div className="relative flex overflow-x-hidden group">
                        <p className="animate-marquee whitespace-nowrap text-sm md:text-base text-white/90 group-hover:pause">
                            A Black Shoppe é a sua loja online definitiva, capturando em tempo real todos os produtos dos maiores centros de comercialização de atacado e varejo. É por isso que você encontra os preços mais baratos do mercado, sem precisar mais ir ao feirão do rolo. Encontrar agora é tudo no seu telefone!
                        </p>
                        <p className="absolute top-0 animate-marquee2 whitespace-nowrap text-sm md:text-base text-white/90 group-hover:pause" aria-hidden="true">
                            A Black Shoppe é a sua loja online definitiva, capturando em tempo real todos os produtos dos maiores centros de comercialização de atacado e varejo. É por isso que você encontra os preços mais baratos do mercado, sem precisar mais ir ao feirão do rolo. Encontrar agora é tudo no seu telefone!
                        </p>
                    </div>
                </div>
            </div>
        </section>


        {/* Todos os Produtos */}
        <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <div className="px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">Explore a Black Shoppe</h2>
                <p className="text-lg text-muted-foreground max-w-3xl">
                    Navegue por um universo de produtos e encontre exatamente o que você precisa.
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
