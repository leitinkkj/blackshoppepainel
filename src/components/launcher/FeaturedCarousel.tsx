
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
    { title: "Lançamento do Launcher", subtitle: "O Modpack Definitivo", imageUrl: "https://picsum.photos/seed/feat1/260/150", tag: "Release!" },
    { title: "Novo Mod de Combate", subtitle: "Custom Combat Mod", imageUrl: "https://picsum.photos/seed/feat2/260/150", tag: "Update!" },
    { title: "Novos Cosméticos", subtitle: "Para Usuários Premium", imageUrl: "https://picsum.photos/seed/feat3/260/150", tag: "Premium" },
    { title: "25% de Desconto", subtitle: "Premium por $10/M", imageUrl: "https://picsum.photos/seed/feat4/260/150", tag: "Promo" },
    { title: "Update de Servidores", subtitle: "Menor latência", imageUrl: "https://picsum.photos/seed/feat5/260/150", tag: "Infra" },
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
            <CarouselItem key={index} className="pl-5 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5">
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
