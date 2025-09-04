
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
        <div className="px-4 md:px-8 space-y-6">
            {/* Linha com cards grandes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {largeCategories.map((category, index) => (
                    <CategoryCard key={`large-${index}`} {...category} />
                ))}
            </div>

            {/* Linha com cards pequenos */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {smallCategories.map((category, index) => (
                    <CategoryCard key={`small-${index}`} {...category} />
                ))}
            </div>
        </div>
    );
}
