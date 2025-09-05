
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
            <div 
              className="w-full relative flex flex-col items-center justify-center py-24 md:py-32"
            >
              <div className="absolute inset-0 bg-black/50 z-0"></div>
              
              <div className="relative z-10 flex flex-col items-center justify-center p-4 text-center">
                  <div className="relative animate-fade-in-up w-full max-w-sm md:max-w-6xl">
                      <Image 
                          src="https://i.imgur.com/BFcufSS.png"
                          alt="Faixa de Categorias"
                          width={1024}
                          height={87}
                          className="mx-auto"
                          priority
                      />
                      <div className="absolute -bottom-10 md:-bottom-8 w-full flex justify-center">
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
                  </div>
              </div>
            </div>

            {/* Other Content */}
            <div className="relative w-full pt-20 md:pt-16">
              <HomePageContent />
            </div>
        </div>
      </main>
    </div>
  );
}
