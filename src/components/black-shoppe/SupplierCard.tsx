
import Image from "next/image";
import type { Supplier, Product } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Heart, Users, Package } from "lucide-react";
import { cn } from "@/lib/utils";
import { ProductCarousel } from "./ProductCarousel";

type SupplierCardProps = {
  supplier: Supplier & { products: Product[] };
  index: number;
};

const Stat = ({ icon: Icon, value, label }: { icon: React.ElementType, value: string | number, label: string }) => (
    <div className="flex flex-col items-center gap-1 text-center">
        <Icon className="w-6 h-6 text-primary neon-orange-text drop-shadow-[0_0_8px_hsl(var(--primary)/0.6)]"/>
        <span className="font-bold text-lg text-white">{value}</span>
        <span className="text-xs text-muted-foreground uppercase tracking-wider">{label}</span>
    </div>
);

export function SupplierCard({ supplier, index }: SupplierCardProps) {
  return (
    <div 
      className="group/supplier relative overflow-hidden rounded-2xl transition-all duration-300 ease-in-out animate-fade-in-up w-[90vw] max-w-4xl flex-shrink-0"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div 
        className={cn(
          "relative rounded-2xl border border-white/10 bg-card/70 backdrop-blur-sm p-6 transition-all duration-300 flex flex-col items-center text-center h-full",
          "group-hover/supplier:border-primary/30 group-hover/supplier:shadow-2xl group-hover/supplier:shadow-primary/10"
        )}
      >
        <div className="w-full flex flex-col md:flex-row items-center text-center md:text-left gap-6 md:gap-8">
            <div className="relative flex-shrink-0 mb-4 md:mb-0">
                <div className="relative h-32 w-32 overflow-hidden rounded-full border-2 border-primary/50 group-hover/supplier:border-primary transition-all duration-300 group-hover/supplier:scale-105 shadow-[0_0_15px_hsl(var(--primary)/0.5)]">
                    <Image
                        src={supplier.logoUrl}
                        alt={`${supplier.name} logo`}
                        fill
                        sizes="128px"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="flex-1">
                <h3 className="mb-2 font-headline text-3xl md:text-4xl font-bold text-white soft-glow">{supplier.name}</h3>
                <p className="mb-4 text-base text-muted-foreground max-w-md mx-auto md:mx-0">{supplier.description}</p>
                <div className="flex items-center justify-center md:justify-start gap-8 mb-6">
                    <Stat icon={Heart} value={supplier.likes} label="Curtidas" />
                    <Stat icon={Users} value={supplier.followers} label="Seguidores" />
                    <Stat icon={Package} value={supplier.productCount} label="Produtos" />
                </div>
                <Button 
                    className="font-bold w-full md:w-auto bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow"
                >
                    Ver Perfil do Fornecedor
                </Button>
            </div>
        </div>

        {supplier.products.length > 0 && (
          <div className="w-full mt-8 pt-6 border-t border-white/10">
              <h4 className="font-headline text-lg text-white soft-glow mb-4">Produtos em Destaque</h4>
              <ProductCarousel products={supplier.products} />
          </div>
        )}

      </div>
    </div>
  );
}
