
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import type { Product } from "@/lib/placeholder-data"
import { ProductCard } from "./ProductCard"

type ProductCarouselProps = {
  products: (Product & { currency?: string })[];
};

export function ProductCarousel({ products }: ProductCarouselProps) {
  return (
    <Carousel
      opts={{
        align: "start",
        dragFree: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {products.map((product, index) => (
          <CarouselItem key={index} className="pl-4 md:pl-6 basis-auto">
            <div className="p-1">
              <ProductCard product={{ ...product, id: index }} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}

