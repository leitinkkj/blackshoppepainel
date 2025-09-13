
'use client';

import { ShoppingBag, Building, Globe } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { centros, type Centro } from '@/lib/minerador-data';
import { ScrollArea } from '../ui/scroll-area';
import { cn } from '@/lib/utils';

const iconMap = {
  shopping: ShoppingBag,
  atacado: Building,
  internacional: Globe,
};

const CenterCard = ({ 
    center, 
    isSelected,
    onSelect 
}: { 
    center: Centro;
    isSelected: boolean;
    onSelect: () => void;
}) => {
  const Icon = iconMap[center.type];

  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <button 
            onClick={onSelect}
            className={cn(
                "group flex items-center justify-between p-3 rounded-lg hover:bg-white/10 transition-all cursor-pointer w-full text-left border-2",
                isSelected ? "border-primary/80 bg-primary/10 animate-neon-breath" : "border-transparent"
            )}
          >
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className={cn("font-semibold text-sm", isSelected ? "text-primary" : "text-white")}>{center.name}</span>
            </div>
            <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-mono text-green-400">{center.activePromos}</span>
            </div>
          </button>
        </TooltipTrigger>
        <TooltipContent side="right">
          <p>{center.tooltip}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export function LeftSidebar({ selectedCenter, onSelectCenter }: { selectedCenter: Centro | null, onSelectCenter: (center: Centro) => void }) {
  return (
    <aside className="glassmorphism rounded-xl flex flex-col p-2 h-full min-h-[300px] lg:h-full lg:min-h-0">
      <h2 className="font-bold uppercase text-sm text-muted-foreground tracking-wider px-3 py-2 flex-shrink-0">
        Centros de Comercialização
      </h2>
      <ScrollArea className="flex-1 pr-2">
        <div className="space-y-1">
          {centros.map((center) => (
            <CenterCard 
                key={center.name} 
                center={center}
                isSelected={selectedCenter?.name === center.name}
                onSelect={() => onSelectCenter(center)}
             />
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
