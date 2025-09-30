
import Image from 'next/image';
import React from 'react';

type HotNewCardProps = {
    title: string;
    description: string;
    imageUrl: string;
    tag: string;
}

export const HotNewCard = React.memo(function HotNewCard({ title, description, imageUrl, tag }: HotNewCardProps) {
  return (
    <div className="group relative h-48 w-full rounded-2xl overflow-hidden border-2 border-transparent transition-all duration-300 hover:border-primary hover:scale-105 hover:shadow-glow cursor-pointer">
      <Image src={imageUrl} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
       <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity" />

      <div className="relative h-full flex flex-col justify-between p-4">
        <div className="self-start">
            <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase">{tag}</span>
        </div>
        <div className="text-white text-center">
          <h3 className="text-2xl font-bold uppercase">{title}</h3>
          <p className="text-sm text-white/80">{description}</p>
        </div>
      </div>
    </div>
  );
});
