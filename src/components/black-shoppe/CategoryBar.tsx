
"use client"

import { niches, iconMap } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "../ui/button";

export function CategoryBar() {
    const pathname = usePathname();
    const [isExpanded, setIsExpanded] = useState(false);
    
    const visibleNiches = isExpanded ? niches : niches.slice(0, 7);

    const renderNiche = (niche: typeof niches[0]) => {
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
        <div className="relative w-full border-t border-white/10">
           <div className="flex flex-col items-center p-2">
                <div className={cn(
                    "grid gap-3 transition-all duration-500 ease-in-out overflow-hidden",
                    isExpanded 
                        ? "grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
                        : "grid-cols-4 md:grid-cols-5 lg:grid-cols-8"
                )}>
                    {visibleNiches.map(renderNiche)}
                    
                    {!isExpanded && niches.length > 7 && (
                         <Button 
                            variant="ghost"
                            onClick={() => setIsExpanded(true)}
                            className={cn(
                                "group flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-all duration-300",
                                "glassmorphism border-transparent hover:border-primary/50 hover:bg-card/90"
                            )}
                        >
                            <span className="font-headline text-sm font-medium text-muted-foreground transition-all duration-300 group-hover:text-foreground">Ver mais</span>
                            <ChevronDown className="w-5 h-5 text-primary/80 transition-all duration-300 group-hover:text-primary" />
                        </Button>
                    )}
                </div>

                {isExpanded && (
                    <Button 
                        variant="ghost" 
                        onClick={() => setIsExpanded(false)} 
                        className="mt-2"
                    >
                       <span className="font-headline text-sm font-medium text-muted-foreground transition-all duration-300 group-hover:text-foreground">Ver menos</span>
                       <ChevronDown className="w-5 h-5 text-primary/80 transform rotate-180 transition-all duration-300" />
                    </Button>
                )}
            </div>
        </div>
    )
}
