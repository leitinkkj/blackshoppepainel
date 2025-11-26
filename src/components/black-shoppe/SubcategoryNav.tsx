
'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

type SubcategoryNavProps = {
  subcategories: string[];
};

export function SubcategoryNav({ subcategories }: SubcategoryNavProps) {
    const [activeSubcategory, setActiveSubcategory] = React.useState('');

    React.useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSubcategory(entry.target.id);
                    }
                });
            },
            { rootMargin: '-40% 0px -60% 0px' } // Ativa quando o elemento está no meio da tela
        );

        const sections = document.querySelectorAll('section[id]');
        sections.forEach((section) => observer.observe(section));

        return () => {
            sections.forEach((section) => observer.unobserve(section));
        };
    }, [subcategories]);
    
  if (!subcategories || subcategories.length === 0) {
    return null;
  }

  const createSlug = (text: string) => text.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');

  return (
    <div className="sticky top-16 z-40 bg-background/80 backdrop-blur-md border-b border-border -mx-px">
        <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-2 p-3 px-4">
                {subcategories.map((sub) => {
                    const slug = createSlug(sub);
                    return (
                        <a key={sub} href={`#${slug}`}>
                             <Button
                                variant={activeSubcategory === slug ? "default" : "outline"}
                                className={cn(
                                    "transition-all duration-200",
                                    activeSubcategory === slug && "neon-orange-box-shadow"
                                )}
                            >
                                {sub}
                            </Button>
                        </a>
                    );
                })}
            </div>
            <ScrollBar orientation="horizontal" className="invisible" />
        </ScrollArea>
    </div>
  );
}
