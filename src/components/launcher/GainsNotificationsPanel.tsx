
'use client';

import * as React from 'react';
import { Flame, Gem, Rocket, Trophy, Gift, Zap } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

const gainsData = [
  { icon: Gem, user: 'Ruan', action: 'minerou', item: 'iPhone 16 por R$1499' },
  { icon: Trophy, user: 'Camila', action: 'achou', item: 'Nike Air Force por R$199' },
  { icon: Rocket, user: 'Pedro', action: 'garantiu', item: 'Macbook Pro por R$2k' },
  { icon: Gift, user: 'Ana', action: 'minerou', item: 'perfume Dior por R$250' },
  { icon: Zap, user: 'Thiago', action: 'encontrou', item: 'TV 65\' por R$1200' },
  { icon: Gem, user: 'Julia', action: 'achou', item: 'Smartwatch V9 com 30% OFF' },
  { icon: Trophy, user: 'Marcos', action: 'garantiu', item: 'Teclado Gamer por R$99' },
];

type GainNotification = {
  id: number;
  icon: React.ElementType;
  user: string;
  action: string;
  item: string;
};

const GainCard = ({ notification }: { notification: GainNotification }) => {
  const Icon = notification.icon;
  return (
    <div className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5 animate-fade-in-up">
      <div className="p-1.5 bg-primary/10 rounded-md">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className="flex-1 overflow-hidden text-sm">
        <p className="truncate">
          <span className="font-bold text-white">{notification.user}</span>
          <span className="text-muted-foreground"> {notification.action} </span>
          <span className="font-semibold text-primary">{notification.item}</span>
        </p>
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
    }, 4000);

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
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/30 backdrop-blur-sm rounded-t-xl">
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
