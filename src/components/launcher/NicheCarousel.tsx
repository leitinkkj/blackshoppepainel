
'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { niches } from '@/lib/placeholder-data';
import { NicheCard } from './NicheCard';

export function NicheCarousel() {
  return (
    <div className="relative w-full animate-fade-in-up" style={{animationDelay: '200ms'}}>
      <h2 className="text-lg font-orbitron font-bold text-white mb-3">Navegue por Nichos</h2>
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-3">
          {niches.map((niche, index) => (
            <CarouselItem key={index} className="pl-3 basis-1/4 sm:basis-1/5 md:basis-1/6 lg:basis-1/8">
                <NicheCard niche={niche} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12" />
      </Carousel>
    </div>
  );
}
