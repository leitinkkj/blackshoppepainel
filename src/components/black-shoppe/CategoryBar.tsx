
"use client"

import { niches, iconMap } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { ChevronDown } from "lucide-react";

export function CategoryBar() {
    const pathname = usePathname();

    const renderNiche = (niche: typeof niches[0]) => {
      const Icon = iconMap[niche.iconName];
      const isActive = pathname === `/nicho/${niche.slug}`;
      return (
        <Link href={`/nicho/${niche.slug}`} key={niche.slug} passHref>
          <div className={cn(
            "group relative flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-all duration-300 flex-shrink-0",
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
        <div className="relative w-full border-t border-white/10 p-2 group/bar">
           <div className="relative flex w-full overflow-hidden">
                <div className="flex animate-marquee group-hover/bar:[animation-play-state:paused]">
                     {[...niches, ...niches].map((niche, index) => (
                        <div key={`${niche.slug}-${index}`} className="mx-2">
                            {renderNiche(niche)}
                        </div>
                    ))}
                </div>
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-r from-background via-transparent to-background" />
           </div>
           <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2">
                <ChevronDown className="w-5 h-5 text-muted-foreground/50" />
           </div>
        </div>
    )
}
