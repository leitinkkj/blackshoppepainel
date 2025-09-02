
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
  variant?: 'default' | 'compact';
};

export function ProductCarousel({ products, variant = 'default' }: ProductCarouselProps) {
  const isCompact = variant === 'compact';
  return (
    <div className="relative">
      <Carousel
        opts={{
          align: "start",
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className={cn(
          !isCompact && "-ml-2 md:-ml-4",
          isCompact && "-ml-1"
          )}>
          {products.map((product, index) => (
            <CarouselItem key={index} className={cn(
              !isCompact && "pl-4 md:pl-6 basis-auto",
              isCompact && "pl-2 basis-auto"
            )}>
              <div className="p-1">
                <ProductCard product={{ ...product, id: index }} variant={variant} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        {!isCompact && (
          <>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
          </>
        )}
      </Carousel>
    </div>
  )
}
