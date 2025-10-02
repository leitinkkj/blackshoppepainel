
'use client';

import * as React from 'react';
import Image from 'next/image';
import { Flame, Gem } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { notifications as allNotifications, type Notification as MinerNotification } from '@/lib/minerador-data';
import placeholderImages from '@/app/lib/placeholder-images.json';

const NotificationCard = ({ notification }: { notification: MinerNotification }) => {
  const isHighlight = notification.type === 'highlight';
  const Icon = isHighlight ? Flame : Gem;

  return (
    <div className={cn(
        "flex items-center gap-3 p-2.5 rounded-lg bg-black/50 animate-fade-in-up",
        isHighlight && "bg-primary/10 border border-primary/20"
    )}>
      <Image src={notification.avatar} alt={notification.user} width={32} height={32} className="rounded-full" />
      <div className="flex-1 overflow-hidden text-sm">
        <p className="truncate">
          <span className="font-bold text-white">{notification.user}</span>
          <span className="text-muted-foreground"> achou </span>
          <span className="font-semibold text-primary">{notification.product}</span>
        </p>
        <div className="flex items-center gap-2">
            <Icon className={cn("w-4 h-4", isHighlight ? "text-red-500" : "text-green-400")} />
            <span className={cn("font-bold text-xs", isHighlight ? "text-red-400" : "text-green-400")}>
                {notification.details}
            </span>
        </div>
      </div>
    </div>
  );
};

export function GainsNotificationsPanel() {
  const [notifications, setNotifications] = React.useState<MinerNotification[]>([]);
  const gainCounterRef = React.useRef(0);

  React.useEffect(() => {
    // Initial notifications
    setNotifications(allNotifications.slice(0, 7).map((n, i) => ({...n, id: Date.now() + i })));
    gainCounterRef.current = 7;

    const interval = setInterval(() => {
      const nextGainIndex = gainCounterRef.current % allNotifications.length;
      const newNotification: MinerNotification = {
        ...allNotifications[nextGainIndex],
        id: Date.now(),
      };

      setNotifications(prev => [newNotification, ...prev.slice(0, 19)]);
      gainCounterRef.current += 1;
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div 
      className="relative w-full h-[360px] rounded-xl flex flex-col border border-border"
      style={{
          backgroundImage: `url(${placeholderImages.backgrounds.launcherWidgets})`,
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
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
