
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts, Product } from '@/lib/placeholder-data';
import React, { useMemo } from 'react';

// Função para agrupar produtos por uma chave (neste caso, 'category')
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

export function ElectronicsPageLayout() {
  const electronicProducts = useMemo(() => allProducts.filter(p => 
    [
      'Celulares Xiaomi', 'Celulares Honor', 'Celulares Motorola', 
      'Celulares OPPO', 'Celulares Samsung', 'Celulares Realme', 
      'iPhones', 'iPads', 'MacBooks', 'Apple Watches', 'Tablets Samsung', 
      'Tablets Xiaomi', 'Robôs Aspiradores', 'Caixas de Som', 
      'Video Games', 'Patinetes Elétricos'
    ].includes(p.category)
  ), []);
  
  const groupedProducts = useMemo(() => groupProductsByCategory(electronicProducts), [electronicProducts]);
  const sortedCategories = useMemo(() => Object.keys(groupedProducts).sort((a, b) => a.localeCompare(b)), [groupedProducts]);


  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-8 space-y-12">
      {sortedCategories.map(category => {
        const sectionProducts = groupedProducts[category];
        if (!sectionProducts || sectionProducts.length === 0) return null;

        return (
          <section key={category}>
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{category}</h2>
            <ProductGrid products={sectionProducts} />
          </section>
        );
      })}
    </div>
  );
}
