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
import { BlackShoppeLogo } from "./BlackShoppeLogo";
import { 
  Home, 
  Sparkles, 
  Heart, 
  HelpCircle,
  Shirt,
  Gem,
  Laptop,
  SprayCan,
  Watch,
  CookingPot,
  Dumbbell,
  Dog,
  Baby,
  Package,
} from "lucide-react";

const mainNav = [
  { name: "Início", icon: Home },
  { name: "Nichos", icon: Sparkles },
  { name: "Favoritos", icon: Heart },
]

const niches = [
    { name: "Moda", icon: Shirt },
    { name: "Beleza", icon: Gem },
    { name: "Eletrônicos", icon: Laptop },
    { name: "Perfumes", icon: SprayCan },
    { name: "Acessórios", icon: Watch },
    { name: "Casa & Cozinha", icon: CookingPot },
    { name: "Esportes", icon: Dumbbell },
    { name: "Pet", icon: Dog },
    { name: "Infantil", icon: Baby },
    { name: "Atacado & Logística", icon: Package },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="border-r border-white/10" variant="sidebar">
      <SidebarHeader className="h-16 flex items-center justify-center">
        {/* The logo is now in the Hero component, this is a placeholder */}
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
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarMenu>
            {niches.map((niche) => (
              <SidebarMenuItem key={niche.name}>
                <SidebarMenuButton
                  tooltip={niche.name}
                  className="group"
                >
                  <niche.icon className="transition-colors group-hover:text-primary group-hover:soft-glow" />
                  <span>{niche.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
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
