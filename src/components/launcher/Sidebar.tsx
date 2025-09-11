
'use client';

import {
  Play,
  User,
  LayoutGrid,
  ShoppingBag,
  Settings,
  Flame,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

const sidebarItems = [
  { icon: Play, label: 'Launch', href: '/' },
  { icon: User, label: 'Profile', href: '/conta' },
  { icon: LayoutGrid, label: 'Dashboard' },
  { icon: ShoppingBag, label: 'Marketplace', href: '/marketplace' },
];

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
        <Icon className="w-8 h-8 text-muted-foreground transition-colors duration-med group-hover:text-primary" />
      </div>
  );

  if (href) {
    return <Link href={href}>{buttonContent}</Link>;
  }

  return <button>{buttonContent}</button>
};

export function Sidebar() {
  return (
    <aside className="h-full w-16 sm:w-[72px] lg:w-[84px] flex-shrink-0 bg-card/80 border-r border-border rounded-r-2xl shadow-lg">
      <div className="flex flex-col items-center justify-between h-full py-5">
        <Link href="/">
          <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center bg-background border-2 border-primary shadow-glow cursor-pointer">
            <Flame className="w-8 h-8 lg:w-10 lg:h-10 text-primary" />
          </div>
        </Link>

        <div className="flex flex-col items-center gap-4">
          {sidebarItems.map((item) => (
            <SidebarButton key={item.label} icon={item.icon} label={item.label} href={item.href} />
          ))}
        </div>

        <SidebarButton icon={Settings} label="Settings" />
      </div>
    </aside>
  );
}
