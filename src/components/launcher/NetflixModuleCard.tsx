import Image from "next/image";
import { Play } from "lucide-react";

type NetflixModuleCardProps = {
  title: string;
  thumbnailUrl: string;
};

export function NetflixModuleCard({ title, thumbnailUrl }: NetflixModuleCardProps) {
  return (
    <div className="group relative w-full h-[180px] rounded-lg cursor-pointer transition-all duration-300 bg-card border-2 border-transparent hover:border-primary hover:shadow-glow overflow-hidden">
      <Image
        src={thumbnailUrl}
        alt={title}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
      
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
        <div className="w-14 h-14 rounded-full bg-primary/80 flex items-center justify-center shadow-glow transition-transform group-hover:scale-110">
            <Play className="w-8 h-8 text-white fill-white" />
        </div>
      </div>

      <div className="absolute bottom-0 left-0 p-3 w-full">
        <h3 className="text-base font-bold text-white truncate">{title}</h3>
      </div>
    </div>
  );
}
