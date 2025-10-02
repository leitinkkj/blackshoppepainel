
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play } from 'lucide-react';
import Link from 'next/link';
import placeholderImages from '@/app/lib/placeholder-images.json';

export function HeroCard() {
  return (
    <div className="relative aspect-[840/360] w-full h-full min-h-[360px] rounded-xl bg-card border border-border shadow-default overflow-hidden group animate-fade-in-up hero-card-container">
      <Image
        src={placeholderImages.backgrounds.hero}
        alt="Black Shoppe Hero"
        fill
        className="object-cover transition-transform duration-slow ease-in-out group-hover:scale-105"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 hero-card-noise" />
      <div className="absolute inset-0 hero-card-fog" />

      <div className="absolute inset-0 flex flex-col justify-center p-6 md:p-8">
        <h1 className="font-orbitron font-bold text-4xl md:text-5xl text-white">
          <span className="hero-glitch-text" data-text="BLACK SHOPPE">BLACK SHOPPE</span>
        </h1>
        <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-md">
          A sua central de negócios para encontrar os melhores fornecedores,
          produtos e estratégias para decolar sua loja.
        </p>
        <Link href="/marketplace">
          <Button
            size="lg"
            className="mt-6 w-fit font-bold text-lg py-6 px-8 rounded-lg bg-primary text-primary-foreground transition-all transform hover:scale-105 hover:shadow-glow active:scale-95"
          >
            <Play className="mr-2 h-6 w-6" />
            Explorar
          </Button>
        </Link>
      </div>
    </div>
  );
}
