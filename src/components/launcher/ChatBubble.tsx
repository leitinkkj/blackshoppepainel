
import Image from 'next/image';
import { cn } from '@/lib/utils';
import React from 'react';

type ChatBubbleProps = {
  avatarURL: string;
  name: string;
  text: string;
  role?: 'user' | 'mascote';
};

export const ChatBubble = React.memo(function ChatBubble({ avatarURL, name, text, role = 'user' }: ChatBubbleProps) {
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
            'max-w-xs rounded-lg px-3 py-2 text-sm text-foreground border bg-black',
            isMascote ? 'border-primary/50' : 'border-white/10'
          )}
        >
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
});
