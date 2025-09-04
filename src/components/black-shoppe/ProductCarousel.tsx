

"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Product } from "@/lib/placeholder-data"
import { ProductCard } from "./ProductCard"
import { cn } from "@/lib/utils"

type ProductCarouselProps = {
  products: (Product & { currency?: string })[];
};

export function ProductCarousel({ products }: ProductCarouselProps) {
  return (
    <div className="relative px-4 md:px-8">
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-1">
          {products.map((product, index) => (
            <CarouselItem key={index} className="pl-2 basis-auto">
              <div className="p-1">
                <ProductCard product={{ ...product, id: index }} variant="compact" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
      </Carousel>
    </div>
  )
}
