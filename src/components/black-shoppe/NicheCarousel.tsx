
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Niche } from "@/lib/placeholder-data"
import { NicheCard } from "./NicheCard"
import { cn } from "@/lib/utils"

type NicheCarouselProps = {
  niches: Omit<Niche, 'iconName' | 'isHot' | 'isPromo' | 'description'>[];
};

export function NicheCarousel({ niches }: NicheCarouselProps) {
  return (
    <div className="relative px-4 md:px-8">
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {niches.map((niche, index) => (
            <CarouselItem key={index} className="pl-4 basis-auto">
              <div className="p-1">
                <NicheCard niche={niche} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:flex" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:flex" />
      </Carousel>
    </div>
  )
}
