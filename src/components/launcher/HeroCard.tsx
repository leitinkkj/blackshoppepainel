
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import Link from 'next/link';
import placeholderImages from '@/app/lib/placeholder-images.json';

export function HeroCard() {
  return (
    <div className="relative w-full h-full min-h-[360px] rounded-xl bg-card border border-border shadow-default overflow-hidden group">
      <Image
        src={placeholderImages.backgrounds.hero}
        alt="Black Shoppe Hero"
        fill
        className="object-cover transition-transform duration-slow ease-in-out group-hover:scale-105"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      
      <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-center">
        <div className="max-w-md">
            <h1 className="font-orbitron font-bold text-4xl md:text-5xl text-white">
            <span data-text="BLACK SHOPPE">BLACK SHOPPE</span>
            </h1>
            <p className="mt-4 text-sm md:text-base text-muted-foreground">
            A sua central de negócios para encontrar os melhores fornecedores,
            produtos e estratégias para decolar sua loja.
            </p>
            <Link href="/marketplace" className="mt-6 inline-block">
            <Button
                size="lg"
                className="font-bold text-base md:text-lg py-5 md:py-6 px-6 md:px-8 rounded-lg bg-primary text-primary-foreground transition-all transform hover:scale-105 hover:shadow-glow active:scale-95"
            >
                <Play className="mr-2 h-5 w-5 md:h-6 md:w-6" />
                Explorar
            </Button>
            </Link>
        </div>
      </div>
    </div>
  );
}
