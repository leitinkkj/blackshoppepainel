'use client';

import * as React from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { MiningAnimation } from '../black-shoppe/MiningAnimation';
import type { Centro } from '@/lib/minerador-data';
import { Gem, Ticket, Flame, Package } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MiningMascotAnimation } from './MiningMascotAnimation';

const MiningInput = ({ title, placeholder, onMineClick }: { title: string, placeholder: string, onMineClick: () => void }) => (
    <div className="glassmorphism rounded-xl p-4 flex-1 border border-white/10 flex flex-col gap-3 min-w-[280px]">
        <h3 className="font-bold text-center text-muted-foreground uppercase tracking-widest">{title}</h3>
        <Input 
            placeholder={placeholder}
            className="bg-white/5 border-white/10 h-12 text-center text-base focus:border-primary focus:shadow-glow"
        />
        <div className="grid grid-cols-2 gap-2">
            <Button className="font-bold bg-primary text-primary-foreground hover:bg-primary/90 h-11 animate-button-pulse" onClick={onMineClick}>
                Minerar Promoções
            </Button>
            <Button variant="secondary" className="font-bold bg-red-500/20 text-red-400 hover:bg-red-500/30 h-11">
                Parar
            </Button>
        </div>
    </div>
);

export function CentralDisplay({ selectedCenter }: { selectedCenter: Centro | null }) {
    const [isMining, setIsMining] = React.useState(false);

    const handleMineClick = () => {
        setIsMining(true);
        // Simula o fim da mineração após alguns segundos
        setTimeout(() => {
            setIsMining(false);
        }, 4000);
    };

    // Reseta o estado de mineração ao trocar de centro
    React.useEffect(() => {
        setIsMining(false);
    }, [selectedCenter]);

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

        {isMining ? (
            <MiningMascotAnimation />
        ) : (
            <>
                {/* Ícones Animados */}
                <Gem className="w-8 h-8 text-primary absolute top-1/4 left-[15%] opacity-70 animate-icon-float-1 drop-shadow-glow" />
                <Ticket className="w-10 h-10 text-primary absolute top-[10%] left-[35%] opacity-60 animate-icon-float-2 drop-shadow-glow" />
                <Flame className="w-9 h-9 text-primary absolute top-[30%] left-[60%] opacity-80 animate-icon-float-3 drop-shadow-glow" />
                <Package className="w-7 h-7 text-primary absolute top-[15%] left-[80%] opacity-50 animate-icon-float-4 drop-shadow-glow" />
                
                {/* Gráfico Pulsante */}
                <div 
                    className="w-full h-1/2 bg-primary/20 animate-pulse-graph"
                    style={{
                        clipPath: 'polygon(0% 100%, 0% 80%, 10% 85%, 20% 75%, 30% 90%, 40% 60%, 50% 70%, 60% 80%, 70% 50%, 80% 65%, 90% 75%, 100% 40%, 100% 100%)'
                    }}
                />
            </>
        )}
      </div>

      {/* Painéis de Input */}
      <div className="w-full flex flex-col md:flex-row gap-4 mt-4">
        <MiningInput title="Atacado" placeholder="Minerar no atacado..." onMineClick={handleMineClick} />
        <MiningInput title="Varejo" placeholder="Minerar no varejo..." onMineClick={handleMineClick} />
      </div>
    </div>
  );
}
