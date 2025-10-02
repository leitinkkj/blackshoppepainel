
import { Package, Users, Star, User } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { fornecedores, networking, comunidades } from '@/lib/comunidade-data';
import placeholderImages from '@/app/lib/placeholder-images.json';

const ContactItem = ({ name, avatar, status, info }: { name: string, avatar: string, status: 'online' | 'offline', info: string }) => (
    <div className="flex items-center gap-3 p-2 rounded-md hover:bg-white/5 cursor-pointer">
        <div className="relative">
            <Image src={avatar} alt={name} width={32} height={32} className="rounded-full" />
            <div className={cn(
                "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-[#1a1a1a]",
                status === 'online' ? 'bg-green-400' : 'bg-gray-500'
            )} />
        </div>
        <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-white truncate">{name}</p>
            <p className="text-xs text-muted-foreground truncate">{info}</p>
        </div>
    </div>
);

const Section = ({ title, icon: Icon, children, count }: { title: string, icon: React.ElementType, children: React.ReactNode, count: number }) => (
    <div>
        <h3 className="flex items-center gap-2 text-xs font-bold text-muted-foreground uppercase px-2 mb-2">
            <Icon className="w-4 h-4 text-primary" />
            <span>{title} ({count})</span>
        </h3>
        <div className="space-y-1">
            {children}
        </div>
    </div>
);

export function CommunitySidebar() {
  return (
    <aside className="w-64 flex-shrink-0 bg-[#1a1a1a] border-l border-white/10 flex flex-col p-4 space-y-6 overflow-y-auto scrollbar-hide">
        <div className="text-center">
            <Image src={placeholderImages.avatars.mainUser} alt="User" width={80} height={80} className="rounded-full mx-auto mb-2 border-2 border-primary" />
            <h2 className="font-bold text-lg text-white">Usuário Black</h2>
            <p className="text-sm text-muted-foreground">Level 15</p>
        </div>

      <Section title="Fornecedores Salvos" icon={Package} count={fornecedores.length}>
        {fornecedores.map(item => <ContactItem key={item.name} {...item} />)}
      </Section>
      
      <Section title="Networking" icon={User} count={networking.length}>
        {networking.map(item => <ContactItem key={item.name} {...item} />)}
      </Section>

      <Section title="Comunidades Favoritas" icon={Users} count={comunidades.length}>
        {comunidades.map(item => <ContactItem key={item.name} {...item} />)}
      </Section>

    </aside>
  );
}
