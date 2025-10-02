'use client';

import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Crown, Users, Target, Wrench, ArrowRight, Video, MessageCircle, Zap, Palette, Flame, Lock } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';

const FeatureCard = ({ icon: Icon, title, description, delay, tag }: { icon: React.ElementType, title: string, description: string, delay: number, tag?: string }) => (
    <div 
        className="relative group glassmorphism p-6 rounded-2xl border border-white/10 flex flex-col items-center text-center animate-fade-in-up h-full transition-all duration-300 hover:border-primary/50 hover:shadow-primary/20 hover:shadow-2xl"
        style={{ animationDelay: `${delay}ms`}}
    >
        {tag && (
            <div className="absolute -top-3 right-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg neon-orange-box-shadow">
                {tag}
            </div>
        )}
        <div className="mb-4 rounded-full p-3 bg-primary/10 border-2 border-primary/30 shadow-[0_0_15px_hsl(var(--primary)/0.4)] transition-all duration-300 group-hover:scale-110">
            <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-headline text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm flex-grow">{description}</p>
    </div>
);

const LessonCard = ({ title, description, thumbnail }: { title: string, description: string, thumbnail: string }) => (
    <div className="group relative glassmorphism p-4 rounded-lg border border-white/10 flex flex-col items-start gap-4 h-full w-[300px] sm:w-80 flex-shrink-0 overflow-hidden transition-all duration-300 hover:scale-105 hover:border-primary/50">
        <div className="relative w-full h-32 rounded-md overflow-hidden mb-2">
            <Image src={thumbnail} alt={title} fill className="object-cover transition-transform duration-300 group-hover:scale-110"/>
             <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <Video className="w-10 h-10 text-white/70 group-hover:text-white transition-colors" />
            </div>
        </div>
        <div>
            <h4 className="font-headline text-base font-bold text-white">{title}</h4>
            <p className="text-muted-foreground text-xs">{description}</p>
        </div>
    </div>
);


export default function SalaVipPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main 
        className="flex-1 flex flex-col items-center p-4 md:p-8 w-full relative overflow-y-auto"
      >
        {/* Background Effects */}
        <div 
          className="absolute inset-0 bg-black/50 bg-blend-multiply"
          style={{
            backgroundImage: `url(${placeholderImages.backgrounds.salaVip})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 0,
          }}
        >
             <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center w-full max-w-7xl">
            <div className="relative mb-8 animate-fade-in-up flex flex-col items-center">
                <div className="relative w-64 h-64 md:w-[448px] md:h-[448px]">
                     <Image 
                        src={placeholderImages.mascot.vip}
                        fill
                        alt="Mascote Black Shoppe Mentor"
                        className="object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.7)]"
                    />
                </div>
               
                <h1 
                    className="-mt-16 md:-mt-32 text-5xl md:text-8xl font-headline font-bold uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 animate-fade-in-up"
                    style={{ animationDelay: '100ms'}}
                >
                    SALA VIP
                </h1>
                 <p 
                    className="text-muted-foreground mt-2 max-w-3xl text-base md:text-xl animate-fade-in-up"
                    style={{ animationDelay: '200ms'}}
                >
                    Onde os negócios acontecem em outro nível. Tenha acesso exclusivo às ferramentas, contatos e estratégias mais poderosas da Black Shoppe.
                </p>
            </div>


            <div 
                className="my-12 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
                    icon={Wrench} 
                    title="Ferramentas Secretas" 
                    description="Acesso Pro ao Buscador, Assistente Virtual e ao Método 6 para escalar seu negócio."
                    delay={600}
                />
            </div>
            
            <div className="w-full space-y-16 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
                 {/* Aulas Exclusivas */}
                <div className="text-center">
                    <h2 className="text-3xl md:text-4xl font-headline font-bold text-white uppercase soft-glow">Aulas <span className="neon-orange-text">Exclusivas</span></h2>
                    <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Aulas práticas e de alto valor para você aplicar e ter resultados imediatos.</p>
                </div>
                <div className="flex gap-6 pb-4 -mx-4 px-4 overflow-x-auto scrollbar-hide">
                    <LessonCard title="Tráfego Pago Eficiente" description="Aprenda a rodar campanhas que convertem sem desperdiçar dinheiro." thumbnail={placeholderImages.courses.vip_1} />
                    <LessonCard title="Criativos em Vídeo" description="Crie vídeos curtos e impactantes que vendem qualquer produto." thumbnail={placeholderImages.courses.vip_2} />
                    <LessonCard title="Página de Vendas Matadora" description="Estruture uma página que quebra objeções e convence o cliente." thumbnail={placeholderImages.courses.vip_3} />
                    <LessonCard title="Precificação Estratégica" description="Técnicas para definir preços que maximizam seu lucro e competitividade." thumbnail={placeholderImages.courses.vip_4} />
                </div>

                {/* Grupos e Ofertas */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                     <div className="space-y-4">
                        <h2 className="text-3xl font-headline font-bold text-white soft-glow text-center lg:text-left mb-4">Comunidade & Networking</h2>
                        <FeatureCard icon={MessageCircle} title="Grupo Geral VIP" description="Troca de contatos, dicas e oportunidades de negócio com a elite." delay={0} />
                        <FeatureCard icon={Zap} title="Grupos de Nicho" description="Conexões focadas em áreas específicas como eletrônicos, moda e mais." delay={100} />
                    </div>
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-amber-500 rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                        <div className="relative aspect-video rounded-2xl overflow-hidden glassmorphism p-4 flex items-center justify-center border border-primary/30 shadow-lg">
                             <Image src={placeholderImages.backgrounds.ofertaEspecial} alt="Oferta Especial" fill className="object-cover opacity-10 group-hover:opacity-20 transition-opacity" />
                             <div className="relative text-center">
                                <h3 className="font-headline text-3xl font-bold text-primary glitch-text" data-text="OFERTA RELÂMPAGO">OFERTA RELÂMPAGO</h3>
                                <p className="text-white mt-2 text-lg">Smartwatch V9 com 30% OFF</p>
                                <p className="text-xs text-amber-300">Exclusivo para membros VIP</p>
                             </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-24 animate-fade-in-up" style={{ animationDelay: '900ms' }}>
                 <Button 
                    size="lg" 
                    disabled
                    className="font-bold text-xl py-8 px-12 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black shadow-[0_0_25px_#fBBF2480] transition-all transform disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    <Lock className="mr-3 w-7 h-7"/>
                    Em Breve
                </Button>
            </div>
        </div>

      </main>
    </div>
  );
}
