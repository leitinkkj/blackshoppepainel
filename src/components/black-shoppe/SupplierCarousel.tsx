
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Supplier, Product } from "@/lib/placeholder-data"
import { SupplierCard } from "./SupplierCard"

export function SupplierCarousel({ suppliers }: { suppliers: (Supplier & { products: Product[] })[] }) {
  return (
     <div className="relative">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {suppliers.map((supplier, index) => (
            <CarouselItem key={index} className="pl-4 basis-full lg:basis-auto flex justify-center">
              <SupplierCard supplier={supplier} index={index} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-[-1rem] md:left-2" />
        <CarouselNext className="right-[-1rem] md:right-2" />
      </Carousel>
    </div>
  )
}
