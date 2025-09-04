
"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Product } from "@/lib/placeholder-data"
import { ShowcaseCard } from "./ShowcaseCard"

type ShowcaseCarouselProps = {
  products: (Product & { currency?: string })[];
};

export function ShowcaseCarousel({ products }: ShowcaseCarouselProps) {
  return (
    <div className="relative w-full">
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {products.map((product, index) => (
            <CarouselItem key={index} className="pl-4 basis-auto">
                <ShowcaseCard product={{ ...product, id: index }} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
