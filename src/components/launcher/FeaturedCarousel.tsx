
'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { FeaturedCard } from './FeaturedCard';

const featuredItems = [
    { title: "Aulas Black", subtitle: "Estratégias para decolar seu negócio.", imageUrl: "https://i.imgur.com/QhLMr8g.png" },
    { title: "Assistente Virtual", subtitle: "Seu coach de IA para resolver problemas.", imageUrl: "https://i.imgur.com/QhLMr8g.png" },
    { title: "Buscador de Promoções", subtitle: "Garimpe as melhores ofertas do país.", imageUrl: "https://i.imgur.com/QhLMr8g.png" },
    { title: "Sala VIP", subtitle: "Acesso exclusivo e networking de elite.", imageUrl: "https://i.imgur.com/QhLMr8g.png" },
];


export function FeaturedCarousel() {
  return (
    <div className="relative w-full animate-fade-in-up" style={{animationDelay: '300ms'}}>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-5">
          {featuredItems.map((item, index) => (
            <CarouselItem key={index} className="pl-5 basis-1/2 sm:basis-1/3 md:basis-1/2 lg:basis-1/4">
                <FeaturedCard {...item} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12" />
      </Carousel>
    </div>
  );
}
