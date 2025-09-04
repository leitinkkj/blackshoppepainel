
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
          <div className="relative z-10 flex flex-col flex-grow items-center justify-center text-center p-4">
              <div className="group relative w-full max-w-md h-[60vh] max-h-[500px] animate-fade-in-up rounded-2xl overflow-hidden p-1">
                 {/* Borda animada */}
                 <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/50 via-transparent to-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 animate-pulse group-hover:animate-none"></div>
                 <div className="absolute -inset-0.5 rounded-2xl bg-[conic-gradient(from_90deg_at_50%_50%,hsl(var(--primary))_0%,#333_50%,hsl(var(--primary))_100%)] opacity-30 group-hover:opacity-60 transition-opacity duration-500 animate-border-spin"/>

                 <div className="relative w-full h-full bg-card rounded-xl overflow-hidden">
                    <Image
                        src="https://i.imgur.com/BFcufSS.png"
                        alt="Black Shoppe Personagem"
                        fill
                        priority
                        className="object-cover object-top scale-125 group-hover:scale-105 transition-transform duration-500 ease-in-out"
                        data-ai-hint="futuristic character"
                      />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute inset-0 flex flex-col items-center justify-end p-8 text-center">
                        <div className="w-full p-6 rounded-xl glassmorphism border border-white/10 flex flex-col items-center gap-4">
                          <h2 className="text-3xl md:text-4xl font-headline font-bold uppercase text-white neon-orange-text-subtle">
                              Bem-vindo à Black Shoppe
                          </h2>
                          <p className="text-base text-muted-foreground font-light tracking-wide">
                              O futuro do B2B começa aqui.
                          </p>
                          <Link href="/marketplace" passHref>
                              <Button 
                                  size="lg" 
                                  className="font-bold text-lg w-full py-6 rounded-full bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow"
                              >
                                  Entrar no Marketplace
                                  <ArrowRight className="ml-2 w-5 h-5"/>
                              </Button>
                          </Link>
                        </div>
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

