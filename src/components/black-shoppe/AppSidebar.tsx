"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { 
  Home, 
  Sparkles, 
  Heart, 
  HelpCircle,
  MessageSquare,
  Search,
  BookOpen,
  Video,
  Users,
  LayoutGrid
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { niches } from "@/lib/placeholder-data";

const mainNav = [
  { name: "Início", icon: Home, href: "/" },
  { name: "Nichos", icon: LayoutGrid, href: `/nicho/${niches[0]?.slug ?? 'moda'}` },
  { name: "Favoritos", icon: Heart, href: "/favorites" },
]

const servicesNav = [
    { name: "Central", icon: Sparkles, href: "/" },
    { name: "Assistente Virtual", icon: MessageSquare, href: "/servicos/assistente-virtual" },
    { name: "Buscador de Promoções", icon: Search, href: "/servicos/buscador-promocoes" },
    { name: "O Método 6", icon: BookOpen, href: "/servicos/metodo-6" },
    { name: "Aulas Black", icon: Video, href: "/servicos/aulas-black" },
    { name: "Grupo de Achadinhos", icon: Users, href: "/servicos/grupo-achadinhos" },
]

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar 
      collapsible="icon" 
      className="hidden lg:flex fixed top-32 h-[calc(100vh-8rem)] w-[288px] z-20" 
      variant="sidebar"
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarHeader>
            <SidebarMenuButton hasSubmenu={false} className="font-headline text-sm uppercase text-muted-foreground">Black Shoppe</SidebarMenuButton>
          </SidebarHeader>
          <SidebarMenu>
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.name}>
                 <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.name}
                    isActive={pathname === item.href || (item.href.includes("/nicho") && pathname.startsWith("/nicho"))}
                    className="group"
                  >
                    <a>
                      <item.icon className="transition-colors group-hover:text-primary group-hover:soft-glow" />
                      <span>{item.name}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
         <SidebarGroup>
           <SidebarHeader>
            <SidebarMenuButton hasSubmenu={false} className="font-headline text-sm uppercase text-muted-foreground">Serviços</SidebarMenuButton>
          </SidebarHeader>
          <SidebarMenu>
            {servicesNav.map((item) => (
              <SidebarMenuItem key={item.name}>
                 <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.name}
                    isActive={pathname === item.href}
                    className="group"
                  >
                    <a>
                      <item.icon className="transition-colors group-hover:text-primary group-hover:soft-glow" />
                      <span>{item.name}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
      </SidebarContent>
       <SidebarHeader>
         <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/ajuda" passHref>
                <SidebarMenuButton asChild tooltip="Ajuda" className="group">
                  <a>
                    <HelpCircle className="transition-colors group-hover:text-primary group-hover:soft-glow" />
                    <span>Ajuda</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
       </SidebarHeader>
    </Sidebar>
  );
}
