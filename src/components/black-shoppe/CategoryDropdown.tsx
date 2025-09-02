
"use client";

import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AppSidebar } from "./AppSidebar";
import { BlackShoppeLogo } from "./BlackShoppeLogo";


export function CategoryDropdown() {
  return (
    <div className="lg:hidden">
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <PanelLeft />
            <span className="sr-only">Abrir Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-full h-full flex flex-col glassmorphism p-0">
          <SheetHeader className="p-4 border-b border-white/10 flex-row items-center justify-center">
             <SheetTitle className="sr-only">Menu Principal</SheetTitle>
            <BlackShoppeLogo />
          </SheetHeader>
          <AppSidebar />
        </SheetContent>
      </Sheet>
    </div>
  );
}
