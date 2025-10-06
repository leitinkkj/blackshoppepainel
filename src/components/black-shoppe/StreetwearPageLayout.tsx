
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts, Product } from '@/lib/placeholder-data';
import React, { useMemo } from 'react';
import { SubcategoryNav } from './SubcategoryNav';

// Mapeamento de categorias originais para novas subcategorias mais limpas
const subcategoryMap: Record<string, string> = {
  'Blusas/Moletons': 'Blusas e Moletons',
  'Camisas/Polos': 'Camisas e Polos',
  'Calças/Bermudas/Shorts': 'Calças e Bermudas',
  'Cuecas': 'Cuecas',
  'Meias': 'Meias',
  'Calças/Shorts/Cuecas': 'Calças e Shorts (SS)',
  'Camisas': 'Camisas (SS)',
  'Camisas de Time': 'Camisas de Time',
  'Moda Infantil': 'Moda Infantil',
  'Área Feminina': 'Moda Feminina',
};

// Função para agrupar produtos por subcategoria
const groupProductsBySubcategory = (products: Product[]) => {
  return products.reduce((acc, product) => {
    const subCategory = subcategoryMap[product.category] || 'Outros';
    if (!acc[subCategory]) {
      acc[subCategory] = [];
    }
    acc[subCategory].push(product);
    return acc;
  }, {} as Record<string, Product[]>);
};

export function StreetwearPageLayout() {
  const streetwearProducts = useMemo(() => allProducts.filter(p => 
    Object.keys(subcategoryMap).includes(p.category)
  ), []);

  const groupedProducts = useMemo(() => groupProductsBySubcategory(streetwearProducts), [streetwearProducts]);
  
  // Ordem de exibição desejada
  const displayOrder = [
    'Blusas e Moletons',
    'Camisas e Polos',
    'Calças e Bermudas',
    'Cuecas',
    'Meias',
    'Camisas (SS)',
    'Calças e Shorts (SS)',
    'Camisas de Time',
    'Moda Infantil',
    'Moda Feminina',
    'Outros'
  ];

  const sortedSubcategories = useMemo(() => 
    displayOrder.filter(sub => groupedProducts[sub] && groupedProducts[sub].length > 0)
  , [groupedProducts]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto md:p-8 space-y-12">
        <SubcategoryNav subcategories={sortedSubcategories} />
        <div className="p-4 md:p-0">
            {sortedSubcategories.map(subCategory => {
                const sectionProducts = groupedProducts[subCategory];
                if (!sectionProducts || sectionProducts.length === 0) return null;

                const sectionId = subCategory.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

                return (
                <section key={subCategory} id={sectionId} className="pt-20 -mt-20">
                    <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{subCategory}</h2>
                    <ProductGrid products={sectionProducts} />
                </section>
                );
            })}
        </div>
    </div>
  );
}
