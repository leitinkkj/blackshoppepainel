'use client';

import * as React from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { MiningAnimation } from '../black-shoppe/MiningAnimation';
import type { Centro } from '@/lib/minerador-data';
import { MiningMascotAnimation } from './MiningMascotAnimation';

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
       <div className="w-full flex-grow flex items-center justify-center overflow-hidden relative min-h-[150px] rounded-2xl border border-primary/20 bg-black/50 animate-neon-breath">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.07]"></div>
        <div 
            className="absolute inset-0 bg-radial-gradient"
            style={{ '--gradient-color': 'hsl(var(--primary) / 0.1)' } as React.CSSProperties}
        ></div>

        <MiningMascotAnimation />
        
      </div>

      {/* Painéis de Input */}
      <div className="w-full flex flex-col md:flex-row gap-4 mt-4">
        <MiningInput title="Atacado" placeholder="Minerar no atacado..." />
        <MiningInput title="Varejo" placeholder="Minerar no varejo..." />
      </div>
    </div>
  );
}
