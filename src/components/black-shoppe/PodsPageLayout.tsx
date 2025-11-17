
'use client';

import { ProductGrid } from '@/components/black-shoppe/ProductGrid';
import { products as allProducts, Product } from '@/lib/placeholder-data';
import React, { useMemo } from 'react';
import { SubcategoryNav } from './SubcategoryNav';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import Image from 'next/image';
import { Button } from '../ui/button';

// Função para agrupar produtos por marca (extraída da categoria)
const groupProductsByBrand = (products: Product[]) => {
  return products.reduce((acc, product) => {
    // Ex: "Pods Ignite" -> "Ignite"
    const brand = product.category.replace('Pods ', '');
    if (!acc[brand]) {
      acc[brand] = [];
    }
    acc[brand].push(product);
    return acc;
  }, {} as Record<string, Product[]>);
};

const FeaturedPodCard = ({ product }: { product: Product }) => (
    <a href={product.redirectUrl} target="_blank" rel="noopener noreferrer">
        <Card className="group relative overflow-hidden glassmorphism border-2 border-primary/50 animate-neon-breath hover:scale-105 transition-transform duration-300">
            <CardHeader className="p-0">
                <div className="relative aspect-[4/3]">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    fill
                    className="object-contain"
                />
                </div>
            </CardHeader>
            <CardContent className="p-4 text-center">
                <CardTitle className="text-lg font-headline text-primary soft-glow">{product.name}</CardTitle>
                <p className="text-2xl font-bold text-white mt-2">R$ {product.price.toFixed(2)}</p>
                <Button className="mt-4 w-full font-bold">Ver Oferta</Button>
            </CardContent>
        </Card>
    </a>
);

export function PodsPageLayout() {
  const podsProducts = useMemo(() => allProducts.filter(p => 
    p.category.startsWith('Pods ')
  ), []);
  
  const groupedProducts = useMemo(() => groupProductsByBrand(podsProducts), [podsProducts]);
  
  const featuredProductNames = [
    'TEQUILA VAPE 15K',
    'YOOZ 25K POD + CELULAR UNICO!!',
    'AIRMEZ 40K (POD + FONE BLUETHOO)'
  ];

  const featuredProducts = useMemo(() => 
    podsProducts.filter(p => featuredProductNames.includes(p.name))
  , [podsProducts]);

  // Ordem de exibição desejada para as marcas
  const displayOrder = [
    'Ignite', 'Elf Bar', 'Lost Mary', 'Oxbar', 'Waka', 'Luffbar', 'Rabbebeats',
    'Nikbar', 'Privbar', 'Frosty', 'Tequila', 'Fuka', 'Airmez', 'Lamborguini',
    'Murken', 'Black Sheep', 'Yooz', 'Lucky Wolf', 'Vape Storm', 'Juice King'
  ];

  const sortedBrands = useMemo(() => 
    displayOrder.filter(brand => groupedProducts[brand] && groupedProducts[brand].length > 0)
  , [groupedProducts]);

  return (
    <div className="w-full max-w-screen-2xl mx-auto md:p-8 space-y-12">
        <section id="destaques" className="pt-8 md:pt-0">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-center text-white soft-glow mb-8">OFERTAS EM DESTAQUE</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-4 md:px-0">
                {featuredProducts.map(product => (
                    <FeaturedPodCard key={product.id} product={product} />
                ))}
            </div>
        </section>

        <SubcategoryNav subcategories={sortedBrands} />
        <div className="p-4 md:p-0">
            {sortedBrands.map(brand => {
                const sectionProducts = groupedProducts[brand];
                if (!sectionProducts || sectionProducts.length === 0) return null;

                const sectionId = brand.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

                return (
                <section key={brand} id={sectionId} className="pt-20 -mt-20">
                    <h2 className="text-2xl md:text-3xl font-headline font-bold text-white soft-glow mb-6">{brand}</h2>
                    <ProductGrid products={sectionProducts} />
                </section>
                );
            })}
        </div>
    </div>
  );
}

    