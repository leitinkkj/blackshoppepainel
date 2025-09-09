
'use client';

import Image from "next/image";

type Message = {
    id: number;
    user: {
        name: string;
        avatar: string;
    };
    text: string;
};

type ChatBubbleProps = {
    message: Message;
};

export function ChatBubble({ message }: ChatBubbleProps) {
    const isCurrentUser = message.user.name === 'Você';

    return (
        <div className={`flex items-start gap-3 ${isCurrentUser ? 'justify-end' : ''}`}>
            {!isCurrentUser && (
                <Image src={message.user.avatar} alt={message.user.name} width={40} height={40} className="rounded-full" />
            )}
            <div className={`flex flex-col ${isCurrentUser ? 'items-end' : 'items-start'}`}>
                <span className="text-xs text-muted-foreground mb-1">{message.user.name}</span>
                <div className={`rounded-lg px-4 py-2 max-w-xs ${isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-secondary'}`}>
                    <p className="text-sm">{message.text}</p>
                </div>
            </div>
             {isCurrentUser && (
                <Image src={message.user.avatar} alt={message.user.name} width={40} height={40} className="rounded-full" />
            )}
        </div>
    );
}
