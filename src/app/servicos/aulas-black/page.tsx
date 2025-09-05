
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { VideoCard } from '@/components/black-shoppe/VideoCard';
import { courses } from '@/lib/placeholder-data';
import Image from 'next/image';

export default function AulasBlackPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {courses.map((course) => (
                    <VideoCard 
                        key={course.id} 
                        title={course.title} 
                        thumbnail={course.thumbnail}
                        href={`/servicos/aulas-black/${course.slug}`}
                    />
                ))}
            </div>
            
        </main>
    </div>
  );
}
