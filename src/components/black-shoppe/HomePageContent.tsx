
import { Button } from "@/components/ui/button";
import { products, niches } from "@/lib/placeholder-data";
import { ChevronRight, Users } from "lucide-react";
import Image from "next/image";
import { ProductCarousel } from "./ProductCarousel";
import { NicheCarousel } from "./NicheCarousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { VideoCard } from "./VideoCard";
import { GroupCarousel } from "./GroupCarousel";


const ProfileCard = ({ name, role, avatar }: { name: string; role: string; avatar: string }) => (
    <div className="group relative flex flex-col items-center text-center p-6 bg-card/80 rounded-lg border border-white/10 transition-all duration-300 hover:bg-card hover:shadow-primary/20 w-60 flex-shrink-0">
        <div className="relative h-24 w-24 rounded-full mb-4 border-2 border-primary/50 transition-all duration-300 group-hover:scale-110 group-hover:border-primary">
            <div className="absolute top-1 right-1 h-3 w-3 rounded-full bg-green-500 border-2 border-background animate-pulse z-10" />
            <Image src={avatar} alt={name} fill className="object-cover rounded-full" />
        </div>
        <h3 className="font-headline text-xl font-medium text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
    </div>
);

const aulasBlackShoppe = [
    {
      title: "Marketing de Influência",
      thumbnail: "https://picsum.photos/seed/aula1/600/400",
      duration: "45:10"
    },
    {
      title: "Copywriting para Vendas",
      thumbnail: "https://picsum.photos/seed/aula2/600/400",
      duration: "32:20"
    },
    {
      title: "Tráfego Pago Inteligente",
      thumbnail: "https://picsum.photos/seed/aula3/600/400",
      duration: "58:00"
    },
    {
        title: "Branding e Identidade Visual",
        thumbnail: "https://picsum.photos/seed/aula4/600/400",
        duration: "28:45"
    },
     {
      title: "Destravando o Instagram",
      thumbnail: "https://picsum.photos/seed/mkt1/600/400",
      duration: "12:34"
    },
    {
      title: "Anúncios no TikTok",
      thumbnail: "https://picsum.photos/seed/mkt3/600/400",
      duration: "18:55"
    }
];
  
const aulasMetodo6 = [
    {
        title: "Encontrando Fornecedores com IA",
        thumbnail: "https://picsum.photos/seed/metodo1/600/400",
        duration: "1:10:30"
    },
    {
        title: "Escalabilidade de Estoque Preditiva",
        thumbnail: "https://picsum.photos/seed/metodo2/600/400",
        duration: "48:15"
    },
    {
        title: "Negociação Automatizada com Agentes IA",
        thumbnail: "https://picsum.photos/seed/metodo3/600/400",
        duration: "55:50"
    },
    {
        title: "Buscadores de Promoção como Vantagem",
        thumbnail: "https://picsum.photos/seed/metodo4/600/400",
        duration: "35:40"
    },
     {
      title: "Funil de Vendas Infalível",
      thumbnail: "https://picsum.photos/seed/mkt4/600/400",
      duration: "32:00"
    },
    {
      title: "Criando uma Marca Forte",
      thumbnail: "https://picsum.photos/seed/mkt5/600/400",
      duration: "21:40"
    }
];

const networkingGroups = [
  { imageUrl: "https://imgur.com/cTnbDvv.png", members: 12500, likes: 2300 },
  { imageUrl: "https://imgur.com/pKdzFW8.png", members: 8900, likes: 1800 },
  { imageUrl: "https://imgur.com/s2RYUUB.png", members: 23800, likes: 4200 },
  { imageUrl: "https://imgur.com/WjETyn0.png", members: 17200, likes: 3100 },
  { imageUrl: "https://imgur.com/6aEiV04.png", members: 5600, likes: 1200 },
  { imageUrl: "https://imgur.com/4MMk4PO.png", members: 9400, likes: 1900 },
  { imageUrl: "https://imgur.com/vUOfqXD.png", members: 11200, likes: 2500 },
  { imageUrl: "https://imgur.com/3LIrFnv.png", members: 7800, likes: 1500 },
  { imageUrl: "https://imgur.com/a1gMIpz.png", members: 32000, likes: 5800 },
  { imageUrl: "https://imgur.com/4B7grlV.png", members: 15500, likes: 2900 },
  { imageUrl: "https://imgur.com/o6PSZwA.png", members: 4200, likes: 950 },
];

