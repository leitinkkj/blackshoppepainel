
import Image from "next/image";
import { PlayCircle } from "lucide-react";

type AulaNetflixCardProps = {
  title: string;
  description: string;
  thumbnailUrl: string;
};

export function AulaNetflixCard({ title, description, thumbnailUrl }: AulaNetflixCardProps) {
  return (
    <div className="group relative w-full overflow-hidden rounded-lg cursor-pointer transition-all duration-300 aspect-[16/9] bg-card border-2 border-transparent hover:border-primary hover:scale-105 hover:shadow-glow">
      <Image
        src={thumbnailUrl}
        alt={title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <PlayCircle className="w-12 h-12 text-white/80" />
      </div>

      <div className="absolute bottom-0 left-0 p-3 w-full">
        <h3 className="text-base font-bold text-white truncate">{title}</h3>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
    </div>
  );
}
