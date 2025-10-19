"use client";

import * as React from "react";
import {
  AudioWaveform,
  Bot,
  ChevronsUpDown,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenuButton,
  SidebarRail,
} from "@/components/ui/sidebar";
import { NavUser } from "./NavUser";

import { Home, Users, MessageCircle, Bookmark, MoreHorizontal, Bell, Settings, Code, BookOpen, Calculator, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

import { Badge } from "@/components/ui/badge";
import { useTranslation } from "@/hooks/useTranslation";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";

  

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { t } = useTranslation();
  const pathname = usePathname()
 const router = useRouter()
  const navItems = [
    { icon: Home, label: t('nav.home'), href: "/" },
    { icon: Users, label: "Study Groups", href: "/" },
    { icon: MessageCircle, label: t('nav.chat'), badge: 3, href: "/chat" },
    { icon: Code, label: t('nav.editor'), href: "/editor" },
    { icon: Bookmark, label: "Bookmarks", href: "/" },
    { icon: Calculator, label: "Math Hub", href: "/" },
    { icon: BookOpen, label: "Subjects", href: "/" },
    { icon: MoreHorizontal, label: "More", href: "/" },
  ];
    const isActive = (href: string) => pathname === href;

  return (
    <Sidebar className="border-transparent" collapsible="icon" {...props}>
      <SidebarHeader className="border-b-[1px] border-gray-800 h-[49px]  ">
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
        >
         <div className="flex items-center gap-2 mb-8">
        <div className="w-8 h-8 bg-gradient-to-br from-learning-accent to-yellow-500 rounded-lg flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <span className="font-bold text-lg text-learning-text-primary">learn.zone</span>
      </div>
        </SidebarMenuButton>
      </SidebarHeader>
      <SidebarContent>
        <nav className="space-y-2 flex-1">
        {navItems.map((item, index) => (
          <Button
            key={index}
            variant="ghost"
            onClick={() => router.push(item.href)}
            className={`w-full justify-start text-left h-12 ${
              isActive(item.href)
                ? "bg-learning-sidebar-active text-learning-text-primary"
                : "text-learning-text-secondary hover:bg-learning-sidebar-active hover:text-learning-text-primary"
            }`}
          >
            <item.icon className="w-5 h-5 mr-3" />
            <span className="flex-1">{item.label}</span>
            {item.badge && (
              <Badge className="bg-learning-accent text-white ml-2">
                {item.badge}
              </Badge>
            )}
          </Button>
        ))}
      </nav>
      </SidebarContent>
      <SidebarFooter>
      
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
