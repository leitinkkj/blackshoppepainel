
import Image from 'next/image';
import { Users, Package, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import React from 'react';

type TrendingCardProps = {
    title: string;
    imageUrl: string;
    icon: 'group' | 'supplier' | 'chat';
}

const iconMap = {
    group: Users,
    supplier: Package,
    chat: MessageSquare,
}

export const TrendingCard = React.memo(function TrendingCard({ title, imageUrl, icon }: TrendingCardProps) {
    const Icon = iconMap[icon];
  return (
    <div className="group relative w-full aspect-[4/5] rounded-xl overflow-hidden border-2 border-white/10 transition-all duration-300 hover:border-primary hover:scale-105 hover:shadow-glow cursor-pointer">
      <Image src={imageUrl} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />
      
      <div className="absolute bottom-0 left-0 right-0 p-3">
        <h4 className="font-bold text-white text-sm truncate">{title}</h4>
      </div>
      <div className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full">
        <Icon className="w-4 h-4 text-primary" />
      </div>
    </div>
  );
});
