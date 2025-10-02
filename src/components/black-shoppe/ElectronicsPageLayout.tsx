
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts } from '@/lib/placeholder-data';
import React from 'react';

const productSections = [
  { title: "Redmi Xiaomi", category: "Redmi Xiaomi" },
  { title: "Honor", category: "Honor" },
  { title: "Motorola", category: "Motorola" },
  { title: "Robôs Xiaomi", category: "Robos Xiomi" },
  { title: "Linha OPPO", category: "Linha Oppo" },
  { title: "Caixas de Som", category: "Caixas de Som" },
  { title: "Video Games", category: "Video Games" },
  { title: "Apple Watches", category: "Apple watchs" },
  { title: "Tablets Samsung", category: "Tablets Samsung" },
  { title: "Tablets Xiaomi", category: "Tabletes xiomi" },
  { title: "iPad", category: "Ipad" },
  { title: "iPhones Lacrados", category: "Iphones lacrados" },
  { title: "Samsungs", category: "Samsungs" },
  { title: "Realme", category: "Realms" },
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
