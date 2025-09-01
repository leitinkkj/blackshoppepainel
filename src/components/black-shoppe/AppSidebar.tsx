"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { BlackShoppeLogo } from "./BlackShoppeLogo";
import { ChefHat, Dumbbell, Laptop, Shirt, SlidersHorizontal } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Label } from "../ui/label";
import { Slider } from "../ui/slider";
import { Checkbox } from "../ui/checkbox";

const categories = [
  { name: "Kitchen", icon: ChefHat },
  { name: "Fashion", icon: Shirt },
  { name: "Tech", icon: Laptop },
  { name: "Sports", icon: Dumbbell },
];

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <BlackShoppeLogo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Categories</SidebarGroupLabel>
          <SidebarMenu>
            {categories.map((category, index) => (
              <SidebarMenuItem key={category.name}>
                <SidebarMenuButton
                  tooltip={category.name}
                  isActive={index === 0}
                >
                  <category.icon />
                  <span>{category.name}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
        <SidebarSeparator />
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <SlidersHorizontal size={16} /> Filters
          </SidebarGroupLabel>
          <Accordion type="multiple" defaultValue={["price"]} className="px-2">
            <AccordionItem value="price">
              <AccordionTrigger className="py-2 text-sm hover:no-underline">Price Range</AccordionTrigger>
              <AccordionContent className="pt-2">
                <div className="space-y-4">
                    <Slider defaultValue={[500]} max={1000} step={10} />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>$0</span>
                        <span>$1000</span>
                    </div>
                </div>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="brands">
              <AccordionTrigger className="py-2 text-sm hover:no-underline">Brands</AccordionTrigger>
              <AccordionContent className="space-y-3 pt-2">
                {['CyberCorp', 'Nexus', 'Momentum'].map(brand => (
                    <div key={brand} className="flex items-center space-x-2">
                        <Checkbox id={brand.toLowerCase()} />
                        <Label htmlFor={brand.toLowerCase()} className="font-normal text-sm">{brand}</Label>
                    </div>
                ))}
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
