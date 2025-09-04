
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
          style={{ backgroundImage: "url('https://picsum.photos/seed/home-bg/1920/1080')" }}
        >
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          
          {/* Hero Section */}
          <div className="relative z-10 flex flex-col flex-grow items-center justify-center text-center p-4">
              <div className="relative w-full max-w-3xl animate-fade-in-up">
                 <Image
                    src="https://i.imgur.com/RsiOhCF.png"
                    alt="Black Shoppe Personagem"
                    width={1200}
                    height={800}
                    priority
                    className="object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.7)]"
                    data-ai-hint="futuristic character"
                  />
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-full flex flex-col items-center gap-4">
                     <p className="text-2xl md:text-3xl text-white font-light tracking-wider animate-fade-in-up" style={{animationDelay: '300ms', textShadow: '0 2px 4px rgba(0,0,0,0.5)'}}>
                        ENTRE NO MARKETPLACE
                    </p>
                    <Link href="/marketplace" passHref>
                        <Button 
                            size="lg" 
                            className="font-bold text-lg py-7 px-10 rounded-full bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow animate-fade-in-up"
                            style={{animationDelay: '400ms'}}
                        >
                            Explorar o Marketplace
                            <ArrowRight className="ml-2 w-6 h-6"/>
                        </Button>
                    </Link>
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

