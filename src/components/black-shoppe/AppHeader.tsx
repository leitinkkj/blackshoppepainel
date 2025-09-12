
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, ShoppingCart, User } from 'lucide-react';
import { BlackShoppeLogo } from './BlackShoppeLogo';
import { Navigation } from './Navigation';
import { BackButton } from './BackButton';


export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <div className="flex items-center gap-2">
            <BackButton />
            <Link href="/" className="flex items-center gap-2">
                <BlackShoppeLogo className="w-auto h-8 text-primary" />
            </Link>
        </div>

        <div className="flex flex-1 justify-center">
            <Navigation />
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Link href="/conta">
            <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
