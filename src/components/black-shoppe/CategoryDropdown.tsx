
"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PanelLeft, Home } from "lucide-react";
import { niches, iconMap } from "@/lib/placeholder-data";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { Separator } from "../ui/separator";

function CategoryList() {
  return (
    <>
      <DropdownMenuItem
        asChild
        className="group/item font-headline text-lg p-3 focus:bg-primary/10 focus:text-primary-foreground cursor-pointer"
      >
        <Link href="/" passHref>
          <Home className="w-5 h-5 mr-4 text-primary transition-all soft-glow group-hover/item:scale-110 group-focus/item:scale-110" />
          <span className="flex-1">Início</span>
        </Link>
      </DropdownMenuItem>
      <Separator className="my-1 bg-white/10" />
      {niches.map((niche) => {
        const Icon = iconMap[niche.iconName];
        return (
          <DropdownMenuItem
            key={niche.name}
            asChild
            className="group/item font-headline text-lg p-3 focus:bg-primary/10 focus:text-primary-foreground cursor-pointer"
          >
            <Link href={`/nicho/${niche.slug}`} passHref>
              <>
                <Icon className="w-5 h-5 mr-4 text-primary transition-all soft-glow group-hover/item:scale-110 group-focus/item:scale-110" />
                <span className="flex-1">{niche.name}</span>
                {niche.isHot && <Badge className="bg-primary/80 neon-orange-box-shadow animate-pulse">🔥 em alta</Badge>}
                {niche.isPromo && <Badge variant="secondary" className="bg-green-500/20 text-green-400 border border-green-500/30">⚡ promoção</Badge>}
              </>
            </Link>
          </DropdownMenuItem>
        );
      })}
    </>
  )
}

export function CategoryDropdown() {
  const isMobile = useIsMobile();

  const triggerButton = (
    <Button variant="ghost" size="icon" className="h-8 w-8">
      <PanelLeft />
      <span className="sr-only">Toggle Categories</span>
    </Button>
  );

  if (isMobile) {
    return (
      <Sheet>
        <SheetTrigger asChild>{triggerButton}</SheetTrigger>
        <SheetContent side="left" className="w-full h-full flex flex-col glassmorphism p-0">
          <SheetHeader className="p-4 border-b border-white/10">
            <SheetTitle className="font-headline text-2xl text-center text-primary soft-glow">Categorias</SheetTitle>
          </SheetHeader>
          <ScrollArea className="flex-1">
             <div className="flex flex-col gap-2 p-4">
                <CategoryList />
             </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        {triggerButton}
      </DropdownMenuTrigger>
      <DropdownMenuContent 
        className={cn(
          "w-80 mt-2 rounded-2xl border-white/10 shadow-2xl shadow-black/50 p-0",
          "glassmorphism",
          "data-[side=top]:animate-slide-down-and-fade",
          "data-[side=right]:animate-slide-left-and-fade",
          "data-[side=bottom]:animate-slide-up-and-fade",
          "data-[side=left]:animate-slide-right-and-fade"
        )}
      >
        <ScrollArea className="h-[400px] p-1">
          <div className="flex flex-col gap-1">
            <CategoryList />
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
