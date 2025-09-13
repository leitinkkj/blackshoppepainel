
'use client';

import { Search, User, Bell, Settings } from 'lucide-react';
import { BlackShoppeLogo } from '../black-shoppe/BlackShoppeLogo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import Link from 'next/link';
import { BackButton } from '../black-shoppe/BackButton';

export function CommunityHeader() {
  return (
    <header className="flex-shrink-0 h-16 flex items-center justify-between px-6 bg-[#1a1a1a] border-b border-white/10">
      <div className="flex items-center gap-4">
        <BackButton />
        <Link href="/comunidade">
            <h1 className="text-xl font-bold">Comunidade Black Shoppe</h1>
        </Link>
      </div>

      <div className="flex-1 flex justify-center px-8">
        <div className="relative w-full max-w-lg">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="Buscar comunidades, fornecedores, contatos..."
            className="bg-[#0d0d0d] border-none rounded-md pl-10 text-sm h-9"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </Button>
        <Button variant="ghost" size="icon">
          <Settings className="w-5 h-5 text-muted-foreground" />
        </Button>
        <Link href="/conta">
            <Button variant="ghost" size="icon">
                <User className="w-5 h-5 text-muted-foreground" />
            </Button>
        </Link>
      </div>
    </header>
  );
}
