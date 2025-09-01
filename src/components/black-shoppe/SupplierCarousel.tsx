"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import type { Supplier } from "@/lib/placeholder-data"
import { SupplierCard } from "./SupplierCard"

export function SupplierCarousel({ suppliers }: { suppliers: Supplier[] }) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {suppliers.map((supplier, index) => (
          <CarouselItem key={index} className="pl-2 md:pl-4 basis-4/5 sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
            <div className="p-1">
              <SupplierCard supplier={supplier} index={index} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious className="text-white hover:text-primary hover:bg-primary/10 border-primary/20 hover:border-primary hidden sm:flex" />
      <CarouselNext className="text-white hover:text-primary hover:bg-primary/10 border-primary/20 hover:border-primary hidden sm:flex" />
    </Carousel>
  )
}
