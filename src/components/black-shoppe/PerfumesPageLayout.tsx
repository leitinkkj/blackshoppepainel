
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts, Product } from '@/lib/placeholder-data';
import React, { useMemo } from 'react';
import { SubcategoryNav } from './SubcategoryNav';
import { ShowcaseCarousel } from './ShowcaseCarousel';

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

export function PerfumesPageLayout() {
  const perfumesProducts = useMemo(() => allProducts.filter(p => 
    p.category.includes('Perfumes')
  ), []);
  
  const groupedProducts = useMemo(() => groupProductsByCategory(perfumesProducts), [perfumesProducts]);
  
  const displayOrder = [
    'Perfumes Miniatura 50ml',
    'Perfumes Árabes & Brand Collection',
  ];

  const sortedCategories = useMemo(() => 
    displayOrder.filter(sub => groupedProducts[sub] && groupedProducts[sub].length > 0)
  , [groupedProducts]);

  const showcaseSlides = useMemo(() => {
    const featured = perfumesProducts
      .filter(p => p.category === 'Perfumes Árabes & Brand Collection')
      .slice(0, 5); // Pega 5 produtos de destaque
    
    return featured.map(product => ({
      src: product.imageUrl,
      alt: product.name,
      title: product.name,
      description: `Fragrâncias de luxo a partir de R$${product.price.toFixed(2)}`,
      textPosition: 'left' as const
    }));
  }, [perfumesProducts]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto md:p-8 space-y-12">
        
        {showcaseSlides.length > 0 && (
            <div className="px-4 md:px-0">
                <ShowcaseCarousel slides={showcaseSlides} />
            </div>
        )}
        
        <SubcategoryNav subcategories={sortedCategories} />
        
        <div className="p-4 md:p-0">
            {sortedCategories.map(category => {
                const sectionProducts = groupedProducts[category];
                if (!sectionProducts || sectionProducts.length === 0) return null;

                const sectionId = category.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

                return (
                <section key={category} id={sectionId} className="pt-20 -mt-20">
                    <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{category}</h2>
                    <ProductGrid products={sectionProducts} />
                </section>
                );
            })}
        </div>
    </div>
  );
}
