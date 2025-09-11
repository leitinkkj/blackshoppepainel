
import Image from 'next/image';
import { cn } from '@/lib/utils';

type ChatBubbleProps = {
  avatarURL: string;
  name: string;
  text: string;
  role?: 'user' | 'mascote';
};

export function ChatBubble({ avatarURL, name, text, role = 'user' }: ChatBubbleProps) {
  const isMascote = role === 'mascote';
  return (
    <div className="flex items-start gap-3 animate-bubble-enter">
      <Image
        src={avatarURL}
        alt={name}
        width={32}
        height={32}
        className={cn(
            'rounded-full mt-1 border-2',
            isMascote ? 'border-primary' : 'border-transparent'
        )}
      />
      <div className="flex flex-col items-start">
        <span className="text-xs text-muted-foreground px-2">{name}</span>
        <div
          className={cn(
            'max-w-xs rounded-lg px-3 py-2 text-sm text-foreground glassmorphism border',
            isMascote ? 'border-primary/50 bg-black/30' : 'border-white/10 bg-black/20'
          )}
        >
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
}

    