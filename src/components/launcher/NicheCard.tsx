
import { iconMap, Niche } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Sparkles } from "lucide-react";

type NicheCardProps = {
    niche: Niche;
}

export function NicheCard({ niche }: NicheCardProps) {
    const Icon = iconMap[niche.iconName] || Sparkles;

    return (
        <Link href={`/nicho/${niche.slug}`} className="group">
            <div className="relative aspect-square w-full rounded-lg bg-card border border-border shadow-sm overflow-hidden cursor-pointer transition-all duration-med ease-out hover:scale-105 hover:shadow-glow hover:border-primary/50 flex flex-col items-center justify-center p-2 text-center">
                 <Icon className="w-8 h-8 text-muted-foreground transition-colors duration-med group-hover:text-primary" />
                 <p className="text-xs text-muted-foreground mt-2 font-bold transition-colors duration-med group-hover:text-white truncate">{niche.name}</p>
                 {niche.isHot && <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary neon-box-glow" />}
            </div>
        </Link>
    )
}
