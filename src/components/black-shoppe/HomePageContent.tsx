
"use client"
import { Button } from "@/components/ui/button";
import { products, niches, courses } from "@/lib/placeholder-data";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import dynamic from 'next/dynamic'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { VideoCard } from "./VideoCard";
import { ProductCarousel } from "./ProductCarousel";
import { ServiceCard } from "./ServiceCard";
import { Bot, Search, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Input } from "../ui/input";

// Lazy load carousels
const GroupCarousel = dynamic(() => import('./GroupCarousel').then(m => m.GroupCarousel), { ssr: false });
const FrenteiroCarousel = dynamic(() => import('./FrenteiroCarousel').then(m => m.FrenteiroCarousel), { ssr: false });


const frenteiros = [
    { name: "Carlos Silva", role: "Especialista em Eletrônicos", avatar: "https://picsum.photos/seed/frenteiro1/200/200" },
    { name: "Juliana Costa", role: "Moda e Acessórios", avatar: "https://picsum.photos/seed/frenteiro2/200/200" },
    { name: "Ricardo Alves", role: "Cargas Pesadas", avatar: "https://picsum.photos/seed/frenteiro3/200/200" },
    { name: "Mariana Lima", role: "Importados Diversos", avatar: "https://picsum.photos/seed/frenteiro4/200/200" },
    { name: "Bruno Rocha", role: "Tecnologia e Vapes", avatar: "https://picsum.photos/seed/frenteiro5/200/200" },
];
  
const aulasMetodo6 = [
    {
        id: "metodo-1",
        slug: "encontrando-fornecedores-lucrativos",
        title: "Encontrando Fornecedores Lucrativos",
        description: "Como identificar fornecedores confiáveis no Brás, Paraguai e China.\nUso de buscadores de promoção e ferramentas online para descobrir ofertas escondidas.\nAvaliação de margem de lucro e qualidade do produto antes de comprar.",
        thumbnail: "https://picsum.photos/seed/metodo1/600/400",
    },
    {
        id: "metodo-2",
        slug: "automatizando-pesquisas-com-ias",
        title: "Automatizando Pesquisas com IAs",
        description: "Como usar IAs para analisar tendências de mercado e produtos em alta.\nCriação de alertas automáticos para promoções e novos fornecedores.\nOtimização de tempo usando scripts e ferramentas inteligentes para rastrear preços.",
        thumbnail: "https://picsum.photos/seed/metodo2/600/400",
    },
    {
        id: "metodo-3",
        slug: "alavancando-estoque-e-vendas",
        title: "Alavancando Estoque e Planejamento de Vendas",
        description: "Estratégias de precificação rápida e inteligente para revenda.\nPlanejamento de estoque baseado em demanda e tendências de vendas.\nComo organizar logística e manter o fluxo de produtos sem risco de perda.",
        thumbnail: "https://picsum.photos/seed/metodo3/600/400",
    },
    {
        id: "metodo-4",
        slug: "estrategias-avancadas-de-venda",
        title: "Estratégias Avançadas de Venda",
        description: "Como cadastrar produtos rapidamente em marketplaces famosos e lojas próprias.\nTécnicas de marketing e tráfego para acelerar vendas de forma escalável.\nUso de anúncios pagos, Instagram, TikTok e redes sociais como suporte às vendas.",
        thumbnail: "https://picsum.photos/seed/metodo4/600/400",
    },
];

