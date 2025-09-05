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
          "group relative aspect-[9/16] w-64 flex-shrink-0 overflow-hidden rounded-xl transition-all duration-500 ease-in-out cursor-pointer",
          "border border-white/10",
          isActive ? "scale-100 opacity-100 shadow-lg" : "scale-90 opacity-80"
        )}
      >
        <Image
          src={group.imageUrl}
          alt="Imagem do Grupo"
          fill
          sizes="256px"
          className="object-cover group-hover:scale-105 transition-transform duration-300 rounded-xl"
        />
        
        {/* Overlay and button appear on hover */}
        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex justify-around items-center mb-4 p-2 rounded-lg glassmorphism opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
              <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary"/>
                  <span className="font-bold text-white text-sm">{group.members.toLocaleString('pt-BR')}</span>
              </div>
              <div className="flex items-center gap-2">
                  <ThumbsUp className="w-5 h-5 text-primary"/>
                  <span className="font-bold text-white text-sm">{group.likes.toLocaleString('pt-BR')}</span>
              </div>
          </div>
          <Button className="w-full font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow opacity-0 group-hover:opacity-100 group-hover:animate-[fade-in-up_0.5s_ease-out_forwards] animation-delay-200">
            Entrar no Grupo
            <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </Link>
  );
}
