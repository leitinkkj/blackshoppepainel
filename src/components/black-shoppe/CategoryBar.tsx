
"use client"

import { niches, iconMap } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from 'next/navigation';
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export function CategoryBar() {
    const pathname = usePathname();
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [isExpanded, setIsExpanded] = useState(false);

    const initialNiches = niches.slice(0, 7);
    const extraNiches = niches.slice(7);

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!scrollContainerRef.current) return;
        setIsDragging(true);
        setStartX(e.pageX - scrollContainerRef.current.offsetLeft);
        setScrollLeft(scrollContainerRef.current.scrollLeft);
        scrollContainerRef.current.style.cursor = 'grabbing';
        scrollContainerRef.current.style.userSelect = 'none';
    };

    const handleMouseLeaveOrUp = () => {
        if (!scrollContainerRef.current) return;
        setIsDragging(false);
        scrollContainerRef.current.style.cursor = 'grab';
        scrollContainerRef.current.style.removeProperty('user-select');
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !scrollContainerRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollContainerRef.current.offsetLeft;
        const walk = (x - startX) * 1.5; // Multiplier for faster scrolling
        scrollContainerRef.current.scrollLeft = scrollLeft - walk;
    };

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
            <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
                <div className="flex items-center justify-center">
                    <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                    <div 
                        ref={scrollContainerRef}
                        className="w-full overflow-x-auto scrollbar-hide cursor-grab flex-1"
                        onMouseDown={handleMouseDown}
                        onMouseLeave={handleMouseLeaveOrUp}
                        onMouseUp={handleMouseLeaveOrUp}
                        onMouseMove={handleMouseMove}
                    >
                        <nav className="flex items-center justify-start p-2 gap-3 whitespace-nowrap">
                            {initialNiches.map(renderNiche)}
                        </nav>
                    </div>
                    {extraNiches.length > 0 && (
                        <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="sm" className="px-3 mr-2 z-10">
                                <span className="text-xs">Ver mais</span>
                                <ChevronDown className={cn("w-4 h-4 ml-1 transition-transform", isExpanded && "rotate-180")} />
                            </Button>
                        </CollapsibleTrigger>
                    )}
                    <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
                </div>
                <CollapsibleContent>
                    <nav className="flex flex-wrap items-center justify-start p-2 pt-0 gap-3 whitespace-nowrap animate-accordion-down">
                        {extraNiches.map(renderNiche)}
                    </nav>
                </CollapsibleContent>
            </Collapsible>
        </div>
    )
}
