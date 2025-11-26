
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

type ImageCarouselProps = {
  slides: {
    src: string;
    alt: string;
    title?: string;
    description?: string;
    textPosition?: 'left' | 'center' | 'right';
  }[]
}

export function ImageCarousel({ slides }: ImageCarouselProps) {
  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <Carousel 
      plugins={[plugin.current]}
      className="w-full h-full"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
      opts={{ loop: true }}
    >
      <CarouselContent className="-ml-0 h-full">
        {slides.map((slide, index) => (
          <CarouselItem key={index} className="pl-0 h-full">
            <div className="relative w-full h-full">
              <Image 
                src={slide.src} 
                alt={slide.alt} 
                fill 
                className="object-cover" 
              />
              <div 
                className={cn("absolute inset-0", {
                    "bg-gradient-to-r from-black/80 via-black/50 to-transparent": slide.textPosition === 'left',
                    "bg-gradient-to-t from-black/80 via-transparent to-black/30": slide.textPosition === 'center',
                    "bg-gradient-to-l from-black/80 via-black/50 to-transparent": slide.textPosition === 'right',
                    "bg-gradient-to-t from-black/50 via-transparent to-black/10": !slide.textPosition // default
                })}
              />

              {slide.title && (
                <div className={cn(
                    "absolute top-1/2 -translate-y-1/2 text-white z-10 p-8 max-w-sm md:max-w-md lg:max-w-lg", 
                    {
                        "left-0 text-left": slide.textPosition === 'left',
                        "left-1/2 -translate-x-1/2 text-center w-full px-4": slide.textPosition === 'center',
                        "right-0 text-right": slide.textPosition === 'right'
                    }
                )}>
                    <h2 className="font-headline text-2xl md:text-3xl font-bold neon-orange-text mb-2">{slide.title}</h2>
                    {slide.description && <p className="text-xs md:text-sm text-white/80">{slide.description}</p>}
                </div>
              )}

            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="left-4" />
      <CarouselNext className="right-4" />
    </Carousel>
  )
}
