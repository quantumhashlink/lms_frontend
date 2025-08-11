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
  LineChart,
  Building,
  UserCog,
  Briefcase,
  Award,
  School,
  FileSpreadsheet,
  AlertCircle,
  ShieldCheck,
  HelpCircle,
  User
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

export default function PrincipalDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  // Define navigation links for principal dashboard
  const principalNavLinks = [
    {
      title: "Overview",
      icon: LayoutDashboard,
      href: "/principal",
      variant: pathname === "/principal" ? "default" : "ghost",
    },
    {
      title: "Faculty Management",
      icon: UserCog,
      href: "/principal/faculty",
      variant: pathname.includes("/principal/faculty") ? "default" : "ghost",
    },
    {
      title: "Students",
      icon: Users,
      href: "/principal/students",
      variant: pathname.includes("/principal/students") ? "default" : "ghost",
    },
    {
      title: "Academic Performance",
      icon: GraduationCap,
      href: "/principal/academic",
      variant: pathname.includes("/principal/academic") ? "default" : "ghost",
    },
    {
      title: "Attendance Analytics",
      icon: Calendar,
      href: "/principal/attendance",
      variant: pathname.includes("/principal/attendance") ? "default" : "ghost",
    },
    {
      title: "Curriculum Management",
      icon: BookOpen,
      href: "/principal/curriculum",
      variant: pathname.includes("/principal/curriculum") ? "default" : "ghost",
    },
    {
      title: "School Resources",
      icon: Building,
      href: "/principal/resources",
      variant: pathname.includes("/principal/resources") ? "default" : "ghost",
    },
    {
      title: "Financial Overview",
      icon: FileSpreadsheet,
      href: "/principal/financial",
      variant: pathname.includes("/principal/financial") ? "default" : "ghost",
    },
    {
      title: "Communication",
      icon: MessageSquare,
      href: "/principal/communication",
      variant: pathname.includes("/principal/communication") ? "default" : "ghost",
    },
    {
      title: "Events Calendar",
      icon: Calendar,
      href: "/principal/events",
      variant: pathname.includes("/principal/events") ? "default" : "ghost",
    },
    {
      title: "Reports & Analytics",
      icon: LineChart,
      href: "/principal/reports",
      variant: pathname.includes("/principal/reports") ? "default" : "ghost",
    },
    {
      title: "Documents",
      icon: FileText,
      href: "/principal/documents",
      variant: pathname.includes("/principal/documents") ? "default" : "ghost",
    },
    {
      title: "Policies & Compliance",
      icon: ShieldCheck,
      href: "/principal/policies",
      variant: pathname.includes("/principal/policies") ? "default" : "ghost",
    },
    {
      title: "Support Center",
      icon: HelpCircle,
      href: "/principal/support",
      variant: pathname.includes("/principal/support") ? "default" : "ghost",
    },
    {
      title: "Settings",
      icon: Settings,
      href: "/principal/settings",
      variant: pathname.includes("/principal/settings") ? "default" : "ghost",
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
              <Link href="/principal" className="flex items-center gap-2">
                <School className="h-6 w-6 text-primary" />
                <h1 className="text-lg font-bold">Principal Dashboard</h1>
              </Link>
            </div>
            <nav className="flex-1 overflow-auto py-4 px-2">
              {principalNavLinks.map((link) => (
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
                    <AvatarImage src="/avatars/principal.png" alt="Principal" />
                    <AvatarFallback>PR</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">Dr. Elizabeth Carter</p>
                    <p className="text-xs text-muted-foreground">Principal</p>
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
              <Link href="/principal" className="flex items-center gap-2">
                <School className="h-6 w-6 text-primary" />
                {!isCollapsed && <h1 className="text-lg font-bold">Principal</h1>}
              </Link>
              {!isCollapsed && (
                <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(true)}>
                  <X className="h-4 w-4" />
                  <span className="sr-only">Collapse</span>
                </Button>
              )}
            </div>
            <nav className="flex-1 overflow-auto py-4 px-2 flex flex-col gap-1">
              {principalNavLinks.map((link) => (
                <Link 
                  key={link.href} 
                  href={link.href}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                    pathname === link.href || pathname.startsWith(`${link.href}/`)
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent",
                    isCollapsed && "justify-center px-2"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {!isCollapsed && <span>{link.title}</span>}
                </Link>
              ))}
            </nav>
            <div className={cn("p-4 border-t", isCollapsed ? "flex justify-center" : "")}>
              {isCollapsed ? (
                <Button variant="ghost" size="icon" onClick={() => setIsCollapsed(false)}>
                  <Menu className="h-4 w-4" />
                  <span className="sr-only">Expand</span>
                </Button>
              ) : (
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/principal.png" alt="Principal" />
                      <AvatarFallback>PR</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">Dr. Elizabeth Carter</p>
                      <p className="text-xs text-muted-foreground">Principal</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <LogOut className="h-4 w-4" />
                    <span className="sr-only">Log Out</span>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={cn(
          "flex-1 transition-all duration-300 ease-in-out",
          isCollapsed ? "lg:ml-[80px]" : "lg:ml-[280px]"
        )}>
          {/* Top Navigation */}
          <header className="h-16 border-b flex items-center justify-between px-4 lg:px-6">
            <div>
              <h1 className="text-lg font-medium">
                {principalNavLinks.find((link) => pathname === link.href || pathname.startsWith(`${link.href}/`))?.title || "Principal Dashboard"}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="icon">
                <Bell className="h-4 w-4" />
                <span className="sr-only">Notifications</span>
              </Button>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="flex items-center gap-2">
                    <div className="hidden md:block">Dr. Elizabeth Carter</div>
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/principal.png" alt="Principal" />
                      <AvatarFallback>PR</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[200px]">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <User className="h-4 w-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="h-4 w-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <LogOut className="h-4 w-4 mr-2" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          
          {/* Page Content */}
          <div className="p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
