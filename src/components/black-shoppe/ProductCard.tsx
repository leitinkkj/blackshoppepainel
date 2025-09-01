import Image from "next/image";
import type { Product } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Star } from "lucide-react";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out will-change-transform hover:!opacity-100 group-hover/grid:opacity-70">
      <div className={cn(
        "relative rounded-lg border-neutral-800 glassmorphism p-4 transition-all duration-300 group-hover:scale-105 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary/20",
        product.isPromo && "border-primary/50"
      )}>
        {product.isPromo && (
          <>
            <Badge
              variant="destructive"
              className="absolute top-4 right-4 z-10 bg-primary text-primary-foreground animate-pulse-glow"
            >
              PROMO
            </Badge>
             <div className="absolute inset-0 rounded-lg animate-pulse-glow-border pointer-events-none"></div>
          </>
        )}

        <div className="relative mb-4 h-48 w-full overflow-hidden rounded-md">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={400}
            height={300}
            data-ai-hint={product.imageHint}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <h3 className="mb-2 text-lg font-bold text-gray-200 truncate">{product.name}</h3>
        <p className="mb-1 text-xs text-muted-foreground">{product.category}</p>
        
        <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={cn("fill-current", i < product.rating ? "text-primary" : "text-gray-600")} />
            ))}
        </div>

        <div className="flex items-end justify-between">
          <div>
            <p className="text-2xl font-bold text-primary neon-orange-text">${product.price.toFixed(2)}</p>
          </div>
          <Button className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">
            <ShoppingCart className="mr-2 h-4 w-4" />
            Buy
          </Button>
        </div>
      </div>
    </div>
  );
}
