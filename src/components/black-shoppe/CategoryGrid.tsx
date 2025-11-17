
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

type Category = {
    title: string;
    slug: string;
    imageUrl: string;
    size: 'large' | 'small';
}

const CategoryCard = ({ category }: { category: Category }) => {
    const isLarge = category.size === 'large';
    return (
        <Link 
            href={`/nicho/${category.slug}`}
            className={cn(
                "relative group rounded-2xl overflow-hidden glassmorphism border border-white/10 transition-all duration-300 hover:border-primary/50 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20",
                isLarge ? "col-span-1 md:col-span-2 aspect-[2/1]" : "col-span-1 aspect-square"
            )}
        >
            <Image
                src={category.imageUrl}
                alt={category.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/50 transition-colors group-hover:bg-black/40" />
            <div className="absolute bottom-0 left-0 p-4 md:p-6">
                <h3 className="text-xl md:text-2xl font-headline font-bold text-white soft-glow">{category.title}</h3>
            </div>
        </Link>
    )
}


export function CategoryGrid({ categories }: { categories: Category[] }) {
    if (!categories || categories.length === 0) {
        return null;
    }
    return (
        <div className="w-full">
            <h2 
                className="relative inline-block text-5xl md:text-7xl font-headline font-bold text-white glitch-text uppercase mb-6"
                data-text="NICHOS"
            >
                NICHOS
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category) => (
                    <CategoryCard key={category.slug} category={category} />
                ))}
            </div>
        </div>
    )
}
