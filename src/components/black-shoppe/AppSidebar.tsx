"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { 
  Home, 
  Sparkles, 
  Heart, 
  HelpCircle,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { niches } from "@/lib/placeholder-data";

const mainNav = [
  { name: "Início", icon: Home, href: "/" },
  { name: "Nichos", icon: Sparkles, href: "/nicho/moda" },
  { name: "Favoritos", icon: Heart, href: "/favorites" },
]

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar 
      collapsible="icon" 
      className="border-r border-white/10 hidden lg:flex fixed top-16 h-[calc(100vh-4rem)] w-[288px] z-20" 
      variant="sidebar"
    >
      <SidebarHeader className="h-16 flex items-center justify-center">
        {/* Placeholder for vertical space, as the logo is in the Hero */}
        <div className="h-16 w-full" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            {mainNav.map((item) => (
              <SidebarMenuItem key={item.name}>
                 <Link href={item.href} passHref>
                  <SidebarMenuButton
                    asChild
                    tooltip={item.name}
                    isActive={pathname === item.href || (item.name === "Nichos" && pathname.startsWith('/nicho'))}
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
