
'use client';

import * as React from 'react';
import { niches, products } from '@/lib/placeholder-data';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../ui/scroll-area';

// Agrupa produtos por categoria para encontrar subcategorias
const productsByCategory = products.reduce((acc, product) => {
  if (!acc[product.category]) {
    acc[product.category] = [];
  }
  acc[product.category].push(product);
  return acc;
}, {} as Record<string, typeof products>);

const allSubcategories = Object.keys(productsByCategory);

// Mapeia nichos para suas subcategorias
const nicheSubcategoryMap = niches.reduce((acc, niche) => {
  acc[niche.slug] = allSubcategories.filter(sub => 
    sub.toLowerCase().includes(niche.name.toLowerCase()) || 
    (niche.slug === 'street-wear' && ['Blusas/Moletons', 'Camisas/Polos', 'Calças/Bermudas/Shorts', 'Cuecas', 'Meias', 'Calças/Shorts/Cuecas', 'Camisas', 'Camisas de Time', 'Moda Infantil', 'Área Feminina'].includes(sub))
  );
  return acc;
}, {} as Record<string, string[]>);


type CategoryFilterProps = {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
};

export function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  const defaultOpen = niches.find(n => nicheSubcategoryMap[n.slug]?.includes(selectedCategory))?.slug;

  return (
    <div className="w-full glassmorphism rounded-xl border border-white/10 p-4">
      <h3 className="font-headline text-xl font-bold text-white mb-4 px-2">Categorias</h3>
      <ScrollArea className="h-auto max-h-[70vh] pr-3">
        <div className="space-y-1">
          <Button
            variant={selectedCategory === 'all' ? 'default' : 'ghost'}
            onClick={() => onCategoryChange('all')}
            className={cn(
              "w-full justify-start text-base font-semibold",
              selectedCategory === 'all' && 'neon-orange-box-shadow'
            )}
          >
            Todos os Produtos
          </Button>

          <Accordion type="single" collapsible defaultValue={defaultOpen} className="w-full">
            {niches.map((niche) => {
              const subcategories = nicheSubcategoryMap[niche.slug] || [];
              if (subcategories.length === 0) {
                return (
                  <Button
                    key={niche.slug}
                    variant={selectedCategory === niche.slug ? 'default' : 'ghost'}
                    onClick={() => onCategoryChange(niche.slug)}
                    className={cn("w-full justify-start font-semibold", selectedCategory === niche.slug && "neon-orange-box-shadow")}
                  >
                    {niche.name}
                  </Button>
                );
              }
              return (
                <AccordionItem value={niche.slug} key={niche.slug} className="border-b-0">
                  <AccordionTrigger
                    onClick={() => onCategoryChange(niche.slug)}
                    className={cn(
                      "py-2 px-2 font-semibold text-base rounded-lg hover:no-underline hover:bg-white/5",
                      selectedCategory === niche.slug && "bg-primary/10 text-primary"
                    )}
                  >
                    {niche.name}
                  </AccordionTrigger>
                  <AccordionContent className="pl-4 pt-2">
                    <div className="space-y-1">
                      {subcategories.map(sub => (
                        <Button
                          key={sub}
                          variant={selectedCategory === sub ? 'secondary' : 'ghost'}
                          size="sm"
                          onClick={() => onCategoryChange(sub)}
                          className="w-full justify-start font-normal text-sm h-auto py-1.5"
                        >
                          {sub}
                        </Button>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </ScrollArea>
    </div>
  );
}
