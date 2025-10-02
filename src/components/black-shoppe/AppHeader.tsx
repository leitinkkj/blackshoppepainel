'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Search, ShoppingCart, User, Menu } from 'lucide-react';
import { BlackShoppeLogo } from './BlackShoppeLogo';
import { Navigation } from './Navigation';
import { BackButton } from './BackButton';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import * as React from 'react';


export function AppHeader() {
  const [open, setOpen] = React.useState(false);
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-1 sm:gap-2">
            <BackButton />
            <Link href="/" className="flex items-center gap-2">
                <BlackShoppeLogo className="w-auto h-8 text-primary" />
            </Link>
        </div>

        <div className="flex-1 justify-center hidden md:flex">
            <Navigation />
        </div>

        <div className="flex items-center gap-1 sm:gap-3">
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Link href="/conta" className="hidden sm:inline-flex">
            <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
            </Button>
          </Link>
          <div className="md:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Abrir menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-xs">
                <div className="p-4">
                  <Navigation isMobile={true} onLinkClick={() => setOpen(false)} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
