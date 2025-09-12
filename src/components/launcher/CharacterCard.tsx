
import Image from "next/image";
import { cn } from "@/lib/utils";

type CharacterCardProps = {
    imageUrl: string;
    alt: string;
}

export function CharacterCard({ imageUrl, alt }: CharacterCardProps) {
    return (
        <div className="group relative aspect-[9/16] w-full rounded-xl bg-card border-2 border-border/50 shadow-md overflow-hidden cursor-pointer transition-all duration-med ease-out hover:scale-105 hover:shadow-glow hover:border-primary">
            <Image 
                src={imageUrl}
                alt={alt}
                fill
                className="object-cover transition-transform duration-slow group-hover:scale-110"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
        </div>
    )
}
