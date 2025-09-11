
import Image from "next/image";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

type FeaturedCardProps = {
    title: string;
    subtitle: string;
    imageUrl: string;
    tag?: string;
}

export function FeaturedCard({title, subtitle, imageUrl, tag}: FeaturedCardProps) {
    return (
        <div className="group relative aspect-[260/150] w-full rounded-lg bg-card border border-border shadow-md overflow-hidden cursor-pointer transition-all duration-med ease-out hover:scale-105 hover:shadow-glow hover:border-primary/50">
            <Image 
                src={imageUrl}
                alt={title}
                fill
                className="object-cover transition-transform duration-slow group-hover:scale-110"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
             {tag && <div className="absolute top-2 right-2 text-xs font-bold bg-primary text-primary-foreground px-2 py-0.5 rounded-full">{tag}</div>}
             <div className="absolute bottom-0 left-0 p-3 w-full">
                <h3 className="font-orbitron font-bold text-sm text-white truncate">{title}</h3>
                <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
             </div>
             <div className="absolute top-2 left-2 w-7 h-7 flex items-center justify-center rounded-md bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4 text-white" />
             </div>
        </div>
    )
}
