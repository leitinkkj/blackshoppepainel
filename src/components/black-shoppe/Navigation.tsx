
"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/lib/utils"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Gem } from "lucide-react"

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Assistente Virtual",
    href: "/servicos/assistente-virtual",
    description:
      "Seu coach de IA para ajudar a resolver qualquer problema em sua empresa.",
  },
  {
    title: "Buscador de Promoções",
    href: "/servicos/buscador-promocoes",
    description:
      "Garimpe as melhores ofertas nos maiores centros de comercialização do país.",
  },
  {
    title: "Grupo de Achadinhos",
    href: "/servicos/grupo-achadinhos",
    description: "Compartilhe e descubra os melhores achados da comunidade.",
  },
  {
    title: "O Método 6",
    href: "/servicos/metodo-6",
    description:
      "Aulas com a estratégia que vai te transformar em fornecedor em 4 meses.",
  },
]

type NavigationProps = {
  isMobile?: boolean;
  onLinkClick?: () => void;
};

export function Navigation({ isMobile = false, onLinkClick }: NavigationProps) {

  const handleLinkClick = (href: string) => {
    if (onLinkClick) {
      onLinkClick();
    }
  };

  if (isMobile) {
    return (
      <nav className="flex flex-col gap-4 text-lg font-medium">
        <Link href="/marketplace" onClick={() => handleLinkClick('/marketplace')} className="hover:text-primary">Marketplace</Link>
        <Link href="/servicos/aulas-black" onClick={() => handleLinkClick('/servicos/aulas-black')} className="hover:text-primary">Aulas Black</Link>
        
        <div className="flex flex-col gap-2">
            <p className="font-bold text-muted-foreground">Serviços</p>
            {components.map((component) => (
                <Link key={component.title} href={component.href} onClick={() => handleLinkClick(component.href)} className="text-base text-foreground/80 hover:text-primary ml-2">{component.title}</Link>
            ))}
        </div>

        <Link href="/servicos/sala-vip" onClick={() => handleLinkClick('/servicos/sala-vip')} className="flex items-center font-bold text-primary hover:text-primary/90">
            <Gem className="mr-2 h-5 w-5" />
            Sala VIP
        </Link>
        <Link href="/servicos/seja-parceiro" onClick={() => handleLinkClick('/servicos/seja-parceiro')} className="hover:text-primary">Seja um Parceiro</Link>
        <Link href="/conta" onClick={() => handleLinkClick('/conta')} className="hover:text-primary pt-4 border-t mt-2">Minha Conta</Link>
      </nav>
    );
  }

  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <Link href="/marketplace" legacyBehavior={false} passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Marketplace
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <Link href="/servicos/aulas-black" legacyBehavior={false} passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Aulas Black
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Serviços</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        
        <NavigationMenuItem>
          <Link href="/servicos/sala-vip" legacyBehavior={false} passHref>
            <NavigationMenuLink className={cn(navigationMenuTriggerStyle(), "font-bold text-primary hover:text-primary/90")}>
              <Gem className="mr-2 h-4 w-4" />
              Sala VIP
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <Link href="/servicos/seja-parceiro" legacyBehavior={false} passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Seja um Parceiro
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"

