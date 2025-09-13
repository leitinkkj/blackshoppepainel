
'use client';

import * as React from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { MiningAnimation } from '../black-shoppe/MiningAnimation';
import type { Centro } from '@/lib/minerador-data';

const MiningInput = ({ title, placeholder }: { title: string, placeholder: string }) => (
    <div className="glassmorphism rounded-xl p-4 flex-1 border border-white/10 flex flex-col gap-3 min-w-[280px]">
        <h3 className="font-bold text-center text-muted-foreground uppercase tracking-widest">{title}</h3>
        <Input 
            placeholder={placeholder}
            className="bg-white/5 border-white/10 h-12 text-center text-base focus:border-primary focus:shadow-glow"
        />
        <div className="grid grid-cols-2 gap-2">
            <Button className="font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 animate-button-pulse">
                Minerar Promoção
            </Button>
            <Button variant="secondary" className="font-bold bg-red-500/20 text-red-400 hover:bg-red-500/30 h-11">
                Parar
            </Button>
        </div>
    </div>
);

const DiscountFilter = ({ value }: { value: string }) => (
    <button className="px-3 py-1 text-sm font-bold rounded-full bg-white/10 text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all">
        {value}
    </button>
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
      <div className="w-full flex-grow flex items-end justify-center overflow-hidden relative min-h-[150px]">
        <div className="absolute inset-0 graph-gradient" />
        <div 
            className="w-full h-1/2 bg-primary/20 animate-[pulse-graph_2s_ease-in-out_infinite]"
            style={{
                clipPath: 'polygon(0% 100%, 0% 80%, 10% 85%, 20% 75%, 30% 90%, 40% 60%, 50% 70%, 60% 80%, 70% 50%, 80% 65%, 90% 75%, 100% 40%, 100% 100%)'
            }}
        />
      </div>

      {/* Filtros de Desconto */}
      <div className="flex items-center justify-center gap-2 my-4 flex-wrap">
        <DiscountFilter value="10%" />
        <DiscountFilter value="20%" />
        <DiscountFilter value="30%" />
        <DiscountFilter value="50%" />
        <DiscountFilter value="70%" />
      </div>

      {/* Painéis de Input */}
      <div className="w-full flex flex-col md:flex-row gap-4">
        <MiningInput title="Atacado" placeholder="Minerar no atacado..." />
        <MiningInput title="Varejo" placeholder="Minerar no varejo..." />
      </div>
    </div>
  );
}
