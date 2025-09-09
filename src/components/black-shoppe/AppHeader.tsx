
"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LogOut, Search, Star, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { CategoryBar } from "./CategoryBar";
import { BlackShoppeLogo } from "./BlackShoppeLogo";
import { ServicesMenu } from "./ServicesMenu";
import { ThemeToggle } from "../ThemeToggle";
import { BackButton } from "./BackButton";
import { GlobalChat } from "./GlobalChat";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AppHeader() {
  const { signOut } = useAuth();

  return (
    <header className="sticky top-0 z-40 flex flex-col border-b border-black/10 dark:border-white/10 bg-background/80 shadow-sm">
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6">
        <div className="flex-1 flex items-center justify-start gap-4">
            <BackButton />
            <ServicesMenu />
            <BlackShoppeLogo />
        </div>
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <Input
              placeholder="Buscar fornecedores, produtos..."
              className={cn(
                "w-full rounded-full border-2 border-transparent bg-input pl-10 pr-4 font-sans text-base transition-all",
                "focus:border-primary focus:bg-background focus:shadow-[0_0_15px_hsl(var(--primary)/0.5)]"
              )}
            />
            <div 
              className={cn(
                "pointer-events-none absolute -inset-0.5 rounded-full blur-md animate-border-spin",
                "[background:conic-gradient(from_90deg_at_50%_50%,hsl(var(--primary))_0%,#333_50%,hsl(var(--primary))_100%)]",
                "opacity-30 focus-within:opacity-70 transition-opacity"
              )}
            />
          </div>
        </div>
        <div className="flex-1 flex items-center justify-end gap-2">
            <ThemeToggle />
            <GlobalChat />
            <Button variant="ghost" size="icon" className="rounded-full">
              <Star className="h-5 w-5"/>
              <span className="sr-only">Favoritos</span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <User className="h-5 w-5"/>
                  <span className="sr-only">Perfil</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <Link href="/conta" passHref>
                  <DropdownMenuItem className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    <span>Ver Perfil</span>
                  </DropdownMenuItem>
                </Link>
                <DropdownMenuSeparator />
                 <DropdownMenuItem onClick={() => signOut()} className="cursor-pointer text-red-500 focus:bg-red-500/10 focus:text-red-500">
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sair</span>
                  </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </div>
      </div>
      <CategoryBar />
    </header>
  );
}
