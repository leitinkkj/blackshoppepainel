
import Image from "next/image";
import type { Supplier } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type SupplierCardProps = {
  supplier: Supplier;
  index: number;
};

export function SupplierCard({ supplier, index }: SupplierCardProps) {
  return (
    <div 
      className="group relative overflow-hidden rounded-lg transition-all duration-300 ease-in-out animate-fade-in-up w-72 flex-shrink-0"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div 
        className={cn(
          "relative rounded-lg border border-white/10 bg-card p-6 transition-all duration-300 flex flex-col items-center text-center h-full",
          "group-hover:scale-105 group-hover:-translate-y-1 group-hover:shadow-2xl group-hover:shadow-primary/20",
          "focus-within:border-primary/50 focus-within:shadow-2xl focus-within:shadow-primary/20"
        )}
      >
        <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-full border-2 border-primary/50">
          <Image
            src={supplier.logoUrl}
            alt={`${supplier.name} logo`}
            fill
            sizes="96px"
            className="h-full w-full object-cover"
          />
        </div>

        <h3 className="mb-2 font-headline text-xl font-medium text-foreground truncate">{supplier.name}</h3>
        <p className="mb-4 text-sm text-muted-foreground flex-grow">{supplier.description}</p>
        
        <div className="flex items-center gap-1 text-amber-400 mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`w-4 h-4 ${i < Math.round(supplier.rating) ? 'fill-current' : ''}`} />
          ))}
          <span className="ml-2 text-xs text-muted-foreground">({supplier.rating})</span>
        </div>
        
        <Button 
            className="font-bold w-full bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow"
        >
            Ver Fornecedor
        </Button>
      </div>
    </div>
  );
}
