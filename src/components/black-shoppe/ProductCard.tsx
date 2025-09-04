
import Image from "next/image";
import type { Product } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product & { currency?: string };
  className?: string;
  variant?: 'default' | 'compact';
};

export function ProductCard({ product, className, variant = 'default' }: ProductCardProps) {
  const currencySymbol = product.currency === 'USD' ? 'US$' : 'R$';
  const isCompact = variant === 'compact';

  if (isCompact) {
    return (
       <div className={cn(
        "group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out w-48",
        "bg-card/60 border border-transparent hover:border-primary/30 hover:shadow-lg",
        className
      )}>
        <div className="relative mb-2 aspect-square w-full overflow-hidden rounded-md">
            <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="192px"
                data-ai-hint={product.imageHint}
                className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
        </div>
        <div className="p-2">
            <h3 className="font-headline text-sm font-bold text-foreground truncate">{product.name}</h3>
            <p className="text-xs text-muted-foreground">{product.category}</p>
            <p className="font-bold text-primary text-sm mt-1">{currencySymbol} {product.price.toFixed(2)}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={cn(
      "group relative overflow-hidden rounded-2xl transition-all duration-300 ease-in-out animate-fade-in-up",
      "bg-card/60 backdrop-blur-sm border border-white/10 w-full",
      "hover:scale-[1.03] hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/10",
      className
      )}
      style={{ animationDelay: `${product.id * 50}ms` }}
    >
      <div className="p-4 flex flex-col h-full">
        <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-lg">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            data-ai-hint={product.imageHint}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
           <Button variant="ghost" size="icon" className="absolute top-2 right-2 z-10 rounded-full bg-black/30 hover:bg-black/50 text-white">
            <MoreHorizontal className="h-5 w-5" />
          </Button>
        </div>
        
        <div className="flex flex-col flex-grow">
          <h3 className="mb-2 font-headline text-lg font-bold text-foreground truncate flex-grow">{product.name}</h3>
          
          <div className="flex items-center gap-2 mb-3">
             <div className="flex -space-x-2 overflow-hidden">
                <Image className="inline-block h-6 w-6 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/avatar1/40/40" alt="User" width={24} height={24} />
                <Image className="inline-block h-6 w-6 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/avatar2/40/40" alt="User" width={24} height={24} />
                <Image className="inline-block h-6 w-6 rounded-full ring-2 ring-background" src="https://picsum.photos/seed/avatar3/40/40" alt="User" width={24} height={24} />
            </div>
             <span className="text-xs text-muted-foreground">{product.rating}+ Pessoas Compraram</span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
             <div>
                <p className="text-muted-foreground">Última Oferta</p>
                <p className="font-bold text-foreground">{currencySymbol} {(product.price * 0.9).toFixed(2)}</p>
            </div>
             <div className="text-right">
                <p className="text-muted-foreground">Preço Atual</p>
                <p className="font-bold text-primary neon-orange-text">{currencySymbol} {product.price.toFixed(2)}</p>
            </div>
          </div>

        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            className="w-full font-bold bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow"
          >
            Comprar
          </Button>
           <Button 
            variant="outline"
            className="w-full font-bold bg-transparent border-input hover:bg-accent/50 hover:text-accent-foreground"
          >
            Histórico
          </Button>
        </div>
      </div>
    </div>
  );
}
