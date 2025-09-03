
"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { EducationCard } from "./EducationCard";

type Course = {
    title: string;
    description: string;
    imageUrl: string;
};

type EducationCarouselProps = {
  courses: Course[];
};

export function EducationCarousel({ courses }: EducationCarouselProps) {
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
          {courses.map((course, index) => (
            <CarouselItem key={index} className="pl-4 basis-auto">
                <EducationCard course={course} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2" />
      </Carousel>
    </div>
  )
}
