
'use client';

import { ProductCard } from '@/components/black-shoppe/ProductCard';
import { products as allProducts, Product } from '@/lib/placeholder-data';
import React, { useMemo } from 'react';
import { SubcategoryNav } from './SubcategoryNav';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const groupProductsByCategory = (products: Product[]) => {
  return products.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);
};

export function AccessoriesPageLayout() {
  const accessoriesProducts = useMemo(() => allProducts.filter(p => 
    [
      'Bonés Premium', 'Bucket Hats', 'Relógios Promocionais',
      'Relógios de Luxo', 'Relógios Funcionais', 'Relógios Sociais',
      'Relógios Esportivos'
    ].includes(p.category)
  ), []);
  
  const groupedProducts = useMemo(() => groupProductsByCategory(accessoriesProducts), [accessoriesProducts]);
  
  const displayOrder = [
    'Relógios de Luxo', 'Relógios Sociais', 'Relógios Esportivos', 
    'Relógios Funcionais', 'Relógios Promocionais', 'Bonés Premium', 'Bucket Hats'
  ];

  const sortedCategories = useMemo(() => 
    displayOrder.filter(sub => groupedProducts[sub] && groupedProducts[sub].length > 0)
  , [groupedProducts]);

  const featuredProducts = useMemo(() => [
    ...groupedProducts['Relógios de Luxo']?.slice(0, 2) || [],
    ...groupedProducts['Relógios Sociais']?.slice(0, 2) || [],
  ], [groupedProducts]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto md:p-8 space-y-16">
      
      {/* Featured Section */}
      <section className="px-4 md:px-0">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow mb-6">Destaques</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Main Navigation and Sections */}
      <SubcategoryNav subcategories={sortedCategories} />
      <div className="p-4 md:p-0 space-y-16">
        {sortedCategories.map(category => {
          const sectionProducts = groupedProducts[category];
          if (!sectionProducts || sectionProducts.length === 0) return null;

          const sectionId = category.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

          // Render a carousel for "Relógios de Luxo" and "Relógios Sociais"
          if (category === 'Relógios de Luxo' || category === 'Relógios Sociais') {
            return (
              <section key={category} id={sectionId} className="pt-20 -mt-20">
                <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{category}</h2>
                <Carousel opts={{ align: 'start', loop: false }} className="w-full">
                  <CarouselContent className="-ml-4">
                    {sectionProducts.map(product => (
                      <CarouselItem key={product.id} className="pl-4 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                        <ProductCard product={product} />
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                  <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden xl:inline-flex" />
                  <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden xl:inline-flex" />
                </Carousel>
              </section>
            );
          }

          // Render a grid for other categories
          return (
            <section key={category} id={sectionId} className="pt-20 -mt-20">
              <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{category}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {sectionProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