export function HomePageContent() {
  const nichesWithImages = niches.filter(niche => niche.imageUrl);

  return (
    <div className="flex-1 w-full space-y-12 md:space-y-16 py-12 md:py-16">
      
      {/* CATEGORIAS */}
      <section className="space-y-4 animate-fade-in-up">
        <div className="px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text card-shine-effect">
                Categorias
            </h1>
             <p className="text-lg text-muted-foreground font-light tracking-wide max-w-2xl">
                Explore os nichos mais lucrativos e encontre fornecedores exclusivos.
            </p>
        </div>
        <NicheCarousel niches={nichesWithImages} />
      </section>

      {/* GRUPOS NETWORKING DA BLACK SHOPPE */}
      <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <div className="px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text card-shine-effect">
                GRUPOS NETWORKING DA BLACK SHOPPE
            </h1>
            <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
              Fornecedores, varejistas e atacadistas conversam entre si, compartilhando estratégias e oportunidades de mercado.
            </p>
        </div>
        <GroupCarousel groups={networkingGroups} />
      </section>

      {/* AULAS DA BLACK SHOPPE */}
      <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
        <div className="px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text card-shine-effect">
                AULAS DA BLACK SHOPPE
            </h1>
            <p className="text-lg text-muted-foreground font-light tracking-wide max-w-2xl">
                Estratégias de marketing, vendas e branding para sua marca decolar.
            </p>
        </div>
        <div className="relative">
            <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
                <CarouselContent className="-ml-2">
                    {aulasBlackShoppe.map((aula, index) => (
                        <CarouselItem key={index} className="pl-4 basis-auto">
                            <VideoCard
                                title={aula.title}
                                thumbnail={aula.thumbnail}
                                duration={aula.duration}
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
      <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
        <div className="px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text card-shine-effect">
                O MÉTODO 6
            </h1>
            <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
                A estratégia exclusiva da Black Shoppe que ensina você a virar fornecedor em menos de 4 meses, usando IAs e buscadores de promoção como suporte para alavancar seu estoque.
            </p>
        </div>
        <div className="relative">
            <Carousel opts={{ align: "start", dragFree: true }} className="w-full">
                <CarouselContent className="-ml-2">
                    {aulasMetodo6.map((aula, index) => (
                         <CarouselItem key={index} className="pl-4 basis-auto">
                            <VideoCard
                                title={aula.title}
                                thumbnail={aula.thumbnail}
                                duration={aula.duration}
                            />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
            </Carousel>
        </div>
      </section>


      {/* Produtos Premium */}
      <section className="space-y-4 animate-fade-in-up" style={{ animationDelay: '500ms' }}>
         <div className="px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">🔥 Produtos Premium 🔥</h2>
            <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
                Os mais vendidos e desejados do mercado, escolhidos a dedo pela Black Shoppe.
            </p>
        </div>
        <ProductCarousel products={products.slice(0, 8)} />
      </section>

      {/* Frenteiros */}
      <section className="space-y-6 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
        <div className="px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2 text-white soft-glow">🚛 Frenteiros Black Shoppe</h2>
           <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
            Eles são quem conectam você aos melhores negócios e trazem mercadorias direto para suas mãos.
          </p>
        </div>
        <div className="relative px-4 md:px-8">
            <Carousel
                opts={{
                align: "start",
                dragFree: true,
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-4">
                    <CarouselItem className="pl-4 basis-auto"><ProfileCard name="Carlos Silva" role="Especialista em Eletrônicos" avatar="https://picsum.photos/seed/frenteiro1/200/200" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><ProfileCard name="Juliana Costa" role="Moda e Acessórios" avatar="https://picsum.photos/seed/frenteiro2/200/200" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><ProfileCard name="Ricardo Alves" role="Cargas Pesadas" avatar="https://picsum.photos/seed/frenteiro3/200/200" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><ProfileCard name="Mariana Lima" role="Importados Diversos" avatar="https://picsum.photos/seed/frenteiro4/200/200" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><ProfileCard name="Bruno Rocha" role="Tecnologia e Vapes" avatar="https://picsum.photos/seed/frenteiro5/200/200" /></CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
            </Carousel>
        </div>
        <div className="text-center px-4 md:px-8">
            <Button size="lg" className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">Ver todos os frenteiros <ChevronRight className="ml-2" /></Button>
        </div>
      </section>

      {/* Fornecedores Paraguay */}
      <section className="space-y-4 animate-fade-in-up" style={{ animationDelay: '700ms' }}>
        <div className="px-4 md:px-8">
            <div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">💵 Fornecedores Paraguay</h2>
                <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
                  Produtos a preços extremamente baixos em dólar. Para retirar, conte com os frenteiros.
                </p>
            </div>
        </div>
         <ProductCarousel products={products.filter(p => p.category === 'Eletrônicos').slice(0, 4).map(p => ({...p, price: p.price / 5, currency: 'USD'}))} />
      </section>
      
      {/* Grupos de Networking Antigo - Removido */}
       <section className="space-y-6 hidden animate-fade-in-up" style={{ animationDelay: '800ms' }}>
        <div className="px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">🤝 Networking Bombando</h2>
            <p className="text-lg text-muted-foreground font-light tracking-wide max-w-3xl">
              Conecte-se com grupos ativos por nicho, troque contatos e feche negócios.
            </p>
        </div>
        <div className="relative px-4 md:px-8">
            <Carousel
                opts={{
                align: "start",
                dragFree: true,
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-4">
                    <CarouselItem className="pl-4 basis-auto"><div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10 w-72 flex-shrink-0"><Users className="w-10 h-10 text-primary" /><h3 className="font-headline text-xl mt-3">Eletrônicos Master</h3><p className="text-sm text-muted-foreground">12.500 membros</p></div></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10 w-72 flex-shrink-0"><Users className="w-10 h-10 text-primary" /><h3 className="font-headline text-xl mt-3">Vapor & Pods Brasil</h3><p className="text-sm text-muted-foreground">23.800 membros</p></div></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10 w-72 flex-shrink-0"><Users className="w-10 h-10 text-primary" /><h3 className="font-headline text-xl mt-3">Fashion Hub</h3><p className="text-sm text-muted-foreground">8.900 membros</p></div></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10 w-72 flex-shrink-0"><Users className="w-10 h-10 text-primary" /><h3 className="font-headline text-xl mt-3">Importa Club</h3><p className="text-sm text-muted-foreground">17.200 membros</p></div></CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
            </Carousel>
        </div>
        <div className="text-center mt-12 px-4 md:px-8">
            <Button size="lg" className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">Ver todos os grupos <ChevronRight className="ml-2" /></Button>
        </div>
      </section>
    </div>
  );
}

    