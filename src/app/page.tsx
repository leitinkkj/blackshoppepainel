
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
          <div className="absolute inset-0 bg-black/70 z-0"></div>
          
          {/* Hero Section */}
          <div className="relative z-10 flex flex-col flex-grow items-center justify-center text-center p-4">
              <div className="flex flex-col items-center justify-center animate-fade-in-up">
                <div className="relative w-full max-w-xl">
                  <Image
                    src="https://i.imgur.com/3iYqRXp.png"
                    alt="Black Shoppe Logo"
                    width={1000}
                    height={300}
                    priority
                    className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)]"
                  />
                </div>
                <div className="relative w-full max-w-md -mt-8 md:-mt-16">
                  <Image
                    src="https://i.imgur.com/YZAuNrG.png"
                    alt="Black Shoppe Character"
                    width={800}
                    height={800}
                    priority
                    className="object-contain drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] mask-image-gradient-subtle"
                  />
                </div>
              </div>

              <p className="text-2xl md:text-3xl text-muted-foreground font-light tracking-wider mt-4 mb-8 animate-fade-in-up" style={{animationDelay: '300ms'}}>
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
