
'use client';
import { Rocket, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { ChatBubble } from './ChatBubble';
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { allUsers, messagePool, initialMessages as chatInitialMessages } from '@/lib/chat-data';
import type { Message, User } from '@/lib/chat-data';


export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>(chatInitialMessages);
  const messageCounterRef = useRef(0);
  const [typingUser, setTypingUser] = useState<User | null>(null);
  const scrollAreaViewportRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = useCallback(() => {
    if (scrollAreaViewportRef.current) {
      scrollAreaViewportRef.current.scrollTop = scrollAreaViewportRef.current.scrollHeight;
    }
  }, []);
  
  useEffect(() => {
    const simulateChat = () => {
      const user = allUsers[Math.floor(Math.random() * allUsers.length)];
      setTypingUser(user);

      const typingDuration = Math.random() * 2000 + 1500;
      setTimeout(() => {
        setTypingUser(null);
        
        const text = messagePool[messageCounterRef.current % messagePool.length];
        const newMessage: Message = {
          uid: `${Date.now()}-${Math.random()}`,
          chatId: 0,
          author: user,
          text: text,
          role: 'user',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prevMessages => [...prevMessages, newMessage]);
        messageCounterRef.current += 1;

      }, typingDuration);
    };

    const interval = setInterval(simulateChat, 5000); 

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    scrollToBottom();
  }, [messages, typingUser, scrollToBottom]);


  return (
    <div 
        className="relative w-full h-[360px] rounded-xl flex flex-col animate-fade-in-up border border-border" 
        style={{
            animationDelay: '150ms',
            backgroundImage: 'url(https://i.imgur.com/1uCrs2M.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
        }}
    >
      <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/30 backdrop-blur-sm rounded-t-xl">
        <h2 className="font-orbitron font-bold text-white chat-header-glitch" data-text="Chat Global">Chat Global</h2>
        <div className="flex items-center gap-1.5 h-6 px-2 rounded-full bg-secondary">
          <Zap className="w-3 h-3 text-bk-success" />
          <span className="text-xs font-semibold text-muted-foreground">
            1,245
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 p-4 bg-black/20 backdrop-blur-sm" viewportRef={scrollAreaViewportRef}>
        <div className="space-y-4">
          {messages.map(msg => (
              <ChatBubble key={msg.uid} avatarURL={msg.author.avatarURL} name={msg.author.name} text={msg.text} role={msg.role} />
          ))}
          {typingUser && (
            <div className="flex items-center gap-2 p-2 animate-bubble-enter">
              <span className="text-xs text-muted-foreground font-medium">{typingUser.name} está digitando</span>
              <div className="flex gap-1 items-center">
                <span className="h-1 w-1 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="h-1 w-1 bg-primary/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="h-1 w-1 bg-primary/50 rounded-full animate-bounce"></span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-3 border-t border-white/10 mt-auto bg-black/30 backdrop-blur-sm rounded-b-xl">
        <div className="relative">
          <Input
            placeholder="Escreva aqui..."
            className="h-10 rounded-md bg-input/80 border-border pr-10"
          />
          <Button
            size="icon"
            variant="ghost"
            className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground hover:text-primary"
          >
            <Rocket className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
