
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
  useSidebar,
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
import { cn } from "@/lib/utils";

const mainNav = [
  { name: "Início", icon: Home, href: "/" },
  { name: "Nichos", icon: LayoutGrid, href: "/nicho/moda" },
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
  const { state } = useSidebar();

  return (
    <Sidebar 
      collapsible="icon" 
      className="flex fixed top-16 h-[calc(100vh-4rem)] w-[var(--sidebar-width)] z-30"
      variant="sidebar"
    >
      <SidebarContent>
        <SidebarGroup>
          <SidebarHeader>
            <span className={cn(
              "text-xs font-medium text-muted-foreground uppercase tracking-wider transition-opacity",
              state === 'collapsed' && 'opacity-0 h-0'
            )}>Navegação</span>
          </SidebarHeader>
          <SidebarMenu>
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.name}>
                 <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.name}
                    isActive={pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))}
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
            <span className={cn(
              "text-xs font-medium text-muted-foreground uppercase tracking-wider transition-opacity",
              state === 'collapsed' && 'opacity-0 h-0'
            )}>Serviços</span>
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
