
'use client';
import { Rocket, Trophy, Gem, Gift, Zap } from 'lucide-react';
import React, { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

const gainsData = [
  { icon: Gem, user: 'Ruan', action: 'minerou', item: 'iPhone 16 por R$1499' },
  { icon: Trophy, user: 'Camila', action: 'achou', item: 'Nike Air Force por R$199' },
  { icon: Rocket, user: 'Pedro', action: 'garantiu', item: 'Macbook Pro por R$2k' },
  { icon: Gift, user: 'Ana', action: 'minerou', item: 'perfume Dior por R$250' },
  { icon: Zap, user: 'Thiago', action: 'encontrou', item: "TV 65' por R$1200" },
  { icon: Gem, user: 'Julia', action: 'achou', item: 'Smartwatch V9 com 30% OFF' },
  { icon: Trophy, user: 'Marcos', action: 'garantiu', item: 'Teclado Gamer por R$99' },
];

const MAX_BALLOONS = 2;
const NOTIFICATION_INTERVAL = 3000; // Intervalo para iniciar a saída da notificação

type Gain = {
  id: number;
  icon: React.ElementType;
  user: string;
  action: string;
  item: string;
  state: 'entering' | 'visible' | 'exiting';
};

export const DynamicGains = () => {
  const [activeGains, setActiveGains] = useState<Gain[]>([]);
  const [gainCounter, setGainCounter] = useState(0);

  // Função para adicionar uma nova notificação
  const addNewGain = useCallback(() => {
     setActiveGains(currentGains => {
      if (currentGains.length >= MAX_BALLOONS) {
        return currentGains;
      }
      const newGainData = gainsData[gainCounter % gainsData.length];
      const newGain: Gain = {
        id: Date.now(),
        ...newGainData,
        state: 'entering',
      };
      setGainCounter(prev => prev + 1);
      return [...currentGains, newGain];
    });
  }, [gainCounter]);

  // Efeito para iniciar o ciclo de notificações
  useEffect(() => {
    // Adiciona a primeira notificação
    if(activeGains.length === 0) {
        addNewGain();
    }

    const interval = setInterval(() => {
        // A cada X segundos, se tivermos o máximo de balões, remove o mais antigo
        setActiveGains(currentGains => {
            if (currentGains.length >= MAX_BALLOONS) {
                return currentGains.map((gain, index) => 
                    index === 0 ? { ...gain, state: 'exiting' as const } : gain
                );
            }
            return currentGains;
        });
    }, NOTIFICATION_INTERVAL);

    return () => clearInterval(interval);
  }, [activeGains.length, addNewGain]);

  // Gerencia o ciclo de vida das animações e a adição de novos balões
  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];

    activeGains.forEach(gain => {
      if (gain.state === 'entering') {
        const t1 = setTimeout(() => {
          setActiveGains(current => current.map(g => g.id === gain.id ? { ...g, state: 'visible' } : g));
        }, 500); 
        timers.push(t1);
      }
      
      if (gain.state === 'exiting') {
        const t2 = setTimeout(() => {
          setActiveGains(current => {
            const nextGains = current.filter(g => g.id !== gain.id);
            // Após um balão ser removido, verifica se pode adicionar outro
            if (nextGains.length < MAX_BALLOONS) {
                addNewGain();
            }
            return nextGains;
          });
        }, 800); 
        timers.push(t2);
      }
    });

    return () => timers.forEach(clearTimeout);
  }, [activeGains, addNewGain]);


  return (
    <div className="relative w-full h-24 md:h-20 flex flex-col md:flex-row items-center justify-center gap-4 py-2 overflow-hidden">
      {activeGains.map((gain, index) => {
        const Icon = gain.icon;
        return (
          <div
            key={gain.id}
            className={cn(
              "relative w-fit px-4 py-2 rounded-lg notification-balloon",
               gain.state === 'entering' && 'animate-balloon-enter',
               gain.state === 'exiting' && 'animate-glitch-dissolve',
               gain.state === 'visible' && 'animate-float-idle'
            )}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex items-center gap-3 h-full">
              <div className="flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary animate-icon-pulse" />
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center text-sm">
                <span className="font-bold text-white mr-1.5">{gain.user}</span>
                <span className="text-muted-foreground mr-1.5">{gain.action}</span>
                <span className="font-bold text-primary relative gain-glitch-text-subtle" data-text={gain.item}>
                  {gain.item}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
