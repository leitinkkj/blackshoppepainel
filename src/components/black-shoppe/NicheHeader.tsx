
"use client";
import type { Niche } from "@/lib/placeholder-data";

export function NicheHeader({ niche }: { niche: Niche }) {
  return (
    <div className="relative w-full py-24 md:py-32 overflow-hidden bg-black">
       <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
       <div 
        className="absolute inset-0 bg-radial-gradient"
        style={{ '--gradient-color': 'hsl(var(--primary) / 0.15)' } as React.CSSProperties}
       ></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full p-8 text-center">
        <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase neon-orange-text mb-4 animate-fade-in-up">
          {niche.name}
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl animate-fade-in-up" style={{animationDelay: '200ms'}}>
          {niche.description}
        </p>
      </div>
    </div>
  );
}

// Add these styles to globals.css or a relevant CSS file
/*
@layer utilities {
  .bg-grid-pattern {
    background-image: linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px);
    background-size: 40px 40px;
  }
  .bg-radial-gradient {
    background: radial-gradient(circle, var(--gradient-color) 0%, transparent 70%);
  }
}
*/
