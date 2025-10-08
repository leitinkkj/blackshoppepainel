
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
import { chats, messages as initialMessages, type Chat, type Message } from '@/lib/chat-data';
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
} from 'react-resizable-panels';

const ChatListItem = React.memo(({ chat, activeChat, onClick }: { chat: Chat, activeChat: Chat | null, onClick: (chat: Chat) => void }) => (
    <button
        onClick={() => onClick(chat)}
        className={cn(
            'flex items-center gap-3 p-4 text-left transition-colors hover:bg-muted/50 w-full',
            { 'bg-primary/10': activeChat?.id === chat.id }
        )}
    >
        <Avatar>
            <AvatarImage src={chat.avatar} />
            <AvatarFallback>{chat.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1 overflow-hidden">
            <p className="font-bold text-foreground truncate">{chat.name}</p>
            <p className="text-sm text-muted-foreground truncate">
                {chat.lastMessage}
            </p>
        </div>
        <span className="text-xs text-muted-foreground ml-auto">
            {chat.timestamp}
        </span>
    </button>
));
ChatListItem.displayName = 'ChatListItem';


const ChatCategoryTitle = ({ title }: { title: string }) => (
    <h2 className="px-4 py-2 text-sm font-bold text-muted-foreground uppercase tracking-wider">
        {title}
    </h2>
);

export default function ChatsPage() {
  const [activeChat, setActiveChat] = React.useState<Chat | null>(chats[0]);
  const [messages, setMessages] = React.useState<Message[]>(initialMessages);
  const [newMessage, setNewMessage] = React.useState('');
  const [isMobile, setIsMobile] = React.useState(false);
  const [showChatList, setShowChatList] = React.useState(true);

  React.useEffect(() => {
    const checkIsMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) {
        setShowChatList(true); // Always show list on desktop
      } else if (activeChat) {
        setShowChatList(false); // Hide list if a chat is active on mobile
      }
    };
    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, [activeChat]);

  const handleSendMessage = () => {
    if (newMessage.trim() === '' || !activeChat) return;
    const now = new Date();
    const newMsg: Message = {
      uid: String(Date.now()),
      chatId: activeChat.id,
      author: {
          name: 'Me',
          avatarURL: 'https://picsum.photos/seed/me/40/40',
      },
      text: newMessage,
      timestamp: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`,
      role: 'user',
    };

    setMessages([...messages, newMsg]);
    setNewMessage('');
  };
  
  const handleChatClick = React.useCallback((chat: Chat) => {
    setActiveChat(chat);
    if(isMobile) {
      setShowChatList(false);
    }
  }, [isMobile]);

  const handleBackToChatList = () => {
      setShowChatList(true);
      setActiveChat(null);
  }

  const pinnedChats = chats.filter(c => c.category === 'pinned');
  const communityChats = chats.filter(c => c.category === 'community');
  const dmChats = chats.filter(c => c.category === 'dm');

  const activeChatMessages = messages.filter((m) => m.chatId === activeChat?.id);

  if (isMobile) {
      return (
        <div className="flex h-screen w-full flex-col bg-transparent text-foreground overflow-hidden">
          <AppHeader />
          <div className="flex flex-1 overflow-hidden">
              {showChatList ? (
                <div className="w-full flex flex-col border-r bg-muted/20">
                    <div className="p-4">
                    <Input
                        placeholder="Pesquisar conversas..."
                        className="bg-input"
                    />
                    </div>
                    <ScrollArea className="flex-1">
                    <div className="flex flex-col">
                        {pinnedChats.length > 0 && (
                            <>
                                <ChatCategoryTitle title="Fixados" />
                                {pinnedChats.map((chat) => (
                                <ChatListItem key={chat.id} chat={chat} activeChat={activeChat} onClick={handleChatClick} />
                                ))}
                            </>
                        )}
                        {communityChats.length > 0 && (
                            <div className='mt-4'>
                                <ChatCategoryTitle title="Comunidades do Painel" />
                                {communityChats.map((chat) => (
                                <ChatListItem key={chat.id} chat={chat} activeChat={activeChat} onClick={handleChatClick} />
                                ))}
                            </div>
                        )}
                        {dmChats.length > 0 && (
                            <div className='mt-4'>
                                <ChatCategoryTitle title="Mensagens Diretas" />
                                {dmChats.map((chat) => (
                                <ChatListItem key={chat.id} chat={chat} activeChat={activeChat} onClick={handleChatClick} />
                                ))}
                            </div>
                        )}
                    </div>
                    </ScrollArea>
                </div>
              ) : (
                <div className='w-full flex-col bg-card transition-transform duration-300 flex h-full'>
                  {activeChat ? (
                      <div className="flex flex-col h-full">
                      {/* Chat Header */}
                      <div className="flex items-center gap-4 border-b p-4">
                          <Button variant="ghost" size="icon" onClick={handleBackToChatList}>
                              <ArrowLeft className="h-5 w-5" />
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
                          {activeChatMessages.map((message) => (
                              <div
                                  key={message.uid}
                                  className={cn('flex items-end gap-3', {
                                  'justify-end': message.author.name === 'Me',
                                  })}
                              >
                                  {message.author.name !== 'Me' && (
                                  <Avatar className="h-8 w-8">
                                      <AvatarImage src={message.author.avatarURL} />
                                      <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  )}
                                  <div
                                  className={cn(
                                      'max-w-[75%] rounded-lg p-3 text-sm',
                                      {
                                      'bg-primary text-primary-foreground':
                                          message.author.name === 'Me',
                                      'bg-muted': message.author.name !== 'Me',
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
                          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
                              <Button variant="ghost" size="icon">
                              <Paperclip className="h-5 w-5" />
                              </Button>
                              <Button size="icon" onClick={handleSendMessage} className="w-9 h-9">
                               <Send className="h-4 w-4" />
                              </Button>
                          </div>
                          </div>
                      </div>
                      </div>
                  ) : (
                      <div className="flex h-full flex-col items-center justify-center text-center p-4">
                          <h2 className="mt-4 text-2xl font-bold">Nenhum chat ativo</h2>
                          <p className="text-muted-foreground">Volte para a lista e selecione um chat.</p>
                          <Button onClick={handleBackToChatList} className="mt-4">Voltar</Button>
                      </div>
                  )}
              </div>
            )}
          </div>
        </div>
      )
  }

  return (
    <div className="flex h-screen w-full flex-col bg-transparent text-foreground overflow-hidden">
      <AppHeader />
      <main className="flex flex-1 overflow-hidden">
        <PanelGroup direction="horizontal" className="flex-1">
          {/* Conversations List */}
          <Panel minSize={25} defaultSize={30} maxSize={40} className="w-full flex flex-col border-r bg-muted/20">
            <div className="p-4">
              <Input
                placeholder="Pesquisar conversas..."
                className="bg-input"
              />
            </div>
            <ScrollArea className="flex-1">
              <div className="flex flex-col">
                {pinnedChats.length > 0 && (
                    <>
                        <ChatCategoryTitle title="Fixados" />
                        {pinnedChats.map((chat) => (
                           <ChatListItem key={chat.id} chat={chat} activeChat={activeChat} onClick={handleChatClick} />
                        ))}
                    </>
                )}
                 {communityChats.length > 0 && (
                    <div className='mt-4'>
                        <ChatCategoryTitle title="Comunidades do Painel" />
                        {communityChats.map((chat) => (
                           <ChatListItem key={chat.id} chat={chat} activeChat={activeChat} onClick={handleChatClick} />
                        ))}
                    </div>
                )}
                 {dmChats.length > 0 && (
                    <div className='mt-4'>
                        <ChatCategoryTitle title="Mensagens Diretas" />
                        {dmChats.map((chat) => (
                           <ChatListItem key={chat.id} chat={chat} activeChat={activeChat} onClick={handleChatClick} />
                        ))}
                    </div>
                )}
              </div>
            </ScrollArea>
          </Panel>
          
          <PanelResizeHandle className="w-2 flex items-center justify-center bg-transparent group">
              <div className="w-1 h-10 rounded-full bg-border group-hover:bg-primary transition-colors" />
          </PanelResizeHandle>

          {/* Active Chat Window */}
          <Panel minSize={30}>
              <div className='w-full flex-col bg-card transition-transform duration-300 flex h-full'>
                  {activeChat ? (
                      <div className="flex flex-col h-full">
                      {/* Chat Header */}
                      <div className="flex items-center gap-4 border-b p-4">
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
                          {activeChatMessages.map((message) => (
                              <div
                                  key={message.uid}
                                  className={cn('flex items-end gap-3', {
                                  'justify-end': message.author.name === 'Me',
                                  })}
                              >
                                  {message.author.name !== 'Me' && (
                                  <Avatar className="h-8 w-8">
                                      <AvatarImage src={message.author.avatarURL} />
                                      <AvatarFallback>{message.author.name.charAt(0)}</AvatarFallback>
                                  </Avatar>
                                  )}
                                  <div
                                  className={cn(
                                      'max-w-xs rounded-lg p-3 text-sm md:max-w-md',
                                      {
                                      'bg-primary text-primary-foreground':
                                          message.author.name === 'Me',
                                      'bg-muted': message.author.name !== 'Me',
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
                      <div className="flex h-full flex-col items-center justify-center text-center p-4">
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
        </PanelGroup>
      </main>
    </div>
  );
}
