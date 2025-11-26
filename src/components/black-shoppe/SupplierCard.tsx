
import Image from 'next/image';
import { Button } from '../ui/button';
import { Star, ThumbsUp, Users, Package } from 'lucide-react';
import { ProductGrid } from './ProductGrid';

export function SupplierCard({ supplier }: { supplier: any }) {
  const { name, logoUrl, rating, description, likes, followers, productCount, products } = supplier;

  return (
    <div className="glassmorphism rounded-2xl border border-white/10 overflow-hidden group flex flex-col h-full">
        {/* Header */}
        <div className="p-5 flex flex-col items-center text-center bg-card/50">
            <Image 
                src={logoUrl} 
                alt={`${name} logo`} 
                width={80} 
                height={80} 
                className="rounded-full border-4 border-primary/50 mb-4 shadow-lg"
            />
            <h3 className="font-headline text-2xl font-bold text-white soft-glow">{name}</h3>
            <p className="text-sm text-muted-foreground mt-1 px-4">{description}</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 border-y border-white/10">
             <div className="text-center p-3 border-r border-white/10">
                <Star className="w-5 h-5 text-amber-400 mx-auto mb-1" />
                <span className="font-bold text-lg text-white">{rating.toFixed(1)}</span>
                <p className="text-xs text-muted-foreground">Nota</p>
            </div>
            <div className="text-center p-3 border-r border-white/10">
                <ThumbsUp className="w-5 h-5 text-primary mx-auto mb-1" />
                <span className="font-bold text-lg text-white">{(likes / 1000).toFixed(1)}k</span>
                <p className="text-xs text-muted-foreground">Likes</p>
            </div>
            <div className="text-center p-3 border-r border-white/10">
                <Users className="w-5 h-5 text-primary mx-auto mb-1" />
                <span className="font-bold text-lg text-white">{(followers / 1000).toFixed(1)}k</span>
                <p className="text-xs text-muted-foreground">Seguidores</p>
            </div>
             <div className="text-center p-3">
                <Package className="w-5 h-5 text-primary mx-auto mb-1" />
                <span className="font-bold text-lg text-white">{productCount}</span>
                <p className="text-xs text-muted-foreground">Produtos</p>
            </div>
        </div>
        
        {/* Products */}
        <div className="p-5 flex-grow">
            <h4 className="font-bold text-lg text-white mb-4 text-center">Produtos em Destaque</h4>
            <div className="px-2">
                <ProductGrid products={products.slice(0, 2)} />
            </div>
        </div>

        {/* Actions */}
        <div className="p-5 mt-auto">
            <Button className="w-full font-bold">Ver Loja do Fornecedor</Button>
        </div>
    </div>
  );
}

