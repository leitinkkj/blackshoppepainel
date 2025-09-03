
"use client";

import { Button } from "@/components/ui/button";
import { PanelLeft } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AppSidebar } from "./AppSidebar";
import { BlackShoppeLogo } from "./BlackShoppeLogo";
import { useSidebar } from "../ui/sidebar";


export function CategoryDropdown() {
  const { toggleSidebar } = useSidebar();
  
  return (
    <div className="lg:hidden">
      <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          <PanelLeft />
          <span className="sr-only">Abrir Menu</span>
      </Button>
    </div>
  );
}
