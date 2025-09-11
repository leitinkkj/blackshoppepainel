
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Flame, Menu, Search, ShoppingCart, User } from 'lucide-react';
import { BlackShoppeLogo } from './BlackShoppeLogo';
import { Navigation } from './Navigation';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet"

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/marketplace" className="flex items-center gap-2">
          <BlackShoppeLogo className="w-auto h-8 text-primary" />
        </Link>

        <div className="hidden md:flex flex-1 justify-center">
            <Navigation />
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden md:inline-flex">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Link href="/conta">
            <Button variant="ghost" size="icon" className="hidden md:inline-flex">
                <User className="h-5 w-5" />
            </Button>
          </Link>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <nav className="flex flex-col gap-6 mt-12 text-lg font-medium">
                <Link href="/marketplace" className="hover:text-primary">Marketplace</Link>
                <Link href="/servicos/aulas-black" className="hover:text-primary">Aulas Black</Link>
                <Link href="/servicos/sala-vip" className="hover:text-primary">Sala VIP</Link>
                <Link href="/servicos/seja-parceiro" className="hover:text-primary">Seja um Parceiro</Link>
              </nav>
            </SheetContent>
          </Sheet>

        </div>
      </div>
    </header>
  );
}
