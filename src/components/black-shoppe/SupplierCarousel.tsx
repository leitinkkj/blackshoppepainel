
'use client';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { SupplierCard } from './SupplierCard';

export function SupplierCarousel({ suppliers }: { suppliers: any[] }) {
    if (!suppliers || suppliers.length === 0) {
        return null;
    }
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
          {suppliers.map((supplier, index) => (
            <CarouselItem key={index} className="pl-4 basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <SupplierCard supplier={supplier} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden lg:inline-flex" />
        <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden lg:inline-flex" />
      </Carousel>
    </div>
  );
}
