
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { HomePageContent } from '@/components/black-shoppe/HomePageContent';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto">
        <div 
          className="flex-1 w-full bg-cover bg-center bg-no-repeat bg-fixed relative flex flex-col"
          style={{ backgroundImage: "url('https://i.imgur.com/HlTsiin.png')" }}
        >
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          
          {/* Hero Section */}
          <div className="relative z-10 flex flex-col flex-grow items-center justify-center p-4">
              <div className="group relative w-full max-w-xl animate-fade-in-up">
                 <div className="relative w-full aspect-[3/4]">
                    <Image
                        src="https://i.imgur.com/BFcufSS.png"
                        alt="Black Shoppe Personagem"
                        fill
                        priority
                        className="object-contain object-bottom drop-shadow-[0_10px_30px_rgba(255,106,0,0.2)] transition-transform duration-500 ease-in-out group-hover:scale-105"
                        data-ai-hint="futuristic character"
                      />
                 </div>
                 <div className="absolute bottom-0 left-0 right-0 p-4 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <div className="w-full max-w-lg mx-auto p-6 rounded-2xl glassmorphism border border-white/10 flex flex-col items-center gap-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold uppercase text-white neon-orange-text-subtle">
                            Bem-vindo à Black Shoppe
                        </h2>
                        <p className="text-base text-muted-foreground font-light tracking-wide">
                            O futuro do B2B começa aqui.
                        </p>
                        <Link href="/marketplace" passHref>
                            <Button 
                                size="lg" 
                                className="font-bold text-lg w-full max-w-sm py-6 rounded-full bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow"
                            >
                                Entrar no Marketplace
                                <ArrowRight className="ml-2 w-5 h-5"/>
                            </Button>
                        </Link>
                    </div>
                 </div>
              </div>
          </div>

          {/* Other Content */}
          <div className="relative z-10">
            <div className="w-full max-w-screen-2xl mx-auto">
              <HomePageContent />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
