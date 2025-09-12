
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { AulaNetflixCard } from './AulaNetflixCard';

const aulas = [
  {
    title: 'Estratégias de Vendas',
    thumbnailUrl: 'https://i.imgur.com/A5IYcDw.png',
  },
  {
    title: 'Marketing Digital',
    thumbnailUrl: 'https://i.imgur.com/FVCmtrS.png',
  },
  {
    title: 'Design e Branding',
    thumbnailUrl: 'https://i.imgur.com/nLCUTHa.png',
  },
  {
    title: 'Crescimento de Negócios',
    thumbnailUrl: 'https://i.imgur.com/hzJCSHu.png',
  },
   {
    title: 'Copywriting para Vendas',
    thumbnailUrl: 'https://i.imgur.com/aew085y.png',
  },
  {
    title: 'Tráfego Pago Inteligente',
    thumbnailUrl: 'https://i.imgur.com/c9hbeGF.png',
  },
];

export function NetflixStyleAulas() {
  return (
    <div className="w-full p-6 bg-black/50 border border-border rounded-2xl shadow-lg neon-box-glow">
        <div className="mb-4">
            <h2 className="font-orbitron font-bold text-2xl text-white uppercase">AULAS BLACK SHOPPE</h2>
            <p className="text-muted-foreground text-sm">Assista e aprenda com conteúdos exclusivos da Black Shoppe.</p>
        </div>
        <Carousel
            opts={{
                align: 'start',
                loop: false,
            }}
            className="w-full"
        >
            <CarouselContent className="-ml-4">
                {aulas.map((aula, index) => (
                    <CarouselItem key={index} className="pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4">
                        <AulaNetflixCard {...aula} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2" />
        </Carousel>
    </div>
  );
}
