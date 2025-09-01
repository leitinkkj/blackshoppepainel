"use client";

import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Search } from "lucide-react";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <div className="md:hidden">
        <SidebarTrigger />
      </div>
      <div className="relative w-full max-w-md">
        <div className="absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <Input
          placeholder="Search products..."
          className="w-full rounded-full border-2 border-transparent bg-input pl-10 pr-4 transition-all focus:border-primary focus:bg-background focus:shadow-[0_0_15px_hsl(var(--primary))]"
        />
        <div className="pointer-events-none absolute -inset-0.5 rounded-full blur-md animate-border-spin [background:conic-gradient(from_90deg_at_50%_50%,#FFA500_0%,#A9A9A9_50%,#FFA500_100%)] opacity-30 focus-within:opacity-80 transition-opacity"></div>
      </div>
    </header>
  );
}
