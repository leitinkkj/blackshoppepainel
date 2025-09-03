
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Heart, MessageSquare, Share2 } from 'lucide-react';
import Image from 'next/image';

const PostCard = ({ userAvatar, userName, postText, postImage, likes, comments }: { userAvatar: string, userName: string, postText: string, postImage: string, likes: number, comments: number }) => (
    <div className="glassmorphism rounded-xl border border-white/10 w-full max-w-md p-5 animate-fade-in-up">
        <div className="flex items-center gap-3 mb-4">
            <Image src={userAvatar} alt={userName} width={40} height={40} className="rounded-full" />
            <span className="font-bold text-foreground">{userName}</span>
        </div>
        <p className="text-foreground mb-4">{postText}</p>
        <div className="relative aspect-square w-full rounded-lg overflow-hidden mb-4">
            <Image src={postImage} alt="Achadinho" fill className="object-cover" />
        </div>
        <div className="flex items-center justify-between text-muted-foreground">
            <Button variant="ghost" className="flex items-center gap-2 hover:text-primary">
                <Heart className="w-5 h-5" />
                <span>{likes}</span>
            </Button>
            <Button variant="ghost" className="flex items-center gap-2 hover:text-primary">
                <MessageSquare className="w-5 h-5" />
                <span>{comments}</span>
            </Button>
            <Button variant="ghost" className="flex items-center gap-2 hover:text-primary">
                <Share2 className="w-5 h-5" />
                <span>Compartilhar</span>
            </Button>
        </div>
    </div>
)

export default function GrupoAchadinhosPage() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex w-full">
            <div className="w-2/3 p-8 space-y-6 overflow-y-auto">
                <h1 className="text-4xl font-bold neon-orange-text">Grupo de Achadinhos Black</h1>
                <p className="text-muted-foreground max-w-2xl">
                    Uma área para compartilhar e descobrir os melhores achados. Interaja, comente e faça parte da comunidade.
                </p>
                
                <div className="space-y-8">
                    <PostCard 
                        userName="Camila" 
                        userAvatar="https://picsum.photos/seed/user1/40/40"
                        postText="Olha esse smartwatch que achei por um preço incrível! Qualidade top."
                        postImage="https://picsum.photos/seed/achado1/500/500"
                        likes={128}
                        comments={15}
                    />
                     <PostCard 
                        userName="Fernando" 
                        userAvatar="https://picsum.photos/seed/user2/40/40"
                        postText="Pra quem curte vapes, esse modelo novo é sensacional. Recomendo!"
                        postImage="https://picsum.photos/seed/achado2/500/500"
                        likes={256}
                        comments={42}
                    />
                </div>
            </div>
            <div className="w-1/3 p-8 flex flex-col items-center justify-center sticky top-16 h-screen">
                 <div className="relative">
                    <Image 
                        src="https://i.imgur.com/6SPCgVK.png" 
                        alt="Mascote Black Shoppe Comemorando" 
                        width={250}
                        height={250}
                        className="drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
                    />
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-max glassmorphism p-3 px-5 rounded-full border border-white/10 text-center">
                        <p className="font-headline text-lg soft-glow">Curtiu? Deixa o like!</p>
                    </div>
                </div>
            </div>
        </main>
    </div>
  );
}
