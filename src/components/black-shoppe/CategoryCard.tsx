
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
            size === 'large' ? "aspect-square" : "aspect-[4/3]",
            bgColor
        )}>
            <Image
                src={imageUrl}
                alt={title}
                fill
                className={cn(
                    "object-cover object-center group-hover:scale-105 transition-transform duration-500",
                    size === 'large' && "scale-125"
                )}
            />
        </div>
    );
}
