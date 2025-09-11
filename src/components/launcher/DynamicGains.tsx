'use client';
import { Rocket, Trophy, Gem, Gift, Zap } from 'lucide-react';
import React, { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

const gainsData = [
  { icon: Gem, user: 'Ruan', action: 'minerou promoção de', item: 'iPhone 16 por 1499' },
  { icon: Trophy, user: 'Camila', action: 'achou', item: 'Nike Air Force por 199 no atacado' },
  { icon: Rocket, user: 'Pedro', action: 'garantiu', item: 'Macbook Pro por 2k' },
  { icon: Gift, user: 'Ana', action: 'minerou promo exclusiva de', item: 'perfume Dior por 250' },
  { icon: Zap, user: 'Thiago', action: 'encontrou', item: "TV 65' por 1200 no varejo" },
  { icon: Gem, user: 'Julia', action: 'achou oferta relâmpago de', item: 'Smartwatch V9 com 30% OFF' },
  { icon: Trophy, user: 'Marcos', action: 'garantiu', item: 'Teclado Gamer por R$99' },
];

const MAX_BALLOONS = 3;
const NOTIFICATION_INTERVAL = 3000; // 3 seconds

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

  const addGain = useCallback(() => {
    setActiveGains(currentGains => {
      // Remove a notificação mais antiga se o limite for atingido
      const gainsToExit = currentGains.length >= MAX_BALLOONS
        ? currentGains.map((gain, index) => index === 0 ? { ...gain, state: 'exiting' as const } : gain)
        : currentGains;

      // Adiciona a nova notificação
      const newGainData = gainsData[gainCounter % gainsData.length];
      const newGain: Gain = {
        id: Date.now(),
        ...newGainData,
        state: 'entering',
      };
      
      setGainCounter(prev => prev + 1);

      return [...gainsToExit, newGain];
    });
  }, [gainCounter]);

  useEffect(() => {
    const interval = setInterval(addGain, NOTIFICATION_INTERVAL);
    return () => clearInterval(interval);
  }, [addGain]);

  // Gerencia o ciclo de vida das animações
  useEffect(() => {
    if (activeGains.length === 0) return;

    const timers: NodeJS.Timeout[] = [];

    activeGains.forEach(gain => {
      // Passa de 'entering' para 'visible'
      if (gain.state === 'entering') {
        const t1 = setTimeout(() => {
          setActiveGains(current => current.map(g => g.id === gain.id ? { ...g, state: 'visible' } : g));
        }, 500); // Duração da animação de entrada
        timers.push(t1);
      }
      
      // Remove o balão do DOM após a animação de saída
      if (gain.state === 'exiting') {
        const t2 = setTimeout(() => {
          setActiveGains(current => current.filter(g => g.id !== gain.id));
        }, 800); // Duração da animação de saída
        timers.push(t2);
      }
    });

    return () => timers.forEach(clearTimeout);
  }, [activeGains]);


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
              <div className="flex flex-col md:flex-row md:items-center text-sm">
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
