
"use client"

import { niches, iconMap } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { ChevronDown, ChevronUp } from "lucide-react";
import React from "react";

export function CategoryBar() {
    const pathname = usePathname();
    const [isExpanded, setIsExpanded] = React.useState(false);

    const renderNiche = (niche: typeof niches[0], index: number, isMarquee: boolean = false) => {
      const Icon = iconMap[niche.iconName];
      const isActive = pathname === `/nicho/${niche.slug}`;
      return (
        <Link href={`/nicho/${niche.slug}`} key={`${niche.slug}-${index}`} passHref>
          <div className={cn(
            "group relative flex items-center gap-3 px-4 py-1.5 rounded-lg cursor-pointer transition-all duration-300 flex-shrink-0",
            "glassmorphism border-transparent hover:border-primary/50 hover:bg-card/90",
            isActive && "bg-primary/10 border-primary/50 shadow-[0_0_10px_hsl(var(--primary)/0.4)]",
            isMarquee && "mx-2"
          )}>
            <Icon className={cn(
              "w-5 h-5 text-primary/80 transition-all duration-300 group-hover:text-primary group-hover:soft-glow",
              isActive ? "text-primary soft-glow" : "soft-glow"
            )} />
            <span className={cn(
              "font-headline text-sm font-medium text-muted-foreground transition-all duration-300 group-hover:text-foreground whitespace-nowrap",
              isActive ? "text-foreground soft-glow" : "soft-glow" 
            )}>{niche.name}</span>
          </div>
        </Link>
      );
    };

    return (
        <div className="relative w-full border-t border-white/10 group/bar">
          <div className={cn(
            "transition-all duration-500 ease-in-out",
            isExpanded ? "max-h-96" : "max-h-12 overflow-hidden"
          )}>
            {isExpanded ? (
               <div className="p-4 bg-background/50">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-3">
                        {niches.map((niche, index) => renderNiche(niche, index))}
                    </div>
                </div>
            ) : (
                <div className="relative flex w-full h-12 items-center">
                    <div className="absolute inset-0 flex items-center animate-marquee group-hover/bar:[animation-play-state:paused]">
                        {[...niches, ...niches].map((niche, index) => renderNiche(niche, index, true))}
                    </div>
                    <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-background via-transparent to-background" />
                </div>
            )}
          </div>
           <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-10">
                <button 
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="p-1 rounded-full bg-background/80 backdrop-blur-sm hover:bg-primary/20 transition-colors border border-transparent hover:border-primary/50"
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-muted-foreground/80 group-hover/bar:text-primary" />}
                </button>
           </div>
        </div>
    )
}
