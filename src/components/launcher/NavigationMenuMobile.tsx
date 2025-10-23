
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
  Users as CommunityIcon,
} from 'lucide-react';
import Link from 'next/link';
import { BlackShoppeLogo } from '../black-shoppe/BlackShoppeLogo';

const mainNavItems = [
  { icon: Play, label: 'Início', href: '/' },
  { icon: ShoppingBag, label: 'Marketplace', href: '/marketplace' },
  { icon: CommunityIcon, label: 'Fornecedores', href: '/fornecedores' },
  { icon: MessageSquare, label: 'Chats', href: '/chats' },
  { icon: CommunityIcon, label: 'Comunidade', href: '/comunidade' },
];

const servicesNavItems = [
    { icon: BookOpen, label: 'Aulas Black', href: '/servicos/aulas-black' },
    { icon: Bot, label: 'Assistente Virtual', href: '/servicos/assistente-virtual' },
    { icon: Pickaxe, label: 'Buscador de Promoções', href: '/servicos/buscador-promocoes' },
    { icon: Gem, label: 'Sala VIP', href: '/servicos/sala-vip' },
];

const accountNavItems = [
    { icon: User, label: 'Minha Conta', href: '/conta' },
    { icon: Settings, label: 'Configurações', href: '/conta' },
]

type NavLinkProps = {
    icon: React.ElementType;
    label: string;
    href: string;
    onClick: () => void;
}

const NavLink = ({ icon: Icon, label, href, onClick }: NavLinkProps) => (
    <Link href={href} onClick={onClick} prefetch={false} className="flex items-center gap-4 p-3 rounded-lg text-foreground/80 hover:bg-white/5 hover:text-white transition-colors">
        <Icon className="w-6 h-6 text-primary" />
        <span className="font-semibold text-base">{label}</span>
    </Link>
);

const NavSection = ({ title, items, onLinkClick }: { title: string, items: Array<{icon: React.ElementType, label: string, href: string}>, onLinkClick: () => void }) => (
    <div>
        <h3 className="px-3 pt-4 pb-2 text-sm font-bold text-muted-foreground uppercase tracking-wider">{title}</h3>
        <div className="flex flex-col">
            {items.map((item) => <NavLink key={item.label} {...item} onClick={onLinkClick} />)}
        </div>
    </div>
)


export function NavigationMenuMobile({ onLinkClick }: { onLinkClick: () => void }) {
  return (
    <div className="flex flex-col h-full">
        <div className="p-4 border-b border-border">
            <Link href="/" onClick={onLinkClick}>
                <BlackShoppeLogo className="w-auto h-8" />
            </Link>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <NavSection title="Principal" items={mainNavItems} onLinkClick={onLinkClick} />
            <NavSection title="Serviços" items={servicesNavItems} onLinkClick={onLinkClick} />
            <NavSection title="Conta" items={accountNavItems} onLinkClick={onLinkClick} />
        </div>
    </div>
  );
}
