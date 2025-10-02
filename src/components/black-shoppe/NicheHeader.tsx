
import { iconMap } from "@/lib/placeholder-data";
import type { Niche } from "@/lib/placeholder-data";
import { Sparkles } from "lucide-react";

export function NicheHeader({ niche }: { niche: Niche }) {
    const Icon = iconMap[niche.iconName as keyof typeof iconMap] || Sparkles;

    return (
        <section className="relative w-full py-12 md:py-16 overflow-hidden">
            <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
            <div 
                className="absolute inset-0 bg-radial-gradient"
                style={{ '--gradient-color': 'hsl(var(--primary) / 0.15)' } as React.CSSProperties}
            ></div>
             <div 
                className="absolute top-0 left-0 w-64 h-64 opacity-20"
            >
                <div className="w-full h-full bg-radial-gradient" style={{'--gradient-color': 'hsl(var(--primary))'} as React.CSSProperties}></div>
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 sm:p-8 text-center">
                <div className="mb-4 rounded-full p-4 sm:p-5 bg-primary/10 border-2 border-primary/30 shadow-[0_0_20px_hsl(var(--primary)/0.4)]">
                   {Icon && <Icon className="w-12 h-12 sm:w-16 sm:h-16 text-primary" />}
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-headline font-bold uppercase neon-orange-text mb-4 animate-fade-in-up">
                    {niche.name}
                </h1>
                <p className="text-base sm:text-lg text-muted-foreground max-w-2xl animate-fade-in-up" style={{animationDelay: '200ms'}}>
                    {niche.description}
                </p>
            </div>
        </section>
    );
}
