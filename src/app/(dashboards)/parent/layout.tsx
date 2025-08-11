"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  Calendar, 
  Settings, 
  Bell, 
  LogOut, 
  Menu, 
  X, 
  GraduationCap, 
  ClipboardList, 
  MessageSquare,
  FileText,
  CreditCard,
  HelpCircle,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function ParentDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  // Define navigation links for parent dashboard
  const parentNavLinks = [
    {
      title: "Overview",
      icon: LayoutDashboard,
      href: "/parent",
      variant: pathname === "/parent" ? "default" : "ghost",
    },
    {
      title: "Children",
      icon: Users,
      href: "/parent/children",
      variant: pathname.includes("/parent/children") ? "default" : "ghost",
    },
    {
      title: "Academic Progress",
      icon: GraduationCap,
      href: "/parent/academic",
      variant: pathname.includes("/parent/academic") ? "default" : "ghost",
    },
    {
      title: "Attendance",
      icon: Calendar,
      href: "/parent/attendance",
      variant: pathname.includes("/parent/attendance") ? "default" : "ghost",
    },
    {
      title: "Assignments",
      icon: ClipboardList,
      href: "/parent/assignments",
      variant: pathname.includes("/parent/assignments") ? "default" : "ghost",
    },
    {
      title: "Communication",
      icon: MessageSquare,
      href: "/parent/communication",
      variant: pathname.includes("/parent/communication") ? "default" : "ghost",
    },
    {
      title: "Events",
      icon: Calendar,
      href: "/parent/events",
      variant: pathname.includes("/parent/events") ? "default" : "ghost",
    },
    {
      title: "Payments",
      icon: CreditCard,
      href: "/parent/payments",
      variant: pathname.includes("/parent/payments") ? "default" : "ghost",
    },
    {
      title: "Documents",
      icon: FileText,
      href: "/parent/documents",
      variant: pathname.includes("/parent/documents") ? "default" : "ghost",
    },
    {
      title: "Health",
      icon: Activity,
      href: "/parent/health",
      variant: pathname.includes("/parent/health") ? "default" : "ghost",
    },
    {
      title: "Support",
      icon: HelpCircle,
      href: "/parent/support",
      variant: pathname.includes("/parent/support") ? "default" : "ghost",
    },
    {
      title: "Settings",
      icon: Settings,
      href: "/parent/settings",
      variant: pathname.includes("/parent/settings") ? "default" : "ghost",
    },
  ];

  return (
    <>
      {/* Mobile Nav Sidebar */}
      <Sheet>
        <SheetTrigger asChild className="lg:hidden block absolute top-4 left-4 z-50">
          <Button variant="outline" size="icon">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="w-[300px] p-0">
          <div className="h-full flex flex-col bg-background">
            <div className="p-4 border-b">
              <Link href="/parent" className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                <h1 className="text-lg font-bold">Parent Dashboard</h1>
              </Link>
            </div>
            <nav className="flex-1 overflow-auto py-4 px-2">
              {parentNavLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md mb-1 text-sm transition-colors",
                    pathname === link.href || pathname.startsWith(`${link.href}/`)
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.title}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/avatars/parent.png" alt="Parent" />
                    <AvatarFallback>PD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">Michael Johnson</p>
                    <p className="text-xs text-muted-foreground">Parent</p>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Settings className="h-4 w-4" />
                      <span className="sr-only">Settings</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <LogOut className="h-4 w-4 mr-2" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
      
      {/* Desktop Layout */}
      <div className="flex min-h-screen">
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            "fixed top-0 left-0 z-30 h-screen transition-width duration-300 ease-in-out border-r bg-background hidden lg:block",
            isCollapsed ? "w-[80px]" : "w-[280px]"
          )}
        >
          <div className="h-full flex flex-col">
            <div className={cn("p-4 border-b flex items-center", isCollapsed ? "justify-center" : "justify-between")}>
              <Link href="/parent" className="flex items-center gap-2">
                <BookOpen className="h-6 w-6 text-primary" />
                {!isCollapsed && <h1 className="text-lg font-bold">Parent</h1>}
              </Link>
              {!isCollapsed && (
                <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(true)}>
                  <X className="h-4 w-4" />
                  <span className="sr-only">Collapse</span>
                </Button>
              )}
            </div>
            <nav className="flex-1 overflow-auto py-4 px-2">
              {parentNavLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 rounded-md mb-1 transition-colors",
                    isCollapsed ? "px-2 py-2 justify-center" : "px-3 py-2",
                    pathname === link.href || pathname.startsWith(`${link.href}/`)
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {!isCollapsed && <span className="text-sm">{link.title}</span>}
                </Link>
              ))}
            </nav>
            <div className="p-4 border-t">
              <div className={cn("flex items-center", isCollapsed ? "justify-center" : "justify-between")}>
                <div className={cn("flex items-center gap-2", isCollapsed ? "hidden" : "block")}>
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/avatars/parent.png" alt="Parent" />
                    <AvatarFallback>PD</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">Michael Johnson</p>
                    <p className="text-xs text-muted-foreground">Parent</p>
                  </div>
                </div>
                {isCollapsed ? (
                  <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(false)}>
                    <Menu className="h-4 w-4" />
                    <span className="sr-only">Expand</span>
                  </Button>
                ) : (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Settings className="h-4 w-4" />
                        <span className="sr-only">Settings</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuItem>Profile</DropdownMenuItem>
                      <DropdownMenuItem>Settings</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <LogOut className="h-4 w-4 mr-2" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main
          className={cn(
            "flex-1 transition-all duration-300 ease-in-out",
            isCollapsed ? "lg:ml-[80px]" : "lg:ml-[280px]"
          )}
        >
          {/* Header */}
          <header className="h-16 border-b bg-background flex items-center justify-between px-6 sticky top-0 z-20">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsCollapsed(!isCollapsed)}>
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
              <h1 className="text-lg font-medium">Parent Dashboard</h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 bg-red-500 text-white rounded-full h-4 w-4 flex items-center justify-center text-xs">
                  3
                </span>
                <span className="sr-only">Notifications</span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="relative h-8 gap-2 flex items-center justify-between bg-background">
                    <Avatar className="h-7 w-7">
                      <AvatarImage src="/avatars/parent.png" alt="Parent" />
                      <AvatarFallback>PD</AvatarFallback>
                    </Avatar>
                    <span className="hidden sm:inline-block text-sm font-medium">Michael Johnson</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Link href="/parent/profile" className="flex items-center w-full">
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/parent/settings" className="flex items-center w-full">
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Link href="/parent/support" className="flex items-center w-full">
                      Support
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="h-4 w-4 mr-2" />
                    <Link href="/login" className="flex items-center w-full">
                      Log out
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>

          {/* Page Content */}
          <div className="p-6">{children}</div>
        </main>
      </div>
    </>
  );
}
