
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Button } from '@/components/ui/button';
import { Heart, MessageSquare, Share2 } from 'lucide-react';
import Image from 'next/image';
import placeholderImages from '@/app/lib/placeholder-images.json';

const PostCard = ({ userAvatar, userName, postText, postImage, likes, comments }: { userAvatar: string, userName: string, postText: string, postImage: string, likes: number, comments: number }) => (
    <div className="glassmorphism rounded-xl border border-white/10 w-full max-w-lg mx-auto p-5 animate-fade-in-up">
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
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
        <AppHeader />
        <main className="flex-1 flex flex-col items-center w-full p-4 md:p-8">
             <div className="text-center mb-8">
                <h1 className="text-4xl font-bold neon-orange-text">Grupo de Achadinhos Black</h1>
                <p className="text-muted-foreground max-w-2xl">
                    Uma área para compartilhar e descobrir os melhores achados. Interaja, comente e faça parte da comunidade.
                </p>
            </div>
            
            <div className="w-full space-y-8">
                <PostCard 
                    userName="Camila" 
                    userAvatar={placeholderImages.avatars.user1}
                    postText="Olha esse smartwatch que achei por um preço incrível! Qualidade top."
                    postImage={placeholderImages.products.post_achadinho_1}
                    likes={128}
                    comments={15}
                />
                 <PostCard 
                    userName="Fernando" 
                    userAvatar={placeholderImages.avatars.user2}
                    postText="Pra quem curte vapes, esse modelo novo é sensacional. Recomendo!"
                    postImage={placeholderImages.products.post_achadinho_2}
                    likes={256}
                    comments={42}
                />
            </div>
        </main>
    </div>
  );
}
