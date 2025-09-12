import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type FrenteirosTriggerCardProps = {
  onClick: () => void;
  isOpen: boolean;
};

export function FrenteirosTriggerCard({ onClick, isOpen }: FrenteirosTriggerCardProps) {
  return (
    <div
      onClick={onClick}
      className="relative h-32 w-full rounded-xl bg-card border border-border shadow-default overflow-hidden group cursor-pointer flex items-center justify-between px-6 transition-all hover:border-primary/50"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-opacity"
        style={{ backgroundImage: 'url(https://i.imgur.com/1uCrs2M.png)' }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10">
        <h2 className="font-orbitron font-bold text-3xl text-white uppercase neon-orange-text">FRENTEIROS</h2>
        <p className="text-base text-muted-foreground max-w-lg mt-1">
          Clique aqui para ver o contato dos maiores transportadores de encomendas do Paraguay com as taxas mais baixas.
        </p>
      </div>
      <ChevronRight 
        className={cn(
            "relative z-10 w-8 h-8 text-muted-foreground group-hover:text-primary transition-all duration-300",
            isOpen && "rotate-90"
        )} 
      />
    </div>
  );
}
