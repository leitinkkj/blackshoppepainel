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

const featuredItems = [
    { title: "Aulas Black", subtitle: "Estratégias para decolar seu negócio.", imageUrl: placeholderImages.launcher.featured_1 },
    { title: "Assistente Virtual", subtitle: "Seu coach de IA para resolver problemas.", imageUrl: placeholderImages.launcher.featured_1 },
    { title: "Buscador de Promoções", subtitle: "Garimpe as melhores ofertas do país.", imageUrl: placeholderImages.launcher.featured_1 },
    { title: "Sala VIP", subtitle: "Acesso exclusivo e networking de elite.", imageUrl: placeholderImages.launcher.featured_1 },
];


export function FeaturedCarousel() {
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
