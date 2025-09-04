
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { HomePageContent } from '@/components/black-shoppe/HomePageContent';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 flex flex-col w-full overflow-y-auto">
        <div 
          className="flex-1 w-full bg-cover bg-center bg-no-repeat bg-fixed relative"
        >
          <Image
            src="https://i.imgur.com/HlTsiin.png"
            alt="Black Shoppe background"
            fill
            sizes="100vw"
            quality={80}
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/70 z-0"></div>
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
