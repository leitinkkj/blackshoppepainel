
"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type CategoryCardProps = {
    title: string;
    imageUrl: string;
    size: 'large' | 'small';
    bgColor: string;
};

export function CategoryCard({ title, imageUrl, size, bgColor }: CategoryCardProps) {
    return (
        <div className={cn(
            "relative rounded-2xl overflow-hidden group transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl cursor-pointer",
            size === 'large' ? "aspect-video" : "aspect-[21/9]", // Aspect ratio horizontal
            bgColor
        )}>
            <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            {/* Overlay gradiente para legibilidade do texto */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

            {/* Título da Categoria */}
            <div className="absolute bottom-0 left-0 p-4 w-full">
                <h3 className="font-headline text-lg md:text-xl font-bold text-white soft-glow truncate">
                    {title}
                </h3>
            </div>
        </div>
    );
}