const networkingGroups = [
  { imageUrl: "https://imgur.com/cTnbDvv.png", members: 12500, likes: 2300, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/pKdzFW8.png", members: 8900, likes: 1800, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/s2RYUUB.png", members: 23800, likes: 4200, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/WjETyn0.png", members: 17200, likes: 3100, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/6aEiV04.png", members: 5600, likes: 1200, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/4MMk4PO.png", members: 9400, likes: 1900, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/vUOfqXD.png", members: 11200, likes: 2500, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/3LIrFnv.png", members: 7800, likes: 1500, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/a1gMIpz.png", members: 32000, likes: 5800, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/4B7grlV.png", members: 15500, likes: 2900, whatsappLink: "https://chat.whatsapp.com/" },
  { imageUrl: "https://imgur.com/o6PSZwA.png", members: 4200, likes: 950, whatsappLink: "https://chat.whatsapp.com/" },
];

export function HomePageContent() {

  return (
    <div className="flex-1 w-full space-y-16 md:space-y-24 py-16 md:py-24">
      
      {/* GRUPOS NETWORKING DA BLACK SHOPPE */}
      <section className="space-y-8">
        <div className="text-center px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text animate-fade-in-up">
                GRUPOS NETWORKING DA BLACK SHOPPE
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
              Fornecedores, varejistas e atacadistas conversam entre si, compartilhando estratégias e oportunidades de mercado.
            </p>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          <GroupCarousel groups={networkingGroups} />
        </div>
      </section>

      {/* AULAS DA BLACK SHOPPE */}
      <section className="space-y-8">
        <div className="text-center px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text animate-fade-in-up">
                AULAS DA BLACK SHOPPE
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                Estratégias de marketing, vendas e branding para sua marca decolar.
            </p>
        </div>
        <div className="relative animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
                <CarouselContent className="-ml-2">
                    {courses.map((course) => (
                        <CarouselItem key={course.id} className="pl-4 basis-auto">
                            <VideoCard
                                title={course.title}
                                thumbnail={course.thumbnail}
                                href={`/servicos/aulas-black/${course.slug}`}
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
            </Carousel>
        </div>
      </section>

      {/* AULAS DO MÉTODO 6 */}
      <section className="space-y-8">
        <div className="text-center px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text animate-fade-in-up">
                O MÉTODO 6
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                A estratégia exclusiva da Black Shoppe que ensina você a virar fornecedor em menos de 4 meses, usando IAs e buscadores de promoção como suporte para alavancar seu estoque.
            </p>
        </div>
        <div className="relative animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
                <CarouselContent className="-ml-2">
                    {aulasMetodo6.map((aula) => (
                         <CarouselItem key={aula.id} className="pl-4 basis-auto">
                            <VideoCard
                                title={aula.title}
                                thumbnail={aula.thumbnail}
                                href={`/servicos/metodo-6`}
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
            </Carousel>
        </div>
      </section>

      {/* Frenteiros */}
      <section className="space-y-8">
        <div className="text-center px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow animate-fade-in-up">🚛 Frenteiros Black Shoppe</h2>
           <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            Eles são quem conectam você aos melhores negócios e trazem mercadorias direto para suas mãos.
          </p>
        </div>
        <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
            <FrenteiroCarousel frenteiros={frenteiros} />
        </div>
        <div className="text-center px-4 md:px-8 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <Button size="lg" className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">Ver todos os frenteiros <ChevronRight className="ml-2" /></Button>
        </div>
      </section>

      {/* Ferramentas Black Shoppe */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text animate-fade-in-up">
                Nossas Ferramentas
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                Serviços exclusivos para potencializar suas estratégias e maximizar seus resultados.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Assistente Virtual Card */}
            <div className="animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                <Link href="/servicos/assistente-virtual" className="group h-full flex">
                    <div className="relative glassmorphism rounded-2xl p-8 border border-white/10 flex flex-col flex-grow transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="p-3 rounded-full bg-primary/10 border-2 border-primary/30 shadow-[0_0_15px_hsl(var(--primary)/0.4)]">
                                <Bot className="w-8 h-8 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-headline text-2xl font-bold text-white neon-orange-text-subtle">Assistente Virtual</h3>
                                <p className="text-muted-foreground">Seu coach de IA para resolver qualquer problema em sua empresa.</p>
                            </div>
                        </div>
                        
                        <div className="flex-grow space-y-3 rounded-lg bg-black/20 p-4 border border-white/5">
                            <p className="text-sm text-foreground">Como posso melhorar meu fluxo de caixa?</p>
                            <p className="text-sm text-foreground p-3 rounded-lg bg-primary/10 text-right self-end w-fit ml-auto">Me dê ideias para uma campanha de marketing.</p>
                             <p className="text-sm text-foreground">Qual a melhor forma de negociar com fornecedores?</p>
                        </div>

                        <div className="mt-6 flex items-center justify-between gap-4 rounded-full p-2 bg-input border border-border">
                            <p className="text-sm text-muted-foreground ml-4">Comece com uma pergunta...</p>
                            <Button size="icon" className="rounded-full bg-primary flex-shrink-0 neon-orange-box-shadow">
                                <ArrowRight className="w-5 h-5" />
                            </Button>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Buscador de Promoções Card */}
            <div className="animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                <Link href="/servicos/buscador-promocoes" className="group h-full flex">
                    <div className="relative glassmorphism rounded-2xl p-8 border border-white/10 flex flex-col flex-grow justify-between text-center items-center transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                        <div className="p-4 rounded-full bg-primary/10 border-2 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.5)]">
                            <Search className="w-12 h-12 text-primary" />
                        </div>
                        <div className="my-6">
                            <h3 className="font-headline text-2xl font-bold text-white neon-orange-text-subtle">Buscador de Promoções</h3>
                            <p className="text-muted-foreground mt-2 max-w-sm">A rua dos maiores centros de comercialização na palma da sua mão. Encontre a melhor promoção em mais de 300 locais.</p>
                        </div>
                        <Button className="w-full font-bold uppercase tracking-wider bg-primary/10 text-primary border border-primary/50 transition-all transform group-hover:bg-primary group-hover:text-primary-foreground group-hover:neon-orange-box-shadow active:scale-95">
                            Acessar Agora
                            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                    </div>
                </Link>
            </div>
        </div>
      </section>

    </div>
  );
}
