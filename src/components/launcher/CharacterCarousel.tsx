
'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CharacterCard } from './CharacterCard';
import { Flame } from 'lucide-react';

const characters = [
    { imageUrl: "https://i.imgur.com/cTnbDvv.png", alt: "Character 1" },
    { imageUrl: "https://i.imgur.com/pKdzFW8.png", alt: "Character 2" },
    { imageUrl: "https://i.imgur.com/WjETyn0.png", alt: "Character 3" },
    { imageUrl: "https://i.imgur.com/6aEiV04.png", alt: "Character 4" },
    { imageUrl: "https://i.imgur.com/4MMk4PO.png", alt: "Character 5" },
    { imageUrl: "https://i.imgur.com/vUOfqXD.png", alt: "Character 6" },
    { imageUrl: "https://i.imgur.com/3LIrFnv.png", alt: "Character 7" },
    { imageUrl: "https://i.imgur.com/a1gMIpz.png", alt: "Character 8" },
    { imageUrl: "https://i.imgur.com/4B7grlV.png", alt: "Character 9" },
    { imageUrl: "https://i.imgur.com/o6PSZwA.png", alt: "Character 10" },
];


export function CharacterCarousel() {
  return (
    <div className="relative w-full animate-fade-in-up py-5" style={{animationDelay: '600ms'}}>
        <div className='flex items-center gap-3 mb-4 px-2'>
            <Flame className="w-6 h-6 text-primary" />
            <div>
                <h2 className="font-orbitron font-bold text-xl text-white">Frenteiros em Destaque</h2>
                <p className='text-sm text-muted-foreground'>Conheça os membros que estão na linha de frente.</p>
            </div>
        </div>
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {characters.map((char, index) => (
            <CarouselItem key={index} className="pl-4 basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-[12.5%]">
                <CharacterCard {...char} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden md:inline-flex" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden md:inline-flex" />
      </Carousel>
    </div>
  );
}
