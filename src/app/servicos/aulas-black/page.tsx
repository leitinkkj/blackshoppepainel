
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { VideoCard } from '@/components/black-shoppe/VideoCard';
import Image from 'next/image';

const aulas = [
    { title: "Destravando o Instagram", thumbnail: "https://picsum.photos/seed/mkt1/600/400", duration: "12:34" },
    { title: "Copywriting que Vende", thumbnail: "https://picsum.photos/seed/mkt2/600/400", duration: "25:10" },
    { title: "Anúncios no TikTok", thumbnail: "https://picsum.photos/seed/mkt3/600/400", duration: "18:55" },
    { title: "Funil de Vendas Infalível", thumbnail: "https://picsum.photos/seed/mkt4/600/400", duration: "32:00" },
    { title: "Criando uma Marca Forte", thumbnail: "https://picsum.photos/seed/mkt5/600/400", duration: "21:40" },
];

export default function AulasBlackPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col w-full overflow-hidden p-8 space-y-12">
            <div>
                <h1 className="text-4xl md:text-5xl font-bold neon-orange-text">Aulas Black</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl">
                    Estratégias de marketing para conseguir mais alcance e bombar sua marca.
                </p>
            </div>

            <div className="relative">
                <div className="flex gap-6 pb-4 overflow-x-auto scrollbar-hide">
                    {aulas.map((aula) => (
                        <VideoCard key={aula.title} title={aula.title} thumbnail={aula.thumbnail} duration={aula.duration} />
                    ))}
                </div>
                 <div className="absolute -bottom-8 -right-8 animate-fade-in-up">
                    <Image 
                        src="https://i.imgur.com/ivbGYOh.png" 
                        alt="Mascote Black Shoppe" 
                        width={150}
                        height={150}
                        className="drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)]"
                    />
                 </div>
            </div>
            
        </main>
    </div>
  );
}
