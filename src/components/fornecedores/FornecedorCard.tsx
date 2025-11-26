
'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { Fornecedor } from '@/lib/fornecedores-data';
import { iconMap } from '@/lib/fornecedores-data';
import React from 'react';
import placeholderImages from '@/app/lib/placeholder-images.json';

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);


export const FornecedorCard = React.memo(function FornecedorCard({ fornecedor, iconName }: { fornecedor: Fornecedor, iconName: keyof typeof iconMap }) {
    const CategoryIcon = iconMap[iconName] || iconMap.Default;
    const isOnline = true; // Hardcoded to fix hydration error

    return (
        <a 
            href={fornecedor.link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative w-full aspect-[4/5] rounded-xl glassmorphism border border-white/10 overflow-hidden transition-all duration-500 hover:border-primary/50 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-1"
        >
            
            {/* Holographic background effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-cover" style={{ backgroundImage: `url(${placeholderImages.backgrounds.holographic})` }}></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-black/90 via-black/80 to-blue-900/40 opacity-80 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative h-full flex flex-col items-center justify-between text-center p-3 sm:p-4 z-10">
                <div className="w-full flex justify-between items-center">
                    <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-white/10">
                        <CategoryIcon className="w-5 h-5 text-blue-400" />
                    </div>
                </div>

                <div className="flex flex-col items-center flex-grow justify-center">
                    <div className="relative mb-3">
                        <Image 
                            src={fornecedor.avatarUrl}
                            alt={fornecedor.nome}
                            width={80}
                            height={80}
                            className="rounded-full w-16 h-16 sm:w-20 sm:h-20"
                        />
                         <div className={cn(
                            "absolute -inset-1 rounded-full border-2",
                            isOnline ? 'border-green-400 animate-pulse' : 'border-gray-500'
                        )} />
                    </div>

                    <h3 data-text={fornecedor.nome} className="font-headline text-base sm:text-lg font-bold text-white truncate w-full group-hover:text-blue-300 transition-colors scan-line-text">{fornecedor.nome}</h3>
                </div>

                <Button size="sm" className="w-full font-bold bg-green-500/90 text-white hover:bg-green-500 shadow-[0_0_15px_#00ff8890] mt-4 text-xs sm:text-sm h-9 sm:h-10">
                    <WhatsappIcon className="mr-2 h-4 w-4 sm:h-5 sm:w-5" />
                    WhatsApp
                </Button>
            </div>
        </a>
    );
});
