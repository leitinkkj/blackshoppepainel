'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { FeaturedCard } from './FeaturedCard';
import placeholderImages from '@/app/lib/placeholder-images.json';

const featuredItems: { title: string; subtitle: string; imageUrl: string }[] = [
    // Itens removidos conforme solicitado.
];


export function FeaturedCarousel() {
  if (featuredItems.length === 0) {
    return null; // Não renderiza o carrossel se não houver itens.
  }

  return (
    <div className="relative w-full">
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-5">
          {featuredItems.map((item, index) => (
            <CarouselItem key={index} className="pl-5 basis-full md:basis-1/2 lg:basis-1/4">
                <FeaturedCard {...item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
      </Carousel>
    </div>
  );
}
