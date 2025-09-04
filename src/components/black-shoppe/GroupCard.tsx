import Image from "next/image";
import { Users, ThumbsUp, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Link from "next/link";

type GroupCardProps = {
  group: {
    imageUrl: string;
    members: number;
    likes: number;
    whatsappLink?: string;
  };
  isActive: boolean;
};

export function GroupCard({ group, isActive }: GroupCardProps) {
  return (
    <Link href={group.whatsappLink || "#"} passHref target="_blank" rel="noopener noreferrer">
      <div
        className={cn(
          "group relative aspect-[3/5] w-64 flex-shrink-0 overflow-hidden rounded-xl transition-all duration-500 ease-in-out cursor-pointer",
          "bg-card border border-white/10",
          isActive ? "scale-100 opacity-100 shadow-lg" : "scale-90 opacity-80"
        )}
      >
        <div className="relative w-full h-2/3">
            <Image
              src={group.imageUrl}
              alt="Imagem do Grupo"
              fill
              sizes="256px"
              className="object-cover group-hover:scale-105 transition-transform duration-300 rounded-t-xl"
            />
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
          <div className="flex justify-around items-center p-2 rounded-lg glassmorphism">
              <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary"/>
                  <span className="font-bold text-white text-sm">{group.members.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-primary"/>
                  <span className="font-bold text-white text-sm">{group.likes.toLocaleString('pt-BR')}</span>
              </div>
          </div>
          <Button className="w-full font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">
            Entrar no Grupo
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </Link>
  );
}
