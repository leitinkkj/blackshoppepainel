
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { PlayCircle } from 'lucide-react';
import Image from 'next/image';

const VideoCard = ({ title, thumbnail, duration }: { title: string, thumbnail: string, duration: string }) => (
    <div className="group relative aspect-video w-80 flex-shrink-0 overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-primary/30">
        <Image 
            src={thumbnail} 
            alt={title} 
            fill 
            className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
            <PlayCircle className="w-16 h-16 text-white/70 transition-all duration-300 group-hover:text-white group-hover:scale-110 drop-shadow-[0_2px_10px_hsl(var(--primary)/0.5)]" />
        </div>
        <div className="absolute bottom-0 left-0 p-4 w-full">
            <h3 className="font-headline text-xl text-white font-bold soft-glow truncate">{title}</h3>
        </div>
        <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full font-mono">{duration}</div>
    </div>
);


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
                    <VideoCard title="Destravando o Instagram" thumbnail="https://picsum.photos/seed/mkt1/600/400" duration="12:34" />
                    <VideoCard title="Copywriting que Vende" thumbnail="https://picsum.photos/seed/mkt2/600/400" duration="25:10" />
                    <VideoCard title="Anúncios no TikTok" thumbnail="https://picsum.photos/seed/mkt3/600/400" duration="18:55" />
                    <VideoCard title="Funil de Vendas Infalível" thumbnail="https://picsum.photos/seed/mkt4/600/400" duration="32:00" />
                    <VideoCard title="Criando uma Marca Forte" thumbnail="https://picsum.photos/seed/mkt5/600/400" duration="21:40" />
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
