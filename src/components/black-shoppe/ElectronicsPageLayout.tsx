
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts, Product } from '@/lib/placeholder-data';
import React, { useMemo } from 'react';
import { SubcategoryNav } from './SubcategoryNav';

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
  
  // Ordem de exibição desejada
  const displayOrder = [
    'Celulares Xiaomi',
    'Celulares Samsung',
    'Celulares Motorola',
    'Celulares Honor',
    'Celulares OPPO',
    'Celulares Realme',
    'iPhones',
    'Apple Watches',
    'iPads',
    'Tablets Samsung',
    'Tablets Xiaomi',
    'Robôs Aspiradores',
    'Caixas de Som',
    'Video Games',
    'Patinetes Elétricos',
    'MacBooks',
  ];

  const sortedCategories = useMemo(() => 
    displayOrder.filter(sub => groupedProducts[sub] && groupedProducts[sub].length > 0)
  , [groupedProducts]);


  return (
    <div className="w-full max-w-screen-2xl mx-auto md:p-8 space-y-12">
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
