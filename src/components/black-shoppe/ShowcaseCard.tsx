
import Image from "next/image";
import type { Product } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

type ShowcaseCardProps = {
  product: Product & { currency?: string };
};

export function ShowcaseCard({ product }: ShowcaseCardProps) {
  const currencySymbol = product.currency === 'USD' ? 'US$' : 'R$';

  return (
    <div className={cn(
        "group relative overflow-hidden rounded-2xl w-80 h-96 flex-shrink-0 p-1",
        "transition-all duration-300 hover:scale-105",
        "animate-fade-in-up"
      )}
      style={{ animationDelay: `${product.id * 80}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/50 to-cyan-500/50 rounded-2xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300 animate-pulse group-hover:animate-none"></div>
      
      <div className="relative w-full h-full bg-card rounded-xl p-4 flex flex-col justify-between">
        <div className="relative w-full h-1/2 rounded-lg overflow-hidden mb-3">
           <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="320px"
            data-ai-hint={product.imageHint}
            className="object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent"></div>
        </div>
        
        <div className="flex-1 flex flex-col">
            <h3 className="font-headline text-lg font-bold text-foreground truncate">{product.name}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
                {product.category} de alta qualidade. Perfeito para o seu estilo.
            </p>
        </div>
        
        <div className="mt-auto">
             <p className="font-headline text-3xl font-bold text-primary neon-orange-text mb-3">
              {currencySymbol} {product.price.toFixed(2)}
            </p>
             <Button className="w-full font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow group-hover:animate-[pulse_1s_cubic-bezier(0.4,0,0.6,1)_infinite]">
                Ver mais
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
        </div>
      </div>
    </div>
  );
}
