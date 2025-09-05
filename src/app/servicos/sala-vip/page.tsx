
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Crown, Users, Target, Palette, Wrench, ArrowRight } from 'lucide-react';
import Image from 'next/image';

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: React.ElementType, title: string, description: string, delay: number }) => (
    <div 
        className="glassmorphism p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center animate-fade-in-up"
        style={{ animationDelay: `${delay}ms`}}
    >
        <div className="mb-4 rounded-full p-3 bg-primary/10 border-2 border-primary/30 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-headline text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm flex-grow">{description}</p>
    </div>
);


export default function SalaVipPage() {
  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <AppHeader />
      <main 
        className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 w-full relative overflow-hidden"
      >
        {/* Background Effects */}
        <div className="absolute inset-0 z-0">
             <div 
                className="absolute -inset-1/2 bg-grid-pattern opacity-5"
             />
             <div 
                className="absolute top-0 left-0 w-1/2 h-1/2 bg-radial-gradient opacity-20"
                style={{ '--gradient-color': 'hsl(var(--primary) / 0.5)' } as React.CSSProperties}
            ></div>
             <div 
                className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-radial-gradient opacity-20"
                style={{ '--gradient-color': 'hsl(210, 100%, 50%)' } as React.CSSProperties}
            ></div>
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-5xl">
            <div className="relative mb-6 animate-fade-in-up">
                <Crown className="w-24 h-24 text-amber-400 drop-shadow-[0_0_20px_#fbbF24]" />
            </div>

            <h1 
                className="text-5xl md:text-7xl font-headline font-bold uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 animate-fade-in-up"
                style={{ animationDelay: '100ms'}}
            >
                Sala VIP
            </h1>
            <p 
                className="text-muted-foreground mt-4 max-w-2xl text-lg md:text-xl animate-fade-in-up"
                style={{ animationDelay: '200ms'}}
            >
                Onde os negócios acontecem em outro nível. Acesso exclusivo às ferramentas e contatos mais poderosos da Black Shoppe.
            </p>

            <div 
                className="my-12 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                <FeatureCard 
                    icon={Users} 
                    title="Fornecedores VIP" 
                    description="Acesso a uma lista curada de fornecedores de alta demanda e baixa concorrência."
                    delay={400}
                />
                <FeatureCard 
                    icon={Target} 
                    title="Radar de Produtos" 
                    description="Receba alertas de produtos com potencial de viralização antes de todo mundo."
                    delay={500}
                />
                <FeatureCard 
                    icon={Palette} 
                    title="Banco de Criativos" 
                    description="Templates e vídeos de alta conversão para seus anúncios, prontos para usar."
                    delay={600}
                />
                <FeatureCard 
                    icon={Wrench} 
                    title="Ferramentas Secretas" 
                    description="Versões Pro do nosso Buscador, Assistente e acesso total ao Método 6."
                    delay={700}
                />
            </div>
            
            <div className="animate-fade-in-up" style={{ animationDelay: '800ms' }}>
                 <Button 
                    size="lg" 
                    className="font-bold text-xl py-8 px-12 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-[0_0_25px_#fBBF2480] transition-all transform hover:scale-105 active:scale-95 hover:shadow-[0_0_35px_#fBBF24]"
                >
                    ENTRE PARA A SALA VIP
                    <ArrowRight className="ml-3 w-7 h-7"/>
                </Button>
            </div>
        </div>

      </main>
    </div>
  );
}
