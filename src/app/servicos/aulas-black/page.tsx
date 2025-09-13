
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { VideoCard } from '@/components/black-shoppe/VideoCard';
import { courses } from '@/lib/placeholder-data';
import Image from 'next/image';
import { RefreshCw, BookOpenCheck } from 'lucide-react';

export default function AulasBlackPage() {
  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col w-full p-4 md:p-8 space-y-12">
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left glassmorphism p-8 rounded-2xl border border-primary/20 overflow-hidden">
                <div className="relative z-10">
                    <h1 className="text-4xl md:text-5xl font-bold neon-orange-text mb-2">Aulas Black</h1>
                    <p className="text-muted-foreground mt-2 max-w-2xl">
                        Estratégias de marketing, vendas e branding para conseguir mais alcance e bombar sua marca. Escolha um curso e comece a aprender.
                    </p>
                </div>
                 <div className="relative z-10 animate-fade-in-up">
                    <Image 
                        src="https://i.imgur.com/ivbGYOh.png" 
                        alt="Mascote Black Shoppe" 
                        width={180}
                        height={180}
                        className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                    />
                 </div>
                 <div className="absolute -bottom-24 -right-16 w-64 h-64 opacity-10">
                    <div className="w-full h-full bg-radial-gradient" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
                {courses.map((course) => (
                    <VideoCard 
                        key={course.id} 
                        title={course.title} 
                        thumbnail={course.thumbnail}
                        href={`/servicos/aulas-black/${course.slug}`}
                    />
                ))}
                 {/* Card de aviso de novas aulas */}
                <div className="group relative aspect-video w-full max-w-sm mx-auto sm:max-w-none sm:w-80 flex-shrink-0 overflow-hidden rounded-lg shadow-lg flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-primary/10 via-card to-secondary/10 border border-primary/30">
                    <div className="relative mb-4">
                        <RefreshCw className="w-12 h-12 text-primary animate-spin" style={{ animationDuration: '3s' }}/>
                        <BookOpenCheck className="w-6 h-6 text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                    </div>
                    <h3 className="font-headline text-xl text-white font-bold soft-glow">Novas aulas em atualização!</h3>
                    <p className="text-muted-foreground mt-1 text-sm">Estamos preparando mais conteúdo para você.</p>
                </div>
            </div>
            
        </main>
    </div>
  );
}
