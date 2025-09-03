
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type VideoCardProps = {
    title: string;
    thumbnail: string;
    duration: string;
};

export function VideoCard({ title, thumbnail, duration }: VideoCardProps) {
    return (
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
}
