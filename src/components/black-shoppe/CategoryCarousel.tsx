
"use client"

import * as React from "react"
import useEmblaCarousel, { type CarouselApi } from 'embla-carousel-react'
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { cn } from "@/lib/utils"

type CategoryCarouselProps = {
  images: string[];
};

export function CategoryCarousel({ images }: CategoryCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'center',
    loop: true,
    skipSnaps: false,
  });
  const [current, setCurrent] = React.useState(0)
  
  const scrollPrev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  React.useEffect(() => {
    if (!emblaApi) return
    setCurrent(emblaApi.selectedScrollSnap())
    emblaApi.on("select", () => {
      setCurrent(emblaApi.selectedScrollSnap())
    })
  }, [emblaApi])

  return (
    <div className="relative w-full flex flex-col items-center">
      <div className="overflow-hidden w-full" ref={emblaRef}>
        <div className="flex">
          {images.map((src, index) => (
            <div 
              key={index} 
              className={cn(
                "relative flex-shrink-0 flex-grow-0 basis-[80%] md:basis-[60%] lg:basis-[50%] transition-all duration-500 ease-in-out mx-4",
                index === current ? "opacity-100" : "opacity-50 scale-90 blur-sm"
              )}
            >
              <div className={cn(
                "aspect-[16/7] w-full overflow-hidden rounded-2xl shadow-2xl transition-all duration-500",
                 index === current ? "shadow-primary/40" : "shadow-black/50"
              )}>
                 <Image
                    src={src}
                    alt={`Categoria ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 80vw, (max-width: 1200px) 60vw, 50vw"
                    className="object-cover object-center"
                  />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between px-4 md:px-12">
        <Button onClick={scrollPrev} size="icon" variant="ghost" className="rounded-full bg-background/30 backdrop-blur-sm hover:bg-primary/50 h-12 w-12">
          <ArrowLeft className="w-6 h-6"/>
        </Button>
        <Button onClick={scrollNext} size="icon" variant="ghost" className="rounded-full bg-background/30 backdrop-blur-sm hover:bg-primary/50 h-12 w-12">
          <ArrowRight className="w-6 h-6"/>
        </Button>
      </div>
    </div>
  )
}
