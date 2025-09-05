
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
        {/* Hero Section */}
        <div 
          className="w-full relative flex flex-col items-center justify-center py-48 bg-card"
        >
          <div className="absolute inset-0 bg-black/50 z-0"></div>
          
          <div className="relative z-10 flex flex-col items-center justify-center p-4 space-y-8 text-center">
              <div className="animate-fade-in-up">
                   <div className="mt-6 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    <Image 
                        src="https://i.imgur.com/BFcufSS.png"
                        alt="Faixa de Categorias"
                        width={800}
                        height={68}
                        className="mx-auto"
                    />
                  </div>
              </div>
              <Link href="/marketplace" passHref>
                  <Button 
                      size="lg" 
                      className="font-bold text-xl w-full max-w-xs py-7 rounded-full bg-primary text-primary-foreground transition-all transform active:scale-95 hover:bg-primary/90 hover:neon-orange-box-shadow animate-fade-in-up"
                      style={{ animationDelay: '200ms' }}
                  >
                      Entrar no Marketplace
                      <ArrowRight className="ml-2 w-6 h-6"/>
                  </Button>
              </Link>
          </div>
        </div>

        {/* Other Content */}
        <div className="relative w-full bg-background">
          <div
            className="absolute inset-0 bg-black/50 bg-blend-multiply"
            style={{
              backgroundImage: 'url(https://i.imgur.com/HlTsiin.png)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              zIndex: 0,
            }}
          ></div>
          <div className="relative z-10">
            <HomePageContent />
          </div>
        </div>
      </main>
    </div>
  );
}
