
import Image from "next/image";
import type { Product } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product & { currency?: string };
  variant?: 'default' | 'compact';
};

export function ProductCard({ product, variant = 'default' }: ProductCardProps) {
  const currencySymbol = product.currency === 'USD' ? 'US$' : 'R$';
  const isCompact = variant === 'compact';

  if (isCompact) {
    return (
      <div className={cn("group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out w-48 flex-shrink-0",
        "hover:scale-105 hover:-translate-y-1"
      )}>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-white/10">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="200px"
            data-ai-hint={product.imageHint}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 p-3 w-full">
            <h3 className="font-headline text-base font-medium text-white truncate soft-glow">{product.name}</h3>
            <p className={cn(
              "font-headline text-xl font-bold",
              product.currency === 'USD' ? "text-cyan-400" : "text-primary neon-orange-text"
            )}>
              {currencySymbol} {product.price.toFixed(2)}
            </p>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out animate-fade-in-up w-72 flex-shrink-0">
      <div 
        className={cn(
          "relative rounded-lg border border-white/10 bg-card p-4 transition-all duration-300 h-full flex flex-col",
          "group-hover:scale-105 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-primary/20",
          "focus-within:border-primary/50 focus-within:shadow-2xl focus-within:shadow-primary/20"
        )}
        style={{ animationDelay: `${product.id * 50}ms` }}
      >
        <div className="absolute top-2 right-2 z-10">
          <Button variant="ghost" size="icon" className="rounded-full w-8 h-8 group/icon">
            <Heart className="h-4 w-4 text-muted-foreground transition-colors group-hover/icon:text-primary group-hover/icon:fill-primary" />
          </Button>
        </div>

        {product.isPromo && (
          <Badge
            variant="destructive"
            className="absolute top-4 left-4 z-10 bg-primary text-primary-foreground font-bold uppercase tracking-wider shadow-[0_0_8px_hsl(var(--primary))]"
          >
            Promo
          </Badge>
        )}

        <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-md">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={product.imageHint}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
        
        <div className="flex flex-col flex-grow">
          <p className="mb-1 text-xs text-muted-foreground">{product.category}</p>
          <h3 className="mb-2 font-headline text-lg font-medium text-foreground truncate flex-grow">{product.name}</h3>
        </div>
        
        <div className="flex items-end justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground">a partir de</span>
            <p className={cn(
              "font-headline text-3xl font-bold",
              product.currency === 'USD' ? "text-cyan-400" : "text-primary neon-orange-text"
            )}>
              {currencySymbol} {product.price.toFixed(2)}
            </p>
          </div>
          <Button 
            className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow"
          >
            Ver Produtos
          </Button>
        </div>
      </div>
    </div>
  );
}
