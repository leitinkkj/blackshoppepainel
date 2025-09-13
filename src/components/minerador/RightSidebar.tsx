
'use client';

import * as React from 'react';
import Image from 'next/image';
import { ScrollArea } from '../ui/scroll-area';
import { notifications as initialNotifications } from '@/lib/minerador-data';
import { Flame, Gem } from 'lucide-react';
import { cn } from '@/lib/utils';

type Notification = typeof initialNotifications[0];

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

export function RightSidebar() {
    const [notifications, setNotifications] = React.useState(initialNotifications);
    const scrollAreaRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setNotifications(prev => {
                const newNotification = initialNotifications[Math.floor(Math.random() * initialNotifications.length)];
                return [{...newNotification, id: Date.now()}, ...prev.slice(0, 20)];
            });
        }, 3000); // Adiciona uma nova notificação a cada 3 segundos

        return () => clearInterval(interval);
    }, []);

    React.useEffect(() => {
        if(scrollAreaRef.current) {
            scrollAreaRef.current.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [notifications])

  return (
    <aside className="glassmorphism rounded-xl flex flex-col p-2 overflow-hidden">
      <h2 className="font-bold uppercase text-sm text-muted-foreground tracking-wider px-3 py-2 flex-shrink-0">
        Notificações em Tempo Real
      </h2>
      <ScrollArea className="flex-1 pr-2" viewportRef={scrollAreaRef}>
        <div className="space-y-2">
          {notifications.map((notification) => (
            <NotificationCard key={notification.id} notification={notification} />
          ))}
        </div>
      </ScrollArea>
    </aside>
  );
}
