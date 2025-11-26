
'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import type { Centro } from '@/lib/minerador-data';
import { MiningAnimation } from '../black-shoppe/MiningAnimation';
import { Flame, Gem, Ticket, Package } from 'lucide-react';
import placeholderImages from '@/app/lib/placeholder-images.json';

const MiningInput = ({ title, placeholder }: { title: string, placeholder:string }) => (
    <div className="glassmorphism rounded-xl p-4 flex-1 border border-white/10 flex flex-col gap-3 min-w-[280px]">
        <h3 className="font-bold text-center text-muted-foreground uppercase tracking-wider">{title}</h3>
        <Input 
            placeholder={placeholder}
            className="bg-white/5 border-white/10 h-12 text-center text-base focus:border-primary focus:shadow-glow"
        />
        <div className="grid grid-cols-2 gap-2">
            <Button className="font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 animate-button-pulse">
                Minerar Promoções
            </Button>
            <Button variant="secondary" className="font-bold bg-red-500/20 text-red-400 hover:bg-red-500/30 h-11">
                Parar
            </Button>
        </div>
    </div>
);

const MageMascotAnimation = () => (
    <div className="relative w-full h-full flex flex-col items-center justify-center text-center">
        <div 
            className="absolute inset-0 bg-grid-pattern opacity-10"
        />
        <div 
            className="absolute inset-0 bg-radial-gradient"
            style={{ '--gradient-color': 'hsl(var(--primary) / 0.2)' } as React.CSSProperties}
        />
        
        {/* Mascot */}
        <div className="relative z-10 w-48 h-48">
            <Image 
                src={placeholderImages.mascot.mage}
                alt="Mascote Mago da Black Shoppe"
                fill
                className="object-contain drop-shadow-glow"
            />
        </div>
        
        <h2 className="relative z-10 text-2xl font-headline font-bold text-white soft-glow mt-4">Aguardando seu comando...</h2>
        <p className="relative z-10 text-muted-foreground max-w-md">
            Selecione um nicho e inicie a busca pelas melhores oportunidades.
        </p>
    </div>
);


export function CentralDisplay({ selectedCenter }: { selectedCenter: Centro | null }) {
    
    if (!selectedCenter) {
        return (
            <div className="h-full w-full flex flex-col items-center justify-center p-4">
                <MiningAnimation />
                 <p className="text-muted-foreground mt-6 text-center">
                    Selecione um centro de comercialização para começar a mineração.
                </p>
            </div>
        );
    }

  return (
    <div className="h-full w-full flex flex-col items-center justify-between">
      {/* Gráfico de Mineração */}
      <div className="relative w-full flex-grow flex items-center justify-center overflow-hidden min-h-[400px] animate-fade-in-up rounded-2xl p-4 bg-black/50 border border-primary/20 animate-neon-breath">
          <MageMascotAnimation />
      </div>

      {/* Painéis de Input */}
      <div className="w-full flex flex-col md:flex-row gap-4 mt-4">
        <MiningInput title="Atacado" placeholder="Minerar no atacado..." />
        <MiningInput title="Varejo" placeholder="Minerar no varejo..." />
      </div>
    </div>
  );
}
