
'use client';
import { Crown, Zap } from 'lucide-react';
import { ScrollArea } from '../ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { cn } from '@/lib/utils';
import React from 'react';

const frenteiros = [
  { name: 'Ruan', avatar: 'https://picsum.photos/seed/frenteiro1/40/40', status: 'online' },
  { name: 'Camila', avatar: 'https://picsum.photos/seed/frenteiro2/40/40', status: 'online' },
  { name: 'Pedro', avatar: 'https://picsum.photos/seed/frenteiro3/40/40', status: 'away' },
  { name: 'Ana', avatar: 'https://picsum.photos/seed/frenteiro4/40/40', status: 'online' },
  { name: 'Thiago', avatar: 'https://picsum.photos/seed/frenteiro5/40/40', status: 'dnd' },
  { name: 'Julia', avatar: 'https://picsum.photos/seed/frenteiro6/40/40', status: 'online' },
  { name: 'Marcos', avatar: 'https://picsum.photos/seed/frenteiro7/40/40', status: 'offline' },
  { name: 'Beatriz', avatar: 'https://picsum.photos/seed/frenteiro8/40/40', status: 'online' },
  { name: 'Leo', avatar: 'https://picsum.photos/seed/frenteiro9/40/40', status: 'online' },
];

export function FrenteirosPanel() {
  return (
    <div className="relative w-full h-[360px] rounded-xl flex flex-col animate-fade-in-up glassmorphism border border-border" style={{animationDelay: '150ms'}}>
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h2 className="font-orbitron font-bold text-white flex items-center gap-2">
            <Crown className="w-5 h-5 text-primary" />
            Frenteiros
        </h2>
        <div className="flex items-center gap-1.5 h-6 px-2 rounded-full bg-secondary">
          <Zap className="w-3 h-3 text-bk-success" />
          <span className="text-xs font-semibold text-muted-foreground">
            {frenteiros.filter(f => f.status === 'online').length} Ativos
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 p-2">
        <div className="space-y-1">
          {frenteiros.map((user, index) => (
            <div key={index} className="flex items-center gap-3 p-2 rounded-md hover:bg-white/5 transition-colors cursor-pointer">
              <Avatar className="h-9 w-9 relative">
                <AvatarImage src={user.avatar} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                <span className={cn(
                    "absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full border-2 border-card",
                    user.status === 'online' && 'bg-green-500',
                    user.status === 'away' && 'bg-yellow-500',
                    user.status === 'dnd' && 'bg-red-500',
                    user.status === 'offline' && 'bg-gray-500'
                )} />
              </Avatar>
              <p className="text-sm font-medium text-foreground truncate">{user.name}</p>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
