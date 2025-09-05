
"use client";

import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { FrenteiroCard } from "./FrenteiroCard";
import { cn } from "@/lib/utils";

type Frenteiro = {
  name: string;
  role: string;
  avatar: string;
};

type FrenteiroCarouselProps = {
  frenteiros: Frenteiro[];
};

export function FrenteiroCarousel({ frenteiros }: FrenteiroCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const [dots, setDots] = React.useState<number[]>([]);

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setDots(api.scrollSnapList());
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
     api.on("reInit", () => {
      setDots(api.scrollSnapList());
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="relative w-full py-8">
       {/* Efeito de partículas no fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse animation-delay-400" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <Carousel
        setApi={setApi}
        opts={{
          align: "center",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4 py-4">
          {frenteiros.map((frenteiro, index) => (
            <CarouselItem
              key={index}
              className="pl-4 basis-[80%] md:basis-[40%] lg:basis-[30%] flex justify-center"
            >
              <FrenteiroCard frenteiro={frenteiro} isActive={index === current} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2" />
      </Carousel>
      
      {/* Indicadores de posição */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {dots.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === current ? "w-6 bg-primary neon-orange-box-shadow" : "w-2 bg-muted/50 hover:bg-muted"
            )}
            aria-label={`Ir para o perfil ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
