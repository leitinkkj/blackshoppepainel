
"use client";
import type { Niche } from "@/lib/placeholder-data";

// The icon is a React component and cannot be passed from a server component.
// We are only using name and description here anyway.
type NicheHeaderProps = {
  niche: Omit<Niche, 'icon'>;
};

export function NicheHeader({ niche }: NicheHeaderProps) {
  return (
    <div className="relative w-full py-16 md:py-24 overflow-hidden bg-black">
       <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
       <div 
        className="absolute inset-0 bg-radial-gradient"
        style={{ '--gradient-color': 'hsl(var(--primary) / 0.15)' } as React.CSSProperties}
       ></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-4 sm:p-8 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-headline font-bold uppercase neon-orange-text mb-4 animate-fade-in-up">
          {niche.name}
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl animate-fade-in-up" style={{animationDelay: '200ms'}}>
          {niche.description}
        </p>
      </div>
    </div>
  );
}
