
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Pickaxe, Search, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { MiningAnimation } from '@/components/black-shoppe/MiningAnimation';
import { cn } from '@/lib/utils';

type PageState = 'idle' | 'mining' | 'success';

export default function BuscadorPromocoesPage() {
  const [state, setState] = React.useState<PageState>('idle');
  const [inputValue, setInputValue] = React.useState('');

  const handleMineClick = () => {
    if (inputValue.trim() === '') {
        // Optional: Add some feedback for empty input
        return;
    }
    setState('mining');
    // Simulate mining time
    setTimeout(() => {
      setState('success');
    }, 4000); // Animation duration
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
                        <Image 
                            src="https://i.imgur.com/lO3ZXD8.png"
                            alt="Mascote Black Shoppe com Picareta"
                            width={180}
                            height={180}
                            className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)]"
                        />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold font-headline uppercase neon-orange-text mb-4">Mineire as Melhores</h1>
                    <h2 className="text-4xl md:text-5xl font-bold font-headline uppercase text-white soft-glow -mt-4 mb-4">Promoções</h2>
                    <p className="text-muted-foreground mt-2 max-w-xl mb-8">
                        Digite um produto ou nicho e nossa IA irá garimpar as melhores ofertas nos maiores centros de comercialização do país.
                    </p>
                    <div className="relative w-full">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
                        <Input 
                            placeholder="Ex: iPhone 15, Tênis Nike, Perfumes..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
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

            {state === 'success' && (
                 <div className={cn("glassmorphism p-8 rounded-2xl border-2 border-amber-400 shadow-[0_0_40px_#fBBF2440] flex flex-col items-center text-center animate-fade-in-up w-full max-w-md")}>
                    <Sparkles className="w-16 h-16 text-amber-400 drop-shadow-[0_0_10px_#fBBF24]" />
                    <h2 className="text-3xl font-headline font-bold text-white mt-4">Tesouro Encontrado!</h2>
                    <p className="text-muted-foreground mt-2 mb-6">Encontramos uma oferta incrível para <span className="text-amber-400 font-bold">{`"${inputValue}"`}</span>.</p>
                    
                    <div className="bg-background/50 rounded-lg p-4 w-full text-left space-y-2">
                        <p><span className="font-bold text-white">Produto:</span> Smartwatch V9 Pro</p>
                        <p><span className="font-bold text-white">Preço:</span> <span className="line-through text-muted-foreground">R$499,90</span> <span className="text-primary font-bold text-lg ml-2">R$249,90</span></p>
                        <p><span className="font-bold text-white">Local:</span> Galeria Pagé - Stand 23</p>
                        <p><span className="font-bold text-white">Fornecedor:</span> Tech Imports BR</p>
                    </div>

                    <Button onClick={handleReset} className="mt-8 w-full font-bold text-lg py-6 neon-orange-box-shadow">
                        <Search className="mr-2 h-5 w-5"/>
                        Mineirar Novamente
                    </Button>
                </div>
            )}
        </div>
      </main>
    </div>
  );
}
