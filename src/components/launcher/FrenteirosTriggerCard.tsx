
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FrenteirosTriggerCard({ onClick, isOpen }: { onClick: () => void; isOpen: boolean }) {
  return (
    <button
      onClick={onClick}
      className="relative w-full h-32 rounded-xl group overflow-hidden bg-card border border-border/50 shadow-default transition-all duration-300 hover:border-primary/50 hover:shadow-glow cursor-pointer"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-10 transition-opacity duration-300 group-hover:opacity-20"></div>
       <div 
          className="absolute inset-0 bg-radial-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ '--gradient-color': 'hsl(var(--primary) / 0.15)' } as React.CSSProperties}
      ></div>

      <div className="relative w-full h-full flex items-center justify-center text-center p-4">
        <div className="flex flex-col items-center">
            <h2 className="font-orbitron font-bold text-3xl text-white">
                <span className="hero-glitch-text" data-text="FRENTEIROS">
                FRENTEIROS
                </span>
            </h2>
            <p className="text-muted-foreground text-sm mt-1 transition-colors group-hover:text-primary">
                Clique para ver os membros em destaque
            </p>
        </div>
        <ChevronRight className={cn(
            "absolute right-4 w-8 h-8 text-muted-foreground transition-all duration-300 group-hover:text-primary group-hover:translate-x-1",
            isOpen && "rotate-90"
        )} />
      </div>
    </button>
  );
}
