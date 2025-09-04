

"use client"

import * as React from "react"
import useEmblaCarousel from 'embla-carousel-react'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { GroupCard } from "./GroupCard"

type Group = {
  imageUrl: string;
  members: number;
  likes: number;
  whatsappLink?: string;
}

type GroupCarouselProps = {
  groups: Group[];
};

export function GroupCarousel({ groups }: GroupCarouselProps) {
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)

  React.useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap())
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])


  return (
    <div className="relative px-4 md:px-8">
      <Carousel
        setApi={setApi}
        opts={{
          align: "center",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {groups.map((group, index) => (
            <CarouselItem key={index} className="pl-2 basis-[60%] md:basis-[40%] lg:basis-[30%] xl:basis-[25%]">
              <div className="p-1">
                <GroupCard group={group} isActive={index === current}/>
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
