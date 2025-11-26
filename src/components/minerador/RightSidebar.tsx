
'use client';

import * as React from 'react';
import Image from 'next/image';
import { ScrollArea } from '../ui/scroll-area';
import { notifications as allNotifications, type Notification, type Centro } from '@/lib/minerador-data';
import { Flame, Gem } from 'lucide-react';
import { cn } from '@/lib/utils';

const NotificationCard = ({ notification }: { notification: Notification }) => {
  const isHighlight = notification.type === 'highlight';
  const Icon = isHighlight ? Flame : Gem;

  return (
    <div className={cn(
        "flex items-center gap-3 p-2.5 rounded-lg bg-white/5 animate-fade-in-up",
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
            <span className={cn("font-bold", isHighlight ? "text-red-400" : "text-green-400")}>
                {notification.details}
            </span>
        </div>
      </div>
    </div>
  );
};

export function RightSidebar({ selectedCenter }: { selectedCenter: Centro | null }) {
    const [notifications, setNotifications] = React.useState<Notification[]>([]);
    
    const getFilteredNotifications = React.useCallback(() => {
        if (selectedCenter) {
            // Simula notificações específicas para o centro selecionado
            return allNotifications.filter(n => n.center === selectedCenter.id).slice(0, 10);
        }
        return allNotifications.slice(0, 10);
    }, [selectedCenter]);

    React.useEffect(() => {
        setNotifications(getFilteredNotifications());

        const interval = setInterval(() => {
            const pool = selectedCenter 
                ? allNotifications.filter(n => n.center === selectedCenter.id)
                : allNotifications;
            
            if (pool.length === 0) return;

            const newNotification = pool[Math.floor(Math.random() * pool.length)];
            
            setNotifications(prev => 
                [{...newNotification, id: Date.now()}, ...prev.slice(0, 19)]
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [selectedCenter, getFilteredNotifications]);

  return (
    <aside className="glassmorphism rounded-xl flex flex-col p-2 h-full min-h-[300px] lg:h-full lg:max-h-[calc(100vh-10rem)]">
      <h2 className="font-bold uppercase text-sm text-muted-foreground tracking-wider px-3 py-2 flex-shrink-0">
        {selectedCenter ? `Notificações de ${selectedCenter.name}` : 'Notificações em Tempo Real'}
      </h2>
      <ScrollArea className="flex-1 pr-2">
        <div className="space-y-2">
          {notifications.map((notification) => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
