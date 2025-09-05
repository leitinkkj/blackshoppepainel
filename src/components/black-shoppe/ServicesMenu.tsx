
"use client";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Bot,
  ChevronRight,
  Home,
  Menu,
  Presentation,
  Search,
  Users,
  Swords,
  Store,
} from "lucide-react";
import Link from "next/link";
import { BlackShoppeLogo } from "./BlackShoppeLogo";
import { Separator } from "../ui/separator";

const services = [
  {
    name: "Central",
    href: "/",
    icon: Home,
  },
  {
    name: "Assistente Virtual",
    href: "/servicos/assistente-virtual",
    icon: Bot,
  },
  {
    name: "Buscador de Promoções",
    href: "/servicos/buscador-promocoes",
    icon: Search,
  },
  {
    name: "O Método 6",
    href: "/servicos/metodo-6",
    icon: Swords,
  },
  {
    name: "Aulas Black",
    href: "/servicos/aulas-black",
    icon: Presentation,
  },
  {
    name: "Grupo de Achadinhos",
    href: "/servicos/grupo-achadinhos",
    icon: Users,
  },
];

const partnerService = {
    name: "Seja um Parceiro",
    href: "/servicos/seja-parceiro",
    icon: Store,
};

export function ServicesMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Abrir Menu de Serviços</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-full max-w-sm p-0 flex flex-col glassmorphism"
      >
        <SheetHeader className="p-6 pb-4">
          <SheetTitle>
            <BlackShoppeLogo />
          </SheetTitle>
        </SheetHeader>
        <Separator className="bg-white/10" />
        <div className="flex-1 p-6 space-y-2 overflow-y-auto">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Link href={service.href} key={service.name} passHref>
                <div className="group flex items-center justify-between p-3 rounded-lg hover:bg-primary/10 transition-colors duration-200 cursor-pointer">
                  <div className="flex items-center gap-4">
                    <Icon className="w-6 h-6 text-primary" />
                    <span className="font-headline text-lg text-foreground">
                      {service.name}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>
        <Separator className="bg-white/10" />
        <div className="p-6">
             <Link href={partnerService.href} passHref>
                <div className="group flex items-center justify-between p-3 rounded-lg bg-primary/10 hover:bg-primary/20 transition-colors duration-200 cursor-pointer border border-primary/20">
                  <div className="flex items-center gap-4">
                    <partnerService.icon className="w-6 h-6 text-primary" />
                    <span className="font-headline text-lg text-primary soft-glow">
                      {partnerService.name}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-primary" />
                </div>
              </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
