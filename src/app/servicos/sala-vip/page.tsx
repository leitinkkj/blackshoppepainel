
'use client';

import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Crown, Users, Target, Palette, Wrench, ArrowRight, Video, MessageCircle, Zap } from 'lucide-react';
import Image from 'next/image';

const FeatureCard = ({ icon: Icon, title, description, delay, tag }: { icon: React.ElementType, title: string, description: string, delay: number, tag?: string }) => (
    <div 
        className="relative glassmorphism p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center animate-fade-in-up h-full"
        style={{ animationDelay: `${delay}ms`}}
    >
        {tag && (
            <div className="absolute -top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg neon-orange-box-shadow">
                {tag}
            </div>
        )}
        <div className="mb-4 rounded-full p-3 bg-primary/10 border-2 border-primary/30 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-headline text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm flex-grow">{description}</p>
    </div>
);

const LessonCard = ({ title, description }: { title: string, description: string }) => (
    <div className="glassmorphism p-4 rounded-lg border border-white/10 flex items-start gap-4 h-full">
        <div className="p-2 bg-primary/10 rounded-md border border-primary/20">
            <Video className="w-5 h-5 text-primary" />
        </div>
        <div>
            <h4 className="font-headline text-base font-bold text-white">{title}</h4>
            <p className="text-muted-foreground text-xs">{description}</p>
        </div>
    </div>
);

export default function SalaVipPage() {
  return (
    <div className="min-h-screen bg-black text-foreground flex flex-col">
      <AppHeader />
      <main 
        className="flex-1 flex flex-col items-center p-4 md:p-8 w-full relative overflow-hidden"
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

        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-7xl">
            <div className="relative mb-4 animate-fade-in-up">
                <Crown className="w-20 h-20 text-amber-400 drop-shadow-[0_0_20px_#fbbF24]" />
            </div>

            <h1 
                className="text-5xl md:text-7xl font-headline font-bold uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 animate-fade-in-up"
                style={{ animationDelay: '100ms'}}
            >
                Sala VIP
            </h1>
            <p 
                className="text-muted-foreground mt-4 max-w-3xl text-lg md:text-xl animate-fade-in-up"
                style={{ animationDelay: '200ms'}}
            >
                Onde os negócios acontecem em outro nível. Tenha acesso exclusivo às ferramentas, contatos e estratégias mais poderosas da Black Shoppe.
            </p>

            <div 
                className="my-12 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
            >
                <FeatureCard 
                    icon={Users} 
                    title="Fornecedores VIP" 
                    description="Lista exclusiva de fornecedores com contatos diretos e produtos de alta demanda."
                    delay={400}
                />
                <FeatureCard 
                    icon={Target} 
                    title="Radar de Produtos" 
                    description="Painel com produtos em alta, oportunidades de lucro e tendências de mercado."
                    delay={500}
                    tag="EXCLUSIVO"
                />
                <FeatureCard 
                    icon={Palette} 
                    title="Banco de Criativos" 
                    description="Templates e vídeos de alta conversão para seus anúncios, prontos para usar e vender."
                    delay={600}
                />
                 <FeatureCard 
                    icon={Wrench} 
                    title="Ferramentas Secretas" 
                    description="Acesso Pro ao Buscador, Assistente Virtual e ao Método 6 para escalar seu negócio."
                    delay={700}
                />
            </div>
            
            <div className="w-full space-y-12 animate-fade-in-up" style={{ animationDelay: '800ms' }}>
                 {/* Aulas Exclusivas */}
                <div className="text-center">
                    <h2 className="text-3xl font-headline font-bold text-white soft-glow">Aulas Exclusivas VIP</h2>
                    <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Aulas práticas e de alto valor para você aplicar e ter resultados imediatos.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <LessonCard title="Tráfego Pago Eficiente" description="Aprenda a rodar campanhas que convertem sem desperdiçar dinheiro." />
                    <LessonCard title="Criativos em Vídeo" description="Crie vídeos curtos e impactantes que vendem qualquer produto." />
                    <LessonCard title="Página de Vendas Matadora" description="Estruture uma página que quebra objeções e convence o cliente." />
                    <Lesson_Card title="Precificação Estratégica" description="Técnicas para definir preços que maximizam seu lucro e competitividade." />
                </div>

                {/* Grupos e Ofertas */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
                     <div>
                        <h2 className="text-2xl font-headline font-bold text-white soft-glow text-left mb-4">Grupos de Networking</h2>
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                             <FeatureCard icon={MessageCircle} title="Grupo Geral VIP" description="Troca de contatos, dicas e oportunidades de negócio com a elite." delay={0} />
                             <FeatureCard icon={Zap} title="Grupos de Nicho" description="Conexões focadas em áreas específicas como eletrônicos, moda e mais." delay={100} />
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-headline font-bold text-white soft-glow text-left mb-4">Mini-Banners de Ofertas</h2>
                        <div className="relative aspect-video rounded-2xl overflow-hidden glassmorphism p-4 flex items-center justify-center border border-primary/30 shadow-lg">
                             <Image src="https://i.imgur.com/bpLhL0u.png" alt="Oferta Especial" fill className="object-cover opacity-20" />
                             <div className="relative text-center">
                                <h3 className="font-headline text-2xl font-bold text-primary soft-glow">OFERTA RELÂMPAGO</h3>
                                <p className="text-white">Smartwatch V9 com 30% OFF</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-16 animate-fade-in-up" style={{ animationDelay: '900ms' }}>
                 <Button 
                    size="lg" 
                    className="font-bold text-xl py-8 px-12 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-[0_0_25px_#fBBF2480] transition-all transform hover:scale-105 active:scale-95 hover:shadow-[0_0_35px_#fBBF24]"
                >
                    Explorar Conteúdo VIP
                    <ArrowRight className="ml-3 w-7 h-7"/>
                </Button>
            </div>
        </div>

      </main>
    </div>
  );
}

// Renomeei para evitar conflito de nome de variável, um erro comum em React.
const Lesson_Card = LessonCard;

    