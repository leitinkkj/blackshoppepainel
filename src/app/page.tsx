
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
      <main className="flex-1 flex flex-col w-full overflow-y-auto relative">
        <div
          className="absolute inset-0 bg-black/50 bg-blend-multiply"
          style={{
            backgroundImage: 'url(https://i.imgur.com/HlTsiin.png)',
            backgroundAttachment: 'fixed',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 0,
          }}
        ></div>

        <div className="relative z-10 flex flex-col w-full">
            {/* Hero Section */}
            <section 
              className="w-full relative flex flex-col items-center justify-center md:pt-16 md:pb-8"
            >
              {/* Container for Image and Mobile Button */}
              <div className="relative w-full h-[70vh] md:h-[50vh] animate-fade-in-up">
                  <Image 
                      src="https://i.imgur.com/BFcufSS.png"
                      alt="Faixa de Categorias"
                      fill
                      className="object-contain"
                      priority
                  />
                  {/* Mobile Button - Overlaid and Centered */}
                  <Link href="/marketplace" passHref className="absolute bottom-8 left-1/2 -translate-x-1/2 md:hidden">
                      <Button 
                          size="lg" 
                          className="font-bold text-xl py-7 px-10 rounded-full bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow"
                      >
                          Entrar no Marketplace
                          <ArrowRight className="ml-2 w-6 h-6"/>
                      </Button>
                  </Link>
              </div>
              
              {/* Desktop Button - Kept separate for clean layout */}
              <div className="hidden md:block w-full text-center -mt-8">
                  <Link href="/marketplace" passHref>
                      <Button 
                          size="lg" 
                          className="font-bold text-xl py-7 px-10 rounded-full bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow animate-fade-in-up"
                          style={{ animationDelay: '200ms' }}
                      >
                          Entrar no Marketplace
                          <ArrowRight className="ml-2 w-6 h-6"/>
                      </Button>
                  </Link>
              </div>
            </section>

            {/* Other Content */}
            <div className="relative w-full pt-16">
              <HomePageContent />
            </div>
        </div>
      </main>
    </div>
  );
}

    