
'use client';

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

type ShowcaseCarouselProps = {
  slides: {
    src: string;
    alt: string;
    title?: string;
    description?: string;
    textPosition?: 'left' | 'center' | 'right';
  }[]
}

export function ShowcaseCarousel({ slides }: ShowcaseCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <div className="w-full relative">
        <h2 
            className="relative inline-block text-5xl md:text-7xl font-headline font-bold text-white glitch-text uppercase mb-6"
            data-text="NOVIDADES"
        >
            NOVIDADES
        </h2>
        <Carousel 
            plugins={[plugin.current]}
            className="w-full h-[400px] md:h-[500px] rounded-2xl overflow-hidden border-2 border-primary/30 neon-orange-box-shadow"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
            opts={{ loop: true }}
        >
            <CarouselContent className="-ml-0 h-full">
                {slides.map((slide, index) => (
                <CarouselItem key={index} className="pl-0 h-full">
                    <div className="relative w-full h-full group">
                    <Image 
                        src={slide.src} 
                        alt={slide.alt} 
                        fill 
                        className="object-cover transition-transform duration-1000 ease-in-out group-hover:scale-105" 
                    />
                     <div className="showcase-noise" />
                    <div 
                        className={cn("absolute inset-0 z-10", {
                            "bg-gradient-to-r from-black/90 via-black/50 to-transparent": slide.textPosition === 'left',
                            "bg-gradient-to-t from-black/80 via-transparent to-black/30": slide.textPosition === 'center',
                            "bg-gradient-to-l from-black/80 via-black/50 to-transparent": slide.textPosition === 'right',
                            "bg-gradient-to-t from-black/70 via-transparent to-black/20": !slide.textPosition // default
                        })}
                    />

                    {slide.title && (
                        <div className={cn(
                            "absolute inset-0 z-20 flex flex-col justify-center text-white p-8 md:p-12 lg:p-16 max-w-sm md:max-w-md lg:max-w-lg", 
                            {
                                "items-start text-left": slide.textPosition === 'left',
                                "items-center text-center w-full": slide.textPosition === 'center',
                                "items-end text-right ml-auto": slide.textPosition === 'right'
                            }
                        )}>
                            <h3 className="font-headline text-3xl md:text-4xl lg:text-5xl font-bold uppercase neon-glow mb-4" data-text={slide.title}>{slide.title}</h3>
                            {slide.description && <p className="text-sm md:text-base text-white/80">{slide.description}</p>}
                            <Button className="mt-6 font-bold animate-button-pulse">
                                Ver Novidade
                                <ArrowRight className="ml-2 h-5 w-5"/>
                            </Button>
                        </div>
                    )}

                    </div>
                </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-30" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-30" />
        </Carousel>
    </div>
  )
}
