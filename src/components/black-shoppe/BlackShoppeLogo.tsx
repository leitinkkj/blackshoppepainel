
import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

export function BlackShoppeLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 font-audiowide text-foreground", className)}>
        <Flame className="w-full h-full" />
        <span className="text-2xl font-bold tracking-wider uppercase">BLACK SHOPPE</span>
    </div>
  );
}
