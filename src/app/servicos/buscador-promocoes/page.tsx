
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import Image from 'next/image';

export default function BuscadorPromocoesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader />
      <main 
        className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-grid-pattern overflow-hidden"
      >
        <div className="relative w-full max-w-3xl flex flex-col items-center">
            <div className="absolute -bottom-16 -left-32 md:-left-48 w-64 h-64 opacity-20">
                <div className="w-full h-full bg-radial-gradient" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
            </div>
             <div className="absolute -top-16 -right-32 md:-right-48 w-64 h-64 opacity-20">
                <div className="w-full h-full bg-radial-gradient" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
            </div>

            <div className="relative mb-6 animate-fade-in-up">
                <Image 
                    src="https://i.imgur.com/9JeSwBa.png"
                    alt="Mascote Black Shoppe Apontando"
                    width={150}
                    height={150}
                    className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)]"
                />
                 <div className="absolute -top-8 -right-40 glassmorphism p-3 px-4 rounded-full border border-white/10 text-sm animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    Digite seu nicho e eu acharei as melhores promoções!
                </div>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold neon-orange-text mb-4">Buscador de Promoções</h1>
            <p className="text-muted-foreground mt-2 max-w-xl mb-8">
                A rua dos maiores centros de comercialização na palma da sua mão. Encontre a melhor promoção em mais de 300 locais.
            </p>

            <div className="relative w-full max-w-xl">
                <Input 
                    placeholder="Ex: Eletrônicos, Perfumes, Tênis..."
                    className="w-full rounded-full pl-6 pr-20 py-8 text-2xl border-2 border-primary/80 bg-input focus:border-primary shadow-[0_0_25px_hsl(var(--primary)/0.3)] focus:shadow-[0_0_25px_hsl(var(--primary)/0.7)] transition-all"
                />
                <Button size="icon" className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full w-14 h-14 bg-primary hover:bg-primary/90 neon-orange-box-shadow">
                    <Search className="w-7 h-7" />
                </Button>
            </div>
        </div>
      </main>
    </div>
  );
}
