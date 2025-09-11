
'use client';

import * as React from 'react';
import Image from 'next/image';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { ArrowLeft, Paperclip, Phone, Send, Video } from 'lucide-react';
import { chats, messages as initialMessages, Chat } from '@/lib/chat-data';
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels';

export default function ChatsPage() {
  const [activeChat, setActiveChat] = React.useState<Chat | null>(chats[0]);
  const [messages, setMessages] = React.useState(initialMessages);
  const [newMessage, setNewMessage] = React.useState('');

  const handleSendMessage = () => {
    if (newMessage.trim() === '' || !activeChat) return;

    const newMsg = {
      id: messages.length + 1,
      chatId: activeChat.id,
      sender: 'me',
      text: newMessage,
      timestamp: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  const showConversations = !isMobile || !activeChat;
  const showChat = !isMobile || activeChat;

  return (
    <div className="flex h-screen w-full flex-col bg-background text-foreground overflow-hidden">
      <AppHeader />
      <main className="flex flex-1 overflow-hidden">
        <PanelGroup direction="horizontal" className="flex-1">
          {/* Conversations List */}
          {showConversations && (
            <Panel defaultSize={30} minSize={25} maxSize={40} className="w-full flex-col border-r bg-muted/20 md:flex">
              <div className="p-4">
                <Input
                  placeholder="Pesquisar conversas..."
                  className="bg-input"
                />
              </div>
              <ScrollArea className="flex-1">
                <div className="flex flex-col">
                  {chats.map((chat) => (
                    <button
                      key={chat.id}
                      onClick={() => setActiveChat(chat)}
                      className={cn(
                        'flex items-center gap-3 p-4 text-left transition-colors hover:bg-muted/50',
                        { 'bg-primary/10': activeChat?.id === chat.id }
                      )}
                    >
                      <Avatar>
                        <AvatarImage src={chat.avatar} />
                        <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="font-bold text-foreground">{chat.name}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          {chat.lastMessage}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {chat.timestamp}
                      </span>
                    </button>
                  ))}
                </div>
              </ScrollArea>
            </Panel>
          )}
          
          {showConversations && showChat && (
              <PanelResizeHandle className="w-2 flex items-center justify-center bg-transparent group">
                  <div className="w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors" />
              </PanelResizeHandle>
          )}


          {/* Active Chat Window */}
          {showChat && (
            <Panel defaultSize={70} minSize={30}>
                <div
                    className={cn(
                        'w-full flex-col bg-card transition-transform duration-300 flex h-full'
                    )}
                    >
                    {activeChat ? (
                        <div className="flex flex-col h-full">
                        {/* Chat Header */}
                        <div className="flex items-center gap-4 border-b p-4">
                            <Button
                            variant="ghost"
                            size="icon"
                            className="md:hidden"
                            onClick={() => setActiveChat(null)}
                            >
                            <ArrowLeft />
                            </Button>
                            <Avatar>
                            <AvatarImage src={activeChat.avatar} />
                            <AvatarFallback>
                                {activeChat.name.charAt(0)}
                            </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                            <p className="font-bold text-foreground">
                                {activeChat.name}
                            </p>
                            <p className="text-sm text-muted-foreground">Online</p>
                            </div>
                            <div className="flex items-center gap-2">
                            <Button variant="ghost" size="icon">
                                <Phone className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Video className="h-5 w-5" />
                            </Button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <ScrollArea className="flex-1 p-6">
                            <div className="space-y-6">
                            {messages
                                .filter((m) => m.chatId === activeChat.id)
                                .map((message) => (
                                <div
                                    key={message.id}
                                    className={cn('flex items-end gap-3', {
                                    'justify-end': message.sender === 'me',
                                    })}
                                >
                                    {message.sender !== 'me' && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={activeChat.avatar} />
                                    </Avatar>
                                    )}
                                    <div
                                    className={cn(
                                        'max-w-xs rounded-lg p-3 text-sm md:max-w-md',
                                        {
                                        'bg-primary text-primary-foreground':
                                            message.sender === 'me',
                                        'bg-muted': message.sender !== 'me',
                                        }
                                    )}
                                    >
                                    <p>{message.text}</p>
                                    <p className="mt-1 text-right text-xs opacity-70">
                                        {message.timestamp}
                                    </p>
                                    </div>
                                </div>
                                ))}
                            </div>
                        </ScrollArea>

                        {/* Message Input */}
                        <div className="border-t p-4">
                            <div className="relative">
                            <Input
                                placeholder="Digite sua mensagem..."
                                value={newMessage}
                                onChange={(e) => setNewMessage(e.target.value)}
                                onKeyDown={(e) =>
                                e.key === 'Enter' && handleSendMessage()
                                }
                                className="pr-24"
                            />
                            <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-2">
                                <Button variant="ghost" size="icon">
                                <Paperclip className="h-5 w-5" />
                                </Button>
                                <Button onClick={handleSendMessage}>
                                <Send className="mr-2 h-4 w-4" />
                                Enviar
                                </Button>
                            </div>
                            </div>
                        </div>
                        </div>
                    ) : (
                        <div className="flex h-full flex-col items-center justify-center text-center">
                        <Image
                            src="https://i.imgur.com/lOmxGhh.png"
                            alt="Mascote Pensativo"
                            width={200}
                            height={200}
                        />
                        <h2 className="mt-4 text-2xl font-bold">
                            Selecione uma conversa
                        </h2>
                        <p className="text-muted-foreground">
                            Escolha uma das suas conversas para começar a conversar.
                        </p>
                        </div>
                    )}
                </div>
            </Panel>
            )}
        </PanelGroup>
      </main>
    </div>
  );
}

    