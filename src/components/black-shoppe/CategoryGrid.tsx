
"use client";

import { CategoryCard } from "./CategoryCard";

type Category = {
    title: string;
    imageUrl: string;
    size: 'large' | 'small';
    bgColor: string;
};

type CategoryGridProps = {
    categories: Category[];
};

export function CategoryGrid({ categories }: CategoryGridProps) {
    const largeCategories = categories.filter(c => c.size === 'large');
    const smallCategories = categories.filter(c => c.size === 'small');

    return (
        <div className="px-4 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Coluna da Esquerda com Cards Grandes */}
                <div className="lg:col-span-1 space-y-6">
                    {largeCategories.map((category, index) => (
                        <CategoryCard key={`large-${index}`} {...category} />
                    ))}
                </div>

                {/* Coluna da Direita com Cards Pequenos */}
                <div className="md:col-span-1 lg:col-span-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {smallCategories.map((category, index) => (
                            <CategoryCard key={`small-${index}`} {...category} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
