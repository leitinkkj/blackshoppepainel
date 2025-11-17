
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
      className={cn(
          "group relative block overflow-hidden rounded-xl bg-card shadow-lg transition-all duration-300 hover:shadow-glow hover:border-primary/50 hover:-translate-y-1.5 border border-white/10",
          isPromo && "border-primary/30 animate-neon-breath"
        )}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          data-ai-hint={imageHint}
        />
        {isPromo && (
          <div className="absolute top-2.5 right-2.5 bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full neon-orange-box-shadow animate-pulse">
            PROMO
          </div>
        )}
         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10 opacity-70 group-hover:opacity-100 transition-opacity"/>
      </div>
      <div className="p-4 space-y-3 bg-card/50">
        <h3 className="text-sm font-bold text-white truncate h-5">{name}</h3>
        <div className="flex items-center justify-between">
          <p className="text-xl font-headline font-bold text-primary">R$ {price.toFixed(2)}</p>
          <div className="flex items-center gap-1.5 text-muted-foreground bg-black/30 px-2 py-1 rounded-md">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-sm font-bold text-white">{rating.toFixed(1)}</span>
          </div>
        </div>
      </div>
    </a>
  );
});
