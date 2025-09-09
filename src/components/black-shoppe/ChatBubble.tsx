
import Image from 'next/image';
import { cn } from '@/lib/utils';

type ChatBubbleProps = {
  avatar: string;
  name: string;
  message: string;
  isOwnMessage?: boolean;
};

export function ChatBubble({ avatar, name, message, isOwnMessage = false }: ChatBubbleProps) {
  return (
    <div className={cn('flex items-start gap-3', isOwnMessage ? 'flex-row-reverse' : 'flex-row')}>
      <Image
        src={avatar}
        alt={name}
        width={32}
        height={32}
        className="rounded-full mt-1"
      />
      <div className={cn('flex flex-col', isOwnMessage ? 'items-end' : 'items-start')}>
        <span className="text-xs text-muted-foreground px-2">{name}</span>
        <div
          className={cn(
            'max-w-xs rounded-xl px-3 py-2 text-sm text-foreground',
            isOwnMessage ? 'bg-primary/20' : 'bg-secondary'
          )}
        >
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
}
