
import Image from "next/image";
import { Users, ThumbsUp } from "lucide-react";
import { cn } from "@/lib/utils";

type GroupCardProps = {
  group: {
    imageUrl: string;
    members: number;
    likes: number;
  };
  isActive: boolean;
};

export function GroupCard({ group, isActive }: GroupCardProps) {
  return (
    <div
      className={cn(
        "relative aspect-[3/4] w-64 flex-shrink-0 overflow-hidden rounded-xl transition-all duration-500 ease-in-out cursor-pointer",
        isActive ? "scale-100 opacity-100" : "scale-90 opacity-50 blur-sm"
      )}
    >
      <Image
        src={group.imageUrl}
        alt="Imagem do Grupo"
        fill
        sizes="256px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
      <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-xl group-hover:ring-primary/50 transition-all" />
      
      <div className={cn(
        "absolute bottom-0 left-0 right-0 p-4 transition-all duration-300",
        isActive ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      )}>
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
      </div>
    </div>
  );
}
