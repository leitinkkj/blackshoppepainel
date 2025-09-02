
"use client"

import * as React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import type { Supplier } from "@/lib/placeholder-data"
import { SupplierCard } from "./SupplierCard"

export function SupplierCarousel({ suppliers }: { suppliers: Supplier[] }) {
  return (
    <Carousel
      opts={{
        align: "start",
        dragFree: true,
      }}
      className="w-full"
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {suppliers.map((supplier, index) => (
          <CarouselItem key={index} className="pl-4 md:pl-6 basis-auto">
            <div className="p-1">
              <SupplierCard supplier={supplier} index={index} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
