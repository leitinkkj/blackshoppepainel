
'use client';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Play } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { NetflixModuleCard } from "./NetflixModuleCard";

const modules = [
  { title: "Estratégias de Vendas", thumbnailUrl: "https://i.imgur.com/A5IYcDw.png" },
  { title: "Marketing Digital", thumbnailUrl: "https://i.imgur.com/FVCmtrS.png" },
  { title: "Design e Branding", thumbnailUrl: "https://i.imgur.com/nLCUTHa.png" },
  { title: "Crescimento de Negócios", thumbnailUrl: "https://i.imgur.com/hzJCSHu.png" },
  { title: 'Copywriting para Vendas', thumbnailUrl: 'https://i.imgur.com/aew085y.png' },
  { title: 'Tráfego Pago Inteligente', thumbnailUrl: 'https://i.imgur.com/c9hbeGF.png' },
];

export function NetflixAulas() {
  return (
    <div className="relative w-full rounded-[30px] bg-[#0d0d0d] shadow-[0_0_20px_hsl(var(--primary)/0.3)] overflow-hidden p-4 md:p-8 lg:p-10">
      {/* Banner Superior */}
      <div className="relative h-[300px] md:h-[400px] w-full flex flex-col justify-center rounded-2xl overflow-hidden">
        <Image 
            src="https://i.imgur.com/9FXV9GU.png" 
            alt="Banner Aulas Black Shoppe"
            fill
            className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        <div className="relative z-10 p-6 md:p-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-wider neon-glow font-orbitron">
                Aulas Black Shoppe
            </h1>
            <p className="mt-4 text-sm md:text-base text-gray-300">
                Aprenda com os melhores conteúdos exclusivos da Black Shoppe para escalar seus negócios e dominar novas estratégias.
            </p>
            <div className="mt-6 flex items-center gap-4">
                <Button className="font-bold text-base md:text-lg bg-primary text-primary-foreground h-12 px-6 rounded-lg animate-button-pulse hover:bg-primary/90">
                    <Play className="w-6 h-6 mr-2 fill-current" />
                    Assistir Agora
                </Button>
                <Button variant="outline" className="font-bold text-base md:text-lg border-primary text-white h-12 px-6 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                    Ver Mais Tarde
                </Button>
            </div>
        </div>
      </div>

      {/* Carrossel de Módulos */}
      <div className="mt-8 md:mt-12">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Módulos Disponíveis</h2>
        <Carousel
            opts={{ align: 'start', loop: false }}
            className="w-full"
        >
            <CarouselContent className="-ml-4">
                {modules.map((mod, index) => (
                    <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5">
                        <NetflixModuleCard {...mod} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
        </Carousel>
      </div>
    </div>
  );
}
