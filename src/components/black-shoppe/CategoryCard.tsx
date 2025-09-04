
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
    const [firstLine, secondLine, thirdLine] = title.split(' ');

    return (
        <div className={cn(
            "relative rounded-2xl overflow-hidden p-8 flex items-end group transition-all duration-300 ease-in-out hover:scale-[1.02] hover:shadow-2xl",
            size === 'large' ? "aspect-square" : "aspect-video",
            bgColor
        )}>
            <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors"></div>
            
            <div className="relative z-10 text-white">
                <h3 className="font-headline font-light text-xl uppercase tracking-wider">{firstLine} <span className="font-bold">{secondLine}</span></h3>
                <p className="font-headline font-bold text-4xl md:text-5xl uppercase tracking-widest text-white/80 mb-4">{thirdLine}</p>
                <Button variant="outline" className="bg-white/10 border-white/20 text-white backdrop-blur-sm hover:bg-white hover:text-black font-bold group-hover:scale-105 transition-transform">
                    Browse
                    <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
            </div>
        </div>
    );
}
