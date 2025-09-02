
"use client"

import { niches, iconMap } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from 'next/navigation';

export function CategoryBar() {
    const pathname = usePathname();

    const renderNiche = (niche: typeof niches[0], index: number) => {
      const Icon = iconMap[niche.iconName];
      const isActive = pathname === `/nicho/${niche.slug}`;
      return (
        <Link href={`/nicho/${niche.slug}`} key={niche.slug} passHref>
          <div className={cn(
            "group relative flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all duration-300",
            "glassmorphism border-transparent hover:border-primary/50 hover:bg-card/90",
            isActive && "bg-primary/10 border-primary/50 shadow-[0_0_10px_hsl(var(--primary)/0.4)]"
          )}>
            <Icon className={cn(
              "w-5 h-5 text-primary/80 transition-all duration-300 group-hover:text-primary group-hover:soft-glow",
              isActive && "text-primary soft-glow"
            )} />
            <span className={cn(
              "font-headline text-sm font-medium text-muted-foreground transition-all duration-300 group-hover:text-foreground",
              isActive && "text-foreground"
            )}>{niche.name}</span>
          </div>
        </Link>
      );
    };

    return (
        <div className="relative w-full border-t border-white/10 overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
            
            <div className="relative flex w-max animate-marquee hover:animate-pause">
                <nav className="flex items-center justify-start p-2 gap-3 whitespace-nowrap">
                    {niches.map(renderNiche)}
                </nav>
                {/* Duplicate for seamless loop */}
                <nav className="flex items-center justify-start p-2 gap-3 whitespace-nowrap" aria-hidden="true">
                    {niches.map(renderNiche)}
                </nav>
            </div>
            
            <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
        </div>
    )
}
