'use client';

import * as React from 'react';
import Image from 'next/image';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import type { Centro } from '@/lib/minerador-data';
import { MiningAnimation } from '../black-shoppe/MiningAnimation';
import { Flame, Gem, Ticket, Package } from 'lucide-react';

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
        
        {/* Platform */}
        <div className="absolute bottom-[20%] left-1/2 -translate-x-1/2 w-3/4 h-1/2 perspective-[500px]">
            <div className="w-full h-full rounded-[50%] bg-primary/20 animate-platform-rotate" style={{ boxShadow: '0 0 40px hsl(var(--primary)/0.6)' }} />
        </div>

        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden">
            {[...Array(30)].map((_, i) => {
                const duration = Math.random() * 5 + 3; // 3 to 8 seconds
                const delay = Math.random() * duration;
                const left = `${Math.random() * 100}%`;
                const size = Math.random() * 3 + 1;
                return (
                    <div 
                        key={i}
                        className="absolute bottom-0 rounded-full bg-primary"
                        style={{
                            width: `${size}px`,
                            height: `${size}px`,
                            left: left,
                            animation: `particle-rise ${duration}s linear ${delay}s infinite`,
                            boxShadow: '0 0 8px hsl(var(--primary))',
                        }}
                    />
                );
            })}
        </div>

        {/* Mascot */}
        <div className="relative z-10 w-48 h-48 animate-mascot-float">
            <Image 
                src="https://i.imgur.com/InDTaCa.png"
                alt="Mascote Mago da Black Shoppe"
                fill
                className="object-contain drop-shadow-glow"
            />
        </div>
        
        {/* Floating Icons */}
        <Gem className="w-8 h-8 text-primary absolute top-[15%] left-[20%] animate-icon-float-1 drop-shadow-glow" />
        <Ticket className="w-8 h-8 text-primary absolute top-[25%] right-[18%] animate-icon-float-2 drop-shadow-glow" />
        <Flame className="w-8 h-8 text-primary absolute bottom-[30%] left-[25%] animate-icon-float-3 drop-shadow-glow" />
        <Package className="w-8 h-8 text-primary absolute bottom-[40%] right-[22%] animate-icon-float-4 drop-shadow-glow" />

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
