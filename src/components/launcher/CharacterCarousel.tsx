'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { CharacterCard } from './CharacterCard';
import placeholderImages from '@/app/lib/placeholder-images.json';

const characters = [
    { imageUrl: placeholderImages.launcher.char_1, alt: "Character 1" },
    { imageUrl: placeholderImages.launcher.char_2, alt: "Character 2" },
    { imageUrl: placeholderImages.launcher.char_3, alt: "Character 3" },
    { imageUrl: placeholderImages.launcher.char_4, alt: "Character 4" },
    { imageUrl: placeholderImages.launcher.char_5, alt: "Character 5" },
    { imageUrl: placeholderImages.launcher.char_6, alt: "Character 6" },
    { imageUrl: placeholderImages.launcher.char_7, alt: "Character 7" },
    { imageUrl: placeholderImages.launcher.char_8, alt: "Character 8" },
    { imageUrl: placeholderImages.launcher.char_9, alt: "Character 9" },
    { imageUrl: placeholderImages.launcher.char_10, alt: "Character 10" },
];


export function CharacterCarousel() {
  return (
    <div className="relative w-full">
      <Carousel
        opts={{
          align: 'start',
          loop: false,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {characters.map((char, index) => (
            <CarouselItem key={index} className="pl-4 basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6">
                <CharacterCard {...char} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
      </Carousel>
    </div>
  );
}
