
'use client';

import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductCarousel } from '@/components/black-shoppe/ProductCarousel';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { ShowcaseCarousel } from '@/components/black-shoppe/ShowcaseCarousel';
import { CategoryGrid } from '@/components/black-shoppe/CategoryGrid';
import { products } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';
import Image from 'next/image';

// Função para embaralhar o array de produtos
const shuffleArray = (array: any[]) => {
  let currentIndex = array.length, randomIndex;

  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }

  return array;
};

const categoryImages = [
    { title: "Enjoy With Earphone", imageUrl: "https://picsum.photos/seed/cat1/800/800", size: "large" as const, bgColor: "bg-gray-800" },
    { title: "Best Gaming Console", imageUrl: "https://picsum.photos/seed/cat2/800/800", size: "large" as const, bgColor: "bg-gray-200" },
    { title: "New Wear Gad", imageUrl: "https://picsum.photos/seed/cat3/400/300", size: "small" as const, bgColor: "bg-yellow-500" },
    { title: "Trend Devices Laptop", imageUrl: "https://picsum.photos/seed/cat4/400/300", size: "small" as const, bgColor: "bg-red-500" },
    { title: "Play Game Oculus", imageUrl: "https://picsum.photos/seed/cat5/400/300", size: "small" as const, bgColor: "bg-green-500" },
    { title: "New Amazon Speaker", imageUrl: "https://picsum.photos/seed/cat6/400/300", size: "small" as const, bgColor: "bg-blue-500" }
];

export default function MarketplacePage() {
    const [shuffledProducts, setShuffledProducts] = useState<typeof products>([]);

    useEffect(() => {
        // Multiplica e embaralha os produtos para criar uma grade maior
        const expandedProducts = Array(3).fill([...products]).flat();
        setShuffledProducts(shuffleArray(expandedProducts));
    }, []);
    
    const showcaseProducts = shuffledProducts.slice(0, 10);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto py-12 md:py-16 space-y-16 md:space-y-20">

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

        {/* Hero Section */}
        <section className="px-4 md:px-8 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="relative aspect-[16/6] w-full rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                <Image
                    src="https://picsum.photos/seed/marketplace-hero/1600/600"
                    alt="Marketplace Hero"
                    fill
                    className="object-cover"
                    data-ai-hint="abstract technology"
                />
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <h2 className="text-5xl md:text-7xl font-headline font-bold text-white soft-glow text-center uppercase">
                        Coleção <span className="neon-orange-text">CyberPunk</span>
                    </h2>
                </div>
            </div>
        </section>


        {/* Todos os Produtos */}
        <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <div className="px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">Explore a Black Shoppe</h2>
                <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
                    Navegue por um universo de produtos e encontre exatamente o que você precisa.
                </p>
            </div>
            <div className="px-4 md:px-8">
               <ProductGrid products={shuffledProducts} />
            </div>
        </section>
      </main>
    </div>
  );
}
