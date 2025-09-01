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

const mainNav = [
  { name: "Início", icon: Home, href: "/" },
  { name: "Nichos", icon: Sparkles, href: "/niches" },
  { name: "Favoritos", icon: Heart, href: "/favorites" },
]

export function AppSidebar() {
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
            {mainNav.map((item, index) => (
              <SidebarMenuItem key={item.name}>
                <SidebarMenuButton
                  tooltip={item.name}
                  isActive={index === 0}
                  className="group"
                >
                  <item.icon className="transition-colors group-hover:text-primary group-hover:soft-glow" />
                  <span>{item.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        
        {/* Niches are in the dropdown */}

      </SidebarContent>
       <SidebarHeader>
         <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip="Ajuda" className="group">
                <HelpCircle className="transition-colors group-hover:text-primary group-hover:soft-glow" />
                <span>Ajuda</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
       </SidebarHeader>
    </Sidebar>
  );
}
