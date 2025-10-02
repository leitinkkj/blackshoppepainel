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
import Link from "next/link";
import placeholderImages from '@/app/lib/placeholder-images.json';

const modules = [
  { title: "Estratégias de Vendas", thumbnailUrl: placeholderImages.courses.estrategias_vendas, slug: "copywriting-para-vendas" },
  { title: "Marketing Digital", thumbnailUrl: placeholderImages.courses.mkt_digital, slug: "trafego-pago-inteligente" },
  { title: "Design e Branding", thumbnailUrl: placeholderImages.courses.design_branding, slug: "branding-e-identidade-visual" },
  { title: "Crescimento de Negócios", thumbnailUrl: placeholderImages.courses.crescimento_negocios, slug: "destravando-o-instagram" },
  { title: 'Copywriting para Vendas', thumbnailUrl: placeholderImages.courses.copywriting, slug: "copywriting-para-vendas" },
  { title: 'Tráfego Pago Inteligente', thumbnailUrl: placeholderImages.courses.trafego, slug: "trafego-pago-inteligente" },
];

export function NetflixAulas() {
  const featuredCourse = modules[0];
  return (
    <div 
      className="relative w-full rounded-2xl md:rounded-[30px] shadow-[0_0_20px_hsl(var(--primary)/0.3)] overflow-hidden p-4 md:p-8 lg:p-10 border border-border"
      style={{
          backgroundImage: `url(${placeholderImages.backgrounds.launcherWidgets})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      {/* Banner Superior */}
      <div className="relative h-[250px] md:h-[400px] w-full flex flex-col justify-center rounded-2xl overflow-hidden">
        <Image 
            src={placeholderImages.courses.banner_aulas}
            alt="Banner Aulas Black Shoppe"
            fill
            className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        <div className="relative z-10 p-4 sm:p-6 md:p-10 max-w-2xl">
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-white uppercase tracking-wider neon-glow font-orbitron">
                Aulas Black Shoppe
            </h1>
            <p className="mt-2 sm:mt-4 text-xs sm:text-base text-gray-300">
                Aprenda com os melhores conteúdos exclusivos da Black Shoppe para escalar seus negócios e dominar novas estratégias.
            </p>
            <div className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                <Link href={`/servicos/aulas-black/${featuredCourse.slug}`}>
                    <Button className="font-bold text-sm md:text-lg bg-primary text-primary-foreground h-10 sm:h-12 px-4 sm:px-6 rounded-lg animate-button-pulse hover:bg-primary/90">
                        <Play className="w-5 h-5 sm:w-6 sm:h-6 mr-2 fill-current" />
                        Assistir Agora
                    </Button>
                </Link>
                <Button variant="outline" className="font-bold text-sm md:text-lg border-primary text-white h-10 sm:h-12 px-4 sm:px-6 rounded-lg hover:bg-primary hover:text-primary-foreground transition-colors">
                    Ver Mais Tarde
                </Button>
            </div>
        </div>
      </div>

      {/* Carrossel de Módulos */}
      <div className="relative mt-6 md:mt-12">
        <h2 className="text-xl md:text-2xl font-bold text-white mb-4">Módulos Disponíveis</h2>
        <Carousel
            opts={{ align: 'start', loop: false }}
            className="w-full"
        >
            <CarouselContent className="-ml-4">
                {modules.map((mod, index) => (
                    <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5">
                        <Link href={`/servicos/aulas-black/${mod.slug}`}>
                          <NetflixModuleCard {...mod} />
                        </Link>
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-8 hidden sm:flex" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-8 hidden sm:flex" />
        </Carousel>
      </div>
    </div>
  );
}
