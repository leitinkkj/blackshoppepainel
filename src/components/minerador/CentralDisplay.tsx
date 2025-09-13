'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { MiningAnimation } from '../black-shoppe/MiningAnimation';
import type { Centro } from '@/lib/minerador-data';
import { Gem, Ticket, Flame, Package } from 'lucide-react';

const MiningInput = ({ title, placeholder }: { title: string, placeholder: string }) => (
    <div className="glassmorphism rounded-xl p-4 flex-1 border border-white/10 flex flex-col gap-3 min-w-[280px]">
        <h3 className="font-bold text-center text-muted-foreground uppercase tracking-widest">{title}</h3>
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
      <div className="relative w-full flex-grow flex items-center justify-center overflow-hidden min-h-[150px] animate-fade-in-up">
        <div className="absolute inset-0 graph-gradient animate-pulse-graph" />

        {/* Mascot */}
        <div className="absolute top-0 right-0 animate-fade-in-up" style={{animationDelay: '300ms'}}>
            <Image 
                src="https://i.imgur.com/6SPCgVK.png" 
                alt="Mascote Black Shoppe Comemorando" 
                width={120}
                height={120}
                className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
            />
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-max glassmorphism p-2 px-4 rounded-full border border-white/10 text-center">
                <p className="font-headline text-sm soft-glow">Os melhores estão aqui!</p>
            </div>
        </div>

        {/* Floating Icons */}
        <Gem className="w-8 h-8 text-primary absolute top-[20%] left-[15%] animate-icon-float-1 opacity-80 drop-shadow-glow" />
        <Ticket className="w-10 h-10 text-primary absolute top-[50%] left-[30%] animate-icon-float-2 opacity-70 drop-shadow-glow" />
        <Flame className="w-9 h-9 text-primary absolute top-[30%] right-[20%] animate-icon-float-3 opacity-90 drop-shadow-glow" />
        <Package className="w-12 h-12 text-primary absolute bottom-[15%] right-[25%] animate-icon-float-4 opacity-60 drop-shadow-glow" />
      </div>

      {/* Painéis de Input */}
      <div className="w-full flex flex-col md:flex-row gap-4 mt-4">
        <MiningInput title="Atacado" placeholder="Minerar no atacado..." />
        <MiningInput title="Varejo" placeholder="Minerar no varejo..." />
      </div>
    </div>
  );
}
