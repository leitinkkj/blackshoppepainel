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
      className="relative h-24 w-full rounded-xl bg-card border border-border shadow-default overflow-hidden group cursor-pointer flex items-center justify-between px-6 transition-all hover:border-primary/50"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-5 group-hover:opacity-10 transition-opacity"
        style={{ backgroundImage: 'url(https://i.imgur.com/1uCrs2M.png)' }}
      />
      <div className="relative">
        <p className="text-lg text-muted-foreground group-hover:text-primary transition-colors">
          Clique para ver os membros em destaque
        </p>
      </div>
      <ChevronRight 
        className={cn(
            "w-8 h-8 text-muted-foreground group-hover:text-primary transition-all duration-300",
            isOpen && "rotate-90"
        )} 
      />
    </div>
  );
}
