
import { AulaCard } from './AulaCard';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const aulas = [
  {
    title: 'Copywriting para Vendas',
    description: 'Aprenda a escrever textos que vendem.',
    thumbnailUrl: 'https://i.imgur.com/aew085y.png',
  },
  {
    title: 'Tráfego Pago Inteligente',
    description: 'Domine anúncios e impulsione seu negócio.',
    thumbnailUrl: 'https://i.imgur.com/c9hbeGF.png',
  },
  {
    title: 'Branding e Identidade Visual',
    description: 'Construa uma marca forte e memorável.',
    thumbnailUrl: 'https://i.imgur.com/IZx9rqa.png',
  },
  {
    title: 'Destravando o Instagram',
    description: 'Cresça e monetize sua audiência.',
    thumbnailUrl: 'https://i.imgur.com/rVZC7BT.png',
  },
];

export function AulasGrid() {
  return (
    <div className="w-full">
        <h2 className="font-orbitron font-bold text-2xl text-white mb-4">AULAS</h2>
        <Carousel
            opts={{
                align: 'start',
                loop: false,
            }}
            className="w-full"
        >
            <CarouselContent className="-ml-5">
                {aulas.map((aula, index) => (
                    <CarouselItem key={index} className="pl-5 basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                        <AulaCard {...aula} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-12 hidden lg:inline-flex" />
            <CarouselNext className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-12 hidden lg:inline-flex" />
        </Carousel>
    </div>
  );
}
