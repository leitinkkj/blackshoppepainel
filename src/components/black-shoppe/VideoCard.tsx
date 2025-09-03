
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type VideoCardProps = {
    title: string;
    description: string;
    thumbnail: string;
    duration: string;
};

export function VideoCard({ title, thumbnail, duration, description }: VideoCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-lg cursor-pointer transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-primary/20 animate-fade-in-up">
            <div className="relative aspect-video w-full">
                <Image
                    src={thumbnail}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/50">
                    <PlayCircle className="w-16 h-16 text-white/80 drop-shadow-[0_2px_8px_hsl(var(--primary)/0.7)]" />
                </div>
                 <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded-full font-mono">{duration}</div>
            </div>
            <div className="p-4 bg-card/80">
                <h3 className="font-headline text-lg font-bold text-white soft-glow truncate mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-snug h-10 overflow-hidden">
                    {description}
                </p>
            </div>
        </div>
    );
}
