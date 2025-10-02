
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { courses } from '@/lib/placeholder-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play, Plus, BookOpen, Gem } from 'lucide-react';
import { NetflixModuleCard } from '@/components/launcher/NetflixModuleCard';
import Link from 'next/link';
import { ScrollArea } from '@/components/ui/scroll-area';
import placeholderImages from '@/app/lib/placeholder-images.json';

export default function AulasBlackPage() {
  const featuredCourse = courses[0]; // Pega o primeiro curso como destaque

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <AppHeader />

      <main className="flex-1 relative flex overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={placeholderImages.backgrounds.aulasBlack}
            alt="Fundo Aulas Black Shoppe"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex flex-row">
          {/* Left Side (60%) */}
          <div className="w-3/5 flex items-center justify-center pr-10 relative">
             <div className="absolute -top-24 -right-10 w-48 h-48 opacity-30">
                <Image 
                    src={placeholderImages.mascot.mentor}
                    alt="Mascote Black Shoppe"
                    fill
                    className="object-contain"
                />
            </div>
            <BookOpen className="w-10 h-10 text-primary absolute top-20 right-0 opacity-20" />
            <Gem className="w-10 h-10 text-primary absolute bottom-40 right-20 opacity-20" />

            <div className="pl-8 md:pl-16 lg:pl-24">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white uppercase tracking-wider neon-glow font-orbitron">
                Aulas Black Shoppe
              </h1>
              <p className="mt-4 text-lg text-gray-300 max-w-xl">
                Estratégias de marketing, vendas e branding para conseguir mais alcance e bombar sua marca. Escolha um curso e comece a aprender.
              </p>
              <div className="mt-8 flex items-center gap-4">
                <Link href={`/servicos/aulas-black/${featuredCourse.slug}`}>
                  <Button className="font-bold text-lg bg-primary text-primary-foreground h-14 px-8 rounded-xl animate-button-pulse hover:bg-primary/90">
                    <Play className="w-6 h-6 mr-2 fill-current" />
                    Assistir Agora
                  </Button>
                </Link>
                <Button variant="outline" className="font-bold text-lg border-2 border-white/50 text-white bg-black/50 h-14 px-8 rounded-xl hover:bg-white hover:text-black transition-colors">
                  <Plus className="w-6 h-6 mr-2" />
                  Adicionar à Lista
                </Button>
              </div>
            </div>
          </div>

          {/* Right Side (40%) */}
          <div className="w-2/5 flex flex-col justify-center h-full py-10">
             <ScrollArea className="h-full w-full pr-4">
                <div className="flex flex-col items-center gap-5">
                    {courses.map((course) => (
                        <Link key={course.id} href={`/servicos/aulas-black/${course.slug}`} className="w-[320px] flex-shrink-0">
                            <NetflixModuleCard 
                                title={course.title}
                                thumbnailUrl={course.thumbnail}
                            />
                        </Link>
                    ))}
                </div>
            </ScrollArea>
          </div>
        </div>
      </main>
    </div>
  );
}
