
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Crown } from 'lucide-react';

type FrenteiroCardProps = {
  id: string;
  name: string;
  avatar: string;
  isKing?: boolean;
};

export function FrenteiroCard({ id, name, avatar, isKing = false }: FrenteiroCardProps) {
  return (
    <div className="relative group w-24 h-28 flex-shrink-0">
      <div
        className={cn(
          'absolute inset-0 bg-gradient-to-br from-primary/60 to-orange-500/60 transition-all duration-300 group-hover:from-primary group-hover:to-orange-500 blur-sm group-hover:blur-md opacity-70 group-hover:opacity-100',
          'transform rotate-45'
        )}
      />
      <div
        className={cn(
          'relative w-full h-full bg-card/70 backdrop-blur-sm border-2 border-primary/50 text-center flex flex-col items-center justify-center p-2 transition-all duration-300 group-hover:border-primary group-hover:scale-105',
          'transform rotate-45 overflow-hidden'
        )}
      >
        <div className="transform -rotate-45 flex flex-col items-center justify-center h-full w-full">
          {isKing && <Crown className="absolute -top-1 w-5 h-5 text-amber-400 drop-shadow-[0_0_4px_#fBBF24]" />}
          <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-primary/70 mt-1">
            <Image src={avatar} alt={name} fill className="object-cover" />
          </div>
          <span className="text-white font-bold text-xs mt-1 truncate max-w-full">{name}</span>
          <span className="text-green-400 font-mono text-xs font-bold">#{id}</span>
        </div>
      </div>
    </div>
  );
}
