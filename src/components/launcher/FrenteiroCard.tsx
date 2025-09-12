import Image from 'next/image';
import { Star, Crown, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

type FrenteiroCardProps = {
  id: string;
  name: string;
  avatar: string;
  statusIcon?: 'star' | 'crown' | 'zap';
};

const statusIcons = {
  star: Star,
  crown: Crown,
  zap: Zap,
};

export function FrenteiroCard({ id, name, avatar, statusIcon }: FrenteiroCardProps) {
  const Icon = statusIcon ? statusIcons[statusIcon] : null;

  return (
    <div className="relative group w-40 h-40">
      {/* Clipped Diamond Shape */}
      <div
        className={cn(
          'absolute inset-0 bg-card border-2 border-primary/50 transition-all duration-300 group-hover:border-primary group-hover:scale-105 group-hover:shadow-glow',
          'flex items-center justify-center'
        )}
        style={{
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
        }}
      >
        <div className="relative flex flex-col items-center justify-center text-center">
            {Icon && (
                <div className="absolute -top-8">
                     <Icon className="w-5 h-5 text-amber-400 drop-shadow-[0_0_5px_currentColor]" />
                </div>
            )}
          
            <Image
                src={avatar}
                alt={name}
                width={64}
                height={64}
                className="rounded-full border-2 border-white/20 mb-1"
            />
            <p className="font-bold text-sm text-white truncate">{name}</p>
            <p className="font-mono text-xs text-green-400">#{id}</p>
        </div>
      </div>
    </div>
  );
}
