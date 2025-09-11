
'use client';
import { Rocket, Trophy, Gem, Gift, Zap } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const gains = [
  {
    icon: Gem,
    user: 'Ruan',
    action: 'minerou promoção de',
    item: 'iPhone 16 por 1499',
  },
  {
    icon: Trophy,
    user: 'Camila',
    action: 'achou',
    item: 'Nike Air Force por 199 no atacado',
  },
  {
    icon: Rocket,
    user: 'Pedro',
    action: 'garantiu',
    item: 'Macbook Pro por 2k',
  },
  {
    icon: Gift,
    user: 'Ana',
    action: 'minerou promo exclusiva de',
    item: 'perfume Dior por 250',
  },
  {
    icon: Zap,
    user: 'Thiago',
    action: 'encontrou',
    item: "TV 65' por 1200 no varejo",
  },
];

export const DynamicGains = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false); // Start fade out
      setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % gains.length);
        setIsVisible(true); // Start fade in with new item
      }, 500); // Wait for fade out to complete
    }, 3000); // Change item every 3 seconds

    return () => clearInterval(interval);
  }, []);

  const currentGain = gains[currentIndex];
  const Icon = currentGain.icon;

  return (
    <div className="w-full h-16 md:h-20 rounded-xl glassmorphism border border-primary/20 p-2 overflow-hidden">
      <div
        className={cn(
          'flex items-center gap-3 w-full h-full transition-all duration-500',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-5'
        )}
      >
        <div className="bg-primary/10 rounded-lg p-2 md:p-3 flex items-center justify-center">
            <Icon className="w-6 h-6 md:w-8 md:h-8 text-primary animate-pulse" />
        </div>
        <div className="flex flex-col md:flex-row md:items-center text-sm md:text-base">
          <span className="font-bold text-white mr-1.5">{currentGain.user}</span>
          <span className="text-muted-foreground mr-1.5">{currentGain.action}</span>
          <span className="font-bold text-primary relative gain-glitch-text" data-text={currentGain.item}>
            {currentGain.item}
          </span>
        </div>
      </div>
    </div>
  );
};
