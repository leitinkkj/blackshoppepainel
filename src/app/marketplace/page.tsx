
'use client';

import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { ProductCarousel } from '@/components/black-shoppe/ProductCarousel';
import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { ShowcaseCarousel } from '@/components/black-shoppe/ShowcaseCarousel';
import { CategoryGrid } from '@/components/black-shoppe/CategoryGrid';
import { products } from '@/lib/placeholder-data';
import { useEffect, useState } from 'react';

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
    { title: "Enjoy With Earphone", imageUrl: "https://i.imgur.com/sMpmxy2.png", size: "large", bgColor: "bg-gray-800" },
    { title: "New Wear Gad", imageUrl: "https://i.imgur.com/3dnzYi0.png", size: "small", bgColor: "bg-yellow-500" },
    { title: "Trend Devices Laptop", imageUrl: "https://i.imgur.com/iEjYjVY.png", size: "small", bgColor: "bg-red-500" },
    { title: "Best Gaming Console", imageUrl: "https://i.imgur.com/dj1wdlF.png", size: "large", bgColor: "bg-gray-200" },
    { title: "Play Game Oculus", imageUrl: "https://i.imgur.com/W6X3eCv.png", size: "small", bgColor: "bg-green-500" },
    { title: "New Amazon Speaker", imageUrl: "https://i.imgur.com/sMpmxy2.png", size: "small", bgColor: "bg-blue-500" }
];

export default function MarketplacePage() {
    const [shuffledProducts, setShuffledProducts] = useState<typeof products>([]);

    useEffect(() => {
        setShuffledProducts(shuffleArray([...products]));
    }, []);
    
    const premiumProducts = products.slice(0, 8);
    const otherProducts = shuffledProducts.filter(p => !premiumProducts.some(pp => pp.id === p.id));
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

        {/* Vinheta de Produtos */}
        <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
           <ShowcaseCarousel products={showcaseProducts} />
        </section>

         {/* Produtos Premium */}
        <section className="space-y-4 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <div className="px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">🔥 Produtos Premium 🔥</h2>
                <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
                    Os mais vendidos e desejados do mercado, escolhidos a dedo pela Black Shoppe.
                </p>
            </div>
            <ProductCarousel products={premiumProducts} />
        </section>

        {/* Todos os Produtos */}
        <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <div className="px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">Explore Todos os Produtos</h2>
                <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
                    Navegue por um universo de produtos e encontre exatamente o que você precisa.
                </p>
            </div>
            <div className="px-4 md:px-8">
               <ProductGrid products={otherProducts} />
            </div>
        </section>
      </main>
    </div>
  );
}
