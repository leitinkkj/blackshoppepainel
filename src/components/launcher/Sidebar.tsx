
'use client';

import {
  Play,
  User,
  ShoppingBag,
  Settings,
  Flame,
  BookOpen,
  Bot,
  Pickaxe,
  Gem,
  MessageSquare,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';
import { Separator } from '../ui/separator';

const mainNavItems = [
  { icon: Play, label: 'Launch', href: '/' },
  { icon: ShoppingBag, label: 'Marketplace', href: '/marketplace' },
  { icon: Users, label: 'Fornecedores', href: '/fornecedores' },
  { icon: MessageSquare, label: 'Chats', href: '/chats' },
  { icon: Users, label: 'Comunidade', href: '/comunidade' },
  { icon: User, label: 'Profile', href: '/conta' },
];

const servicesNavItems = [
    { icon: BookOpen, label: 'Aulas Black', href: '/servicos/aulas-black' },
    { icon: Bot, label: 'Assistente Virtual', href: '/servicos/assistente-virtual' },
    { icon: Pickaxe, label: 'Buscador de Promoções', href: '/servicos/buscador-promocoes' },
    { icon: Gem, label: 'Sala VIP', href: '/servicos/sala-vip' },
]

const SidebarButton = ({
  icon: Icon,
  label,
  href,
}: {
  icon: React.ElementType;
  label: string;
  href?: string;
}) => {
  const buttonContent = (
      <div className="group relative w-12 h-12 flex items-center justify-center rounded-[14px] transition-all duration-med ease-out hover:bg-white/5 hover:shadow-glow hover:scale-110">
        <Icon className="w-7 h-7 text-muted-foreground transition-colors duration-med group-hover:text-primary" />
      </div>
  );
  
  const buttonWithTooltip = (
     <TooltipProvider delayDuration={100}>
        <Tooltip>
            <TooltipTrigger asChild>
                {href ? <Link href={href}>{buttonContent}</Link> : <button>{buttonContent}</button>}
            </TooltipTrigger>
            <TooltipContent side="right" className="ml-2">
                <p>{label}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
  )

  return buttonWithTooltip;
};

export function Sidebar() {
  return (
    <aside className="h-full w-16 sm:w-[72px] lg:w-[84px] flex-shrink-0 bg-card/80 border-r border-border rounded-r-2xl shadow-lg z-20">
      <div className="flex flex-col items-center justify-between h-full py-5">
        <Link href="/">
          <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center bg-background border-2 border-primary shadow-glow cursor-pointer">
            <Flame className="w-8 h-8 lg:w-10 lg:h-10 text-primary" />
          </div>
        </Link>

        <div className="flex flex-col items-center gap-2">
          {mainNavItems.map((item) => (
            <SidebarButton key={item.label} icon={item.icon} label={item.label} href={item.href} />
          ))}

          <div className="w-8 h-px bg-border my-2" />
          
           {servicesNavItems.map((item) => (
            <SidebarButton key={item.label} icon={item.icon} label={item.label} href={item.href} />
          ))}
        </div>

        <SidebarButton icon={Settings} label="Settings" href="/conta" />
      </div>
    </aside>
  );
}
