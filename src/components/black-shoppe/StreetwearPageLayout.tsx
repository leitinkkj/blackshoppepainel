
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts } from '@/lib/placeholder-data';
import React from 'react';

const productSections = [
  { title: "Blusas e Moletons (Novo Fornecedor)", category: "Blusas/Moletons" },
  { title: "Camisas e Polos (Novo Fornecedor)", category: "Camisas/Polos" },
  { title: "Calças, Bermudas e Shorts (Novo Fornecedor)", category: "Calças/Bermudas/Shorts" },
  { title: "Cuecas (Novo Fornecedor)", category: "Cuecas" },
  { title: "Meias (Novo Fornecedor)", category: "Meias" },
  { title: "Calças, Shorts e Cuecas", category: "Calças/Shorts/Cuecas" },
  { title: "Camisas", category: "Camisas" },
  { title: "Camisas de Time", category: "Camisas de Time" },
  { title: "Moda Infantil", category: "Moda Infantil" },
  { title: "Área Feminina", category: "Área Feminina" },
];

export function StreetwearPageLayout() {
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

    