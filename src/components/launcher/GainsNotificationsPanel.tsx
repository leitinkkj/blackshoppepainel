
'use client';

import * as React from 'react';
import Image from 'next/image';
import { Flame, Gem } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const gainsData = [
  { id: 1, icon: Gem, user: 'Ruan', action: 'minerou', item: 'iPhone 16 por R$1499', type: 'normal' as const },
  { id: 2, icon: Flame, user: 'Camila', action: 'achou', item: 'Nike Air Force por R$199', type: 'highlight' as const },
  { id: 3, icon: Gem, user: 'Pedro', action: 'garantiu', item: 'Macbook Pro por R$2k', type: 'normal' as const },
  { id: 4, icon: Flame, user: 'Ana', action: 'minerou', item: 'perfume Dior por R$250', type: 'highlight' as const },
  { id: 5, icon: Gem, user: 'Thiago', action: 'encontrou', item: 'TV 65\' por R$1200', type: 'normal' as const },
  { id: 6, icon: Flame, user: 'Julia', action: 'achou', item: 'Smartwatch V9 com 30% OFF', type: 'highlight' as const },
  { id: 7, icon: Gem, user: 'Marcos', action: 'garantiu', item: 'Teclado Gamer por R$99', type: 'normal' as const },
];

type GainNotification = {
  id: number;
  icon: React.ElementType;
  user: string;
  action: string;
  item: string;
  type: 'normal' | 'highlight';
  avatar?: string;
};

const GainCard = ({ notification }: { notification: GainNotification }) => {
  const isHighlight = notification.type === 'highlight';
  const Icon = notification.icon;

  return (
    <div className={cn(
        "flex items-center gap-3 p-2.5 rounded-lg bg-white/5 animate-fade-in-up",
        isHighlight && "bg-primary/10 border border-primary/20"
    )}>
      <Image src={notification.avatar || `https://picsum.photos/seed/${notification.user}/40`} alt={notification.user} width={32} height={32} className="rounded-full" />
      <div className="flex-1 overflow-hidden text-sm">
        <p className="truncate">
          <span className="font-bold text-white">{notification.user}</span>
          <span className="text-muted-foreground"> {notification.action} </span>
          <span className="font-semibold text-primary">{notification.item}</span>
        </p>
         <div className="flex items-center gap-2">
            <Icon className={cn("w-4 h-4", isHighlight ? "text-red-500" : "text-green-400")} />
            <span className={cn("font-bold text-xs", isHighlight ? "text-red-400" : "text-green-400")}>
                {isHighlight ? "OFERTA QUENTE" : "LUCRO GARANTIDO"}
            </span>
        </div>
      </div>
    </div>
  );
};

export function GainsNotificationsPanel() {
  const [notifications, setNotifications] = React.useState<GainNotification[]>([]);
  const gainCounterRef = React.useRef(0);

  React.useEffect(() => {
    // Initial notifications
    setNotifications(
        gainsData.slice(0, 5).map((gain, index) => ({
            ...gain,
            id: Date.now() + index,
        }))
    );
    gainCounterRef.current = 5;

    const interval = setInterval(() => {
      const nextGainIndex = gainCounterRef.current % gainsData.length;
      const newNotification: GainNotification = {
        ...gainsData[nextGainIndex],
        id: Date.now(),
      };

      setNotifications(prev => [newNotification, ...prev.slice(0, 19)]);
      gainCounterRef.current += 1;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="relative w-full h-full rounded-xl flex flex-col border border-border"
      style={{
          backgroundImage: 'url(https://i.imgur.com/1uCrs2M.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
      }}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/30 backdrop-blur-sm rounded-t-xl flex-shrink-0">
        <h2 className="font-orbitron font-bold text-white">Notificações de Ganhos</h2>
        <div className="flex items-center gap-1.5 h-6 px-2 rounded-full bg-secondary">
          <Flame className="w-3 h-3 text-primary" />
          <span className="text-xs font-semibold text-muted-foreground">
            Ao Vivo
          </span>
        </div>
      </div>
      <ScrollArea className="flex-1 p-4 bg-black/20 backdrop-blur-sm rounded-b-xl">
        <div className="space-y-2">
          {notifications.map((notification) => (
            <GainCard key={notification.id} notification={notification} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
