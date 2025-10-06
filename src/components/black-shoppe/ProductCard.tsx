
import { Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { Button } from '../ui/button';
import React from 'react';

export const ProductCard = React.memo(function ProductCard({ product }: { product: any }) {
  const { name, price, imageUrl, imageHint, isPromo, rating, redirectUrl } = product;
  const defaultWhatsappUrl = "https://api.whatsapp.com/send?phone=5567996058345";
  const targetUrl = redirectUrl || defaultWhatsappUrl;

  return (
    <a 
      href={targetUrl} 
      target="_blank" 
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-glow hover:border-primary/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={imageHint}
        />
        {isPromo && (
          <div className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded-full neon-orange-box-shadow">
            PROMO
          </div>
        )}
      </div>
      <div className="p-4 space-y-2">
        <h3 className="text-base font-bold text-foreground truncate">{name}</h3>
        <div className="flex items-center justify-between">
          <p className="text-lg font-headline font-bold text-primary">R$ {price.toFixed(2)}</p>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold">{rating.toFixed(1)}</span>
          </div>
        </div>
        <Button variant="secondary" className="w-full mt-2">
          Ver Produto
        </Button>
      </div>
    </a>
  );
});
