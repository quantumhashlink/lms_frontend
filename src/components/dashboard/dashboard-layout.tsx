"use client";

import React from "react";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon, LayoutDashboard, Users, BookOpen, Calendar, FileText, Settings, Bell, LogOut, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface SidebarNavProps {
  isCollapsed: boolean;
  links: {
    title: string;
    label?: string;
    icon: LucideIcon;
    href: string;
    variant: "default" | "ghost";
  }[];
}

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardSidebarNav({ isCollapsed, links }: SidebarNavProps) {
  const pathname = usePathname();

  return (
    <div
      data-collapsed={isCollapsed}
      className="group py-2 data-[collapsed=true]:py-2"
    >
      <nav className="grid gap-1 px-2 group-[[data-collapsed=true]]:justify-center group-[[data-collapsed=true]]:px-2">
        {links.map((link, index) => (
          <Link
            key={index}
            href={link.href}
            className={cn(
              "flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600 dark:text-gray-400 dark:hover:text-gray-50",
              pathname === link.href &&
                "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-50",
              isCollapsed &&
                "justify-center"
            )}
          >
            <link.icon className={cn("h-5 w-5", isCollapsed ? "h-5 w-5" : "h-4 w-4")} />
            {!isCollapsed && (
              <span className="truncate">{link.title}</span>
            )}
            {!isCollapsed && link.label && (
              <span className="ml-auto text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">
                {link.label}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </div>
  );
}

export function DashboardHeader() {
  return (
    <div className="flex h-14 items-center px-4 border-b bg-white dark:bg-gray-950">
      <div className="md:hidden">
        <MobileSidebar />
      </div>
      <div className="flex items-center gap-2 font-semibold md:ml-auto">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>
        <Avatar>
          <AvatarImage src="/placeholder-avatar.jpg" alt="User" />
          <AvatarFallback>US</AvatarFallback>
        </Avatar>
      </div>
    </div>
  );
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-gray-50 dark:bg-gray-950">
      <div
        className={cn(
          "fixed hidden h-screen border-r bg-white dark:bg-gray-950 md:flex md:flex-col transition-all duration-300",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        <div className={cn("flex h-14 items-center border-b px-4", 
                          isCollapsed ? "justify-center" : "justify-between")}>
          {!isCollapsed && <span className="text-lg font-semibold">LMS Dashboard</span>}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsCollapsed(!isCollapsed)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
        {/* Dynamic sidebar links will be inserted in the implementation */}
        <div className="flex-1 overflow-auto">
          {React.Children.toArray(children)[0]}
        </div>
        <div className={cn("border-t p-4", 
                          isCollapsed ? "flex justify-center" : "")}>
          <Button variant="ghost" className="w-full flex items-center gap-2 justify-start" asChild>
            <Link href="/login">
              <LogOut className="h-4 w-4" />
              {!isCollapsed && <span>Log out</span>}
            </Link>
          </Button>
        </div>
      </div>
      <div className={cn("flex flex-col w-full", 
                         "md:ml-64 transition-all duration-300", 
                         isCollapsed && "md:ml-16")}>
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            {React.Children.toArray(children)[1]}
          </div>
        </main>
      </div>
    </div>
  );
}

export function MobileSidebar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="flex flex-col p-0">
        <div className="flex items-center justify-between h-14 px-4 border-b">
          <span className="text-lg font-semibold">LMS Dashboard</span>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <X className="h-5 w-5" />
            </Button>
          </SheetTrigger>
        </div>
        <div className="flex-1 overflow-auto py-2">
          {/* Mobile navigation links will be rendered in the implementation */}
        </div>
        <div className="border-t p-4">
          <Button variant="ghost" className="w-full flex items-center gap-2 justify-start" asChild>
            <Link href="/login">
              <LogOut className="h-4 w-4" />
              <span>Log out</span>
            </Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
