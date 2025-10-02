
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts } from '@/lib/placeholder-data';
import React from 'react';

const productSections = [
  { title: "Celulares Xiaomi", category: "Celulares Xiaomi" },
  { title: "Celulares Honor", category: "Celulares Honor" },
  { title: "Celulares Motorola", category: "Celulares Motorola" },
  { title: "Celulares OPPO", category: "Celulares OPPO" },
  { title: "Celulares Samsung", category: "Celulares Samsung" },
  { title: "Celulares Realme", category: "Celulares Realme" },
  { title: "iPhones", category: "iPhones" },
  { title: "iPads", category: "iPads" },
  { title: "MacBooks", category: "MacBooks" },
  { title: "Apple Watches", category: "Apple Watches" },
  { title: "Tablets Samsung", category: "Tablets Samsung" },
  { title: "Tablets Xiaomi", category: "Tablets Xiaomi" },
  { title: "Robôs Aspiradores", category: "Robôs Aspiradores" },
  { title: "Caixas de Som", category: "Caixas de Som" },
  { title: "Video Games", category: "Video Games" },
  { title: "Patinetes Elétricos", category: "Patinetes Elétricos" },
];

export function ElectronicsPageLayout() {
  return (
    <div className="w-full max-w-screen-2xl mx-auto p-4 md:p-8 space-y-12">
      {productSections.map(section => {
        const sectionProducts = allProducts.filter(p => p.category === section.category);
        if (sectionProducts.length === 0) return null;

        return (
          <section key={section.title}>
            <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{section.title}</h2>
            <ProductGrid products={sectionProducts} />
          </section>
        );
      })}
    </div>
  );
}

    