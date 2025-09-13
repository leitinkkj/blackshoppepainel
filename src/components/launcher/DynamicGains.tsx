
'use client';
import { Rocket, Trophy, Gem, Gift, Zap } from 'lucide-react';
import React, { useState, useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';

const gainsData = [
  { icon: Gem, user: 'Ruan', action: 'minerou', item: 'iPhone 16 por R$1499' },
  { icon: Trophy, user: 'Camila', action: 'achou', item: 'Nike Air Force por R$199' },
  { icon: Rocket, user: 'Pedro', action: 'garantiu', item: 'Macbook Pro por R$2k' },
  { icon: Gift, user: 'Ana', action: 'minerou', item: 'perfume Dior por R$250' },
  { icon: Zap, user: 'Thiago', action: 'encontrou', item: 'TV 65\' por R$1200' },
  { icon: Gem, user: 'Julia', action: 'achou', item: 'Smartwatch V9 com 30% OFF' },
  { icon: Trophy, user: 'Marcos', action: 'garantiu', item: 'Teclado Gamer por R$99' },
];

const MAX_BALLOONS = 2;
const NOTIFICATION_INTERVAL = 4000; // Increased interval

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
  const gainCounterRef = useRef(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const removeGain = useCallback((id: number) => {
    setActiveGains((current) => current.filter((g) => g.id !== id));
  }, []);

  const scheduleRemoval = useCallback(
    (id: number) => {
      setTimeout(() => {
        setActiveGains((current) =>
          current.map((g) =>
            g.id === id ? { ...g, state: 'exiting' } : g
          )
        );
        setTimeout(() => removeGain(id), 500); // Remove after exit animation
      }, NOTIFICATION_INTERVAL);
    },
    [removeGain]
  );

  const addNewGain = useCallback(() => {
    if (document.hidden) return; // Don't add if tab is not visible

    setActiveGains((currentGains) => {
      if (currentGains.length >= MAX_BALLOONS) {
        return currentGains;
      }
      
      const newGainData = gainsData[gainCounterRef.current % gainsData.length];
      const newGain: Gain = {
        id: Date.now(),
        ...newGainData,
        state: 'entering',
      };
      
      gainCounterRef.current += 1;

      setTimeout(() => {
         setActiveGains((current) =>
          current.map((g) =>
            g.id === newGain.id ? { ...g, state: 'visible' } : g
          )
        );
        scheduleRemoval(newGain.id);
      }, 100); // Short delay before making it visible

      return [...currentGains, newGain];
    });
  }, [scheduleRemoval]);

  useEffect(() => {
    if (!isClient) return;

    const interval = setInterval(() => {
        addNewGain();
    }, NOTIFICATION_INTERVAL + 1000); // Stagger adding new items
    
    // Add initial items without long delay
    addNewGain();
    const t = setTimeout(addNewGain, 2000);

    return () => {
        clearInterval(interval);
        clearTimeout(t);
    };
  }, [isClient, addNewGain]);

  if (!isClient) {
    return null;
  }

  return (
    <div className="relative w-full h-24 md:h-12 flex flex-col md:flex-row items-start justify-center md:justify-start gap-4 py-2 overflow-hidden px-4 md:px-0">
      {activeGains.map((gain, index) => {
        const Icon = gain.icon;
        return (
          <div
            key={gain.id}
            className={cn(
              "relative w-fit px-4 py-2 rounded-lg notification-balloon",
              "transition-all duration-500",
              (gain.state === 'entering') && "opacity-0 translate-y-4",
              (gain.state === 'visible') && "opacity-100 translate-y-0",
              (gain.state === 'exiting') && "opacity-0 -translate-y-4"
            )}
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
