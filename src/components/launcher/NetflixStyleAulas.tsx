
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
  {
    title: 'Criativos que Convertem',
    description: 'Crie imagens e vídeos que geram vendas.',
    thumbnailUrl: 'https://i.imgur.com/iyl0dKB.png',
  },
  {
    title: 'Estratégias de Vendas',
    description: 'Técnicas para fechar mais negócios.',
    thumbnailUrl: 'https://i.imgur.com/A5IYcDw.png',
  },
];

export function NetflixStyleAulas() {
  return (
    <div className="w-full">
        <div className="mb-4">
            <h2 className="font-orbitron font-bold text-2xl text-white uppercase">Aulas Black Shoppe</h2>
            <p className="text-muted-foreground text-sm">Assista e aprenda com conteúdos exclusivos.</p>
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
