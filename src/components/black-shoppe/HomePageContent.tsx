

import { Button } from "@/components/ui/button";
import { products, suppliers, niches } from "@/lib/placeholder-data";
import { ChevronRight, PlayCircle, Users } from "lucide-react";
import Image from "next/image";
import { ProductCarousel } from "./ProductCarousel";
import { NicheCarousel } from "./NicheCarousel";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const VideoCard = ({
  thumbnail,
  title,
}: {
  thumbnail: string;
  title: string;
}) => (
  <div className="group relative aspect-video overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-primary/30 flex-shrink-0 w-80">
    <Image
      src={thumbnail}
      alt={title}
      fill
      className="object-cover"
      data-ai-hint="online course"
    />
    <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/20" />
    <div className="absolute inset-0 flex items-center justify-center">
      <PlayCircle className="w-16 h-16 text-white/70 transition-all duration-300 group-hover:text-white group-hover:scale-110 drop-shadow-[0_2px_10px_hsl(var(--primary)/0.5)]" />
    </div>
    <div className="absolute bottom-0 left-0 p-4">
      <h3 className="font-headline text-xl text-white font-bold soft-glow">
        {title}
      </h3>
    </div>
  </div>
);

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

const GroupCard = ({ name, members, icon }: { name: string, members: number, icon: React.ReactNode }) => (
    <div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10 w-72 flex-shrink-0">
        {icon}
        <h3 className="font-headline text-xl mt-3">{name}</h3>
        <p className="text-sm text-muted-foreground">{members.toLocaleString('pt-BR')} membros</p>
    </div>
);

const MascotSection = ({
    mascotImage,
    speechBubble,
    imageClassName,
    bubbleClassName,
  }: {
    mascotImage: string;
    speechBubble: string;
    imageClassName?: string;
    bubbleClassName?: string;
  }) => (
    <div className="relative mb-6 animate-fade-in-up">
      <Image
        src={mascotImage}
        alt="Mascote Black Shoppe"
        width={150}
        height={150}
        className={imageClassName}
      />
      <div className={`absolute glassmorphism p-3 px-4 rounded-full border border-white/10 text-sm animate-fade-in-up ${bubbleClassName}`}>
        {speechBubble}
      </div>
    </div>
  );

export function HomePageContent() {
  const nichesWithImages = niches.filter(niche => niche.imageUrl);

  return (
    <div className="flex-1 w-full space-y-12 md:space-y-16 py-12 md:py-16">
      
      {/* CATEGORIAS */}
      <section className="space-y-4">
        <div className="px-4 md:px-8 flex items-center justify-between">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text">
                Categorias
            </h1>
             <MascotSection 
                mascotImage="https://i.imgur.com/9JeSwBa.png"
                speechBubble="Explore nossos nichos mais quentes!"
                imageClassName="drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)] w-32 h-32"
                bubbleClassName="-top-8 right-32"
             />
        </div>
        <NicheCarousel niches={nichesWithImages} />
      </section>

      {/* AULAS DA BLACK SHOPPE */}
      <section className="space-y-4">
        <div className="px-4 md:px-8 flex items-center justify-between">
            <h1 className="text-4xl md:text-5xl font-headline font-bold uppercase neon-orange-text">
                AULAS DA BLACK SHOPPE
            </h1>
            <MascotSection 
                mascotImage="https://i.imgur.com/InDTaCa.png"
                speechBubble="Essas aulas vão mudar o seu jogo!"
                imageClassName="drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)] w-36 h-36"
                bubbleClassName="-top-4 right-36"
             />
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
                    <CarouselItem className="pl-4 basis-auto"><VideoCard thumbnail="https://picsum.photos/seed/aula1/600/400" title="Importação Simplificada" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><VideoCard thumbnail="https://picsum.photos/seed/aula2/600/400" title="Negociação com Fornecedores" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><VideoCard thumbnail="https://picsum.photos/seed/aula3/600/400" title="Logística e Fretes" /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><VideoCard thumbnail="https://picsum.photos/seed/aula4/600/400" title="Tributação para E-commerce" /></CarouselItem>
                </CarouselContent>
                <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
                <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
            </Carousel>
        </div>
      </section>

      {/* Produtos Premium */}
      <section className="space-y-4">
         <div className="px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">🔥 Produtos Premium 🔥</h2>
            <p className="text-muted-foreground text-lg max-w-3xl">
                Os mais vendidos e desejados do mercado, escolhidos a dedo pela Black Shoppe.
            </p>
        </div>
        <ProductCarousel products={products.slice(0, 8)} />
      </section>

      {/* Frenteiros */}
      <section className="space-y-6">
        <div className="px-4 md:px-8">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-2 text-white soft-glow">🚛 Frenteiros Black Shoppe</h2>
          <p className="text-muted-foreground text-lg max-w-3xl">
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
      <section className="space-y-4">
        <div className="px-4 md:px-8 flex items-center justify-between">
            <div>
                <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">💵 Fornecedores Paraguay</h2>
                <p className="text-muted-foreground text-lg max-w-3xl">
                  Produtos a preços extremamente baixos em dólar. Para retirar, conte com os frenteiros.
                </p>
            </div>
             <MascotSection 
                mascotImage="https://i.imgur.com/lOmxGhh.png"
                speechBubble="Os melhores preços em dólar estão aqui!"
                imageClassName="drop-shadow-[0_5px_15px_rgba(0,0,0,0.6)] w-36 h-36"
                bubbleClassName="-top-4 -left-48"
             />
        </div>
         <ProductCarousel products={products.filter(p => p.category === 'Eletrônicos').slice(0, 4).map(p => ({...p, price: p.price / 5, currency: 'USD'}))} />
      </section>
      
      {/* Grupos de Networking */}
       <section className="space-y-6">
        <div className="px-4 md:px-8">
            <h2 className="text-3xl md:text-4xl font-headline font-bold text-white soft-glow">🤝 Networking Bombando</h2>
            <p className="text-muted-foreground text-lg max-w-3xl">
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
                    <CarouselItem className="pl-4 basis-auto"><GroupCard name="Eletrônicos Master" members={12500} icon={<Users className="w-10 h-10 text-primary" />} /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><GroupCard name="Vapor & Pods Brasil" members={23800} icon={<Users className="w-10 h-10 text-primary" />} /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><GroupCard name="Fashion Hub" members={8900} icon={<Users className="w-10 h-10 text-primary" />} /></CarouselItem>
                    <CarouselItem className="pl-4 basis-auto"><GroupCard name="Importa Club" members={17200} icon={<Users className="w-10 h-10 text-primary" />} /></CarouselItem>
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
