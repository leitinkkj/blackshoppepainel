
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { courses } from '@/lib/placeholder-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Play, Plus, ChevronDown } from 'lucide-react';
import { NetflixModuleCard } from '@/components/launcher/NetflixModuleCard';
import Link from 'next/link';

const INITIAL_VISIBLE_COURSES = 3;
const COURSES_TO_LOAD = 3;

export default function AulasBlackPage() {
  const [visibleCourses, setVisibleCourses] = React.useState(INITIAL_VISIBLE_COURSES);

  const handleLoadMore = () => {
    setVisibleCourses(prev => Math.min(prev + COURSES_TO_LOAD, courses.length));
  };
  
  const featuredCourse = courses[0]; // Pega o primeiro curso como destaque

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <AppHeader />

      <main className="flex-1 relative flex items-center justify-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://i.imgur.com/9FXV9GU.png"
            alt="Fundo Aulas Black Shoppe"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        {/* Content */}
        <div className="relative z-10 w-full h-full flex items-center px-8 md:px-16 lg:px-24">
          {/* Left Side (60%) */}
          <div className="w-3/5 pr-10">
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

          {/* Right Side (40%) */}
          <div className="w-2/5 flex flex-col items-center justify-center h-full py-10">
             <div className="w-[320px] flex-grow flex flex-col items-center gap-5 overflow-y-auto scrollbar-hide">
                {courses.slice(0, visibleCourses).map((course) => (
                    <Link key={course.id} href={`/servicos/aulas-black/${course.slug}`} className="w-full flex-shrink-0">
                        <NetflixModuleCard 
                            title={course.title}
                            thumbnailUrl={course.thumbnail}
                        />
                    </Link>
                ))}
            </div>
            
            {visibleCourses < courses.length && (
                 <div className="mt-auto pt-5">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={handleLoadMore}
                        className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20"
                    >
                        <ChevronDown className="w-8 h-8 text-white animate-bounce" />
                    </Button>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
