
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pickaxe, Search, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { MiningAnimation } from '@/components/black-shoppe/MiningAnimation';
import { cn } from '@/lib/utils';

type PageState = 'idle' | 'mining';

export default function BuscadorPromocoesPage() {
  const [state, setState] = React.useState<PageState>('idle');
  const [inputValue, setInputValue] = React.useState('');

  const handleMineClick = () => {
    if (inputValue.trim() === '') {
        return;
    }
    setState('mining');
    
    // Animação dura 4 segundos
    setTimeout(() => {
      const searchQuery = `melhores promoções de fornecedores ${inputValue.trim()}`;
      const googleSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`;
      window.open(googleSearchUrl, '_blank');
      setState('idle'); // Reseta o estado após a busca
    }, 4000);
  };
  
  const handleReset = () => {
    setState('idle');
    setInputValue('');
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader />
      <main 
        className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-grid-pattern overflow-hidden"
      >
        <div className="relative w-full max-w-3xl flex flex-col items-center">
            {/* Background Gradients */}
            <div className="absolute -bottom-16 -left-32 md:-left-48 w-64 h-64 opacity-20">
                <div className="w-full h-full bg-radial-gradient" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
            </div>
             <div className="absolute -top-16 -right-32 md:-right-48 w-64 h-64 opacity-20">
                <div className="w-full h-full bg-radial-gradient" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
            </div>

            {state === 'idle' && (
                 <div className={cn("w-full max-w-xl flex flex-col items-center animate-fade-in-up")}>
                    <div className="relative mb-6">
                        <div className="relative animate-[break-and-shake_1s_ease-out_forwards]">
                            <Pickaxe className="w-16 h-16 text-primary drop-shadow-[0_0_10px_hsl(var(--primary)/0.8)]" />
                        </div>
                    </div>
                    <div className="animate-[shake_0.5s_ease-in-out_5_forwards]">
                        <h1 className="text-4xl md:text-5xl font-bold font-headline uppercase neon-orange-text mb-4">Mineire as Melhores</h1>
                        <h2 className="text-4xl md:text-5xl font-bold font-headline uppercase text-white soft-glow -mt-4 mb-4">Promoções</h2>
                    </div>
                    <p className="text-muted-foreground mt-2 max-w-xl mb-8">
                        Digite um produto ou nicho e nossa IA irá garimpar as melhores ofertas nos maiores centros de comercialização do país.
                    </p>
                    <div className="relative w-full">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                        <Input 
                            placeholder="Ex: iPhone 15, Tênis Nike, Perfumes..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleMineClick()}
                            className="w-full rounded-full pl-16 pr-44 py-8 text-xl border-2 border-primary/80 bg-input focus:border-primary shadow-[0_0_25px_hsl(var(--primary)/0.3)] focus:shadow-[0_0_25px_hsl(var(--primary)/0.7)] transition-all"
                        />
                        <Button 
                          onClick={handleMineClick}
                          disabled={!inputValue.trim()}
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full h-14 w-36 font-bold text-lg bg-primary hover:bg-primary/90 neon-orange-box-shadow disabled:bg-muted disabled:shadow-none disabled:text-muted-foreground"
                        >
                            <Pickaxe className="mr-2 h-6 w-6" />
                            Mineirar
                        </Button>
                    </div>
                </div>
            )}
            
            {state === 'mining' && <MiningAnimation />}

        </div>
      </main>
    </div>
  );
}

