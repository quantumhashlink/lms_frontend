"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, Users, BookOpen, School, Calendar, Settings, Settings2, Bell, LogOut, Menu, X, ClipboardList, Home, BarChart3, Landmark, FileText, LineChart, HelpCircle, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import AuthGuard from "@/components/auth/auth-guard";

export default function ManagementDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  
  // Get user data from localStorage on component mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user');
      if (userData) {
        try {
          setUser(JSON.parse(userData));
        } catch (e) {
          console.error('Failed to parse user data:', e);
        }
      }
    }
  }, []);

  // State to track if settings submenu is expanded
  const [isSettingsExpanded, setIsSettingsExpanded] = useState(false);
  
  // Check if current path is in settings section
  useEffect(() => {
    if (pathname.includes("/management/settings")) {
      setIsSettingsExpanded(true);
    }
  }, [pathname]);

  // Define navigation links for management dashboard
  const managementNavLinks = [
    {
      title: "Overview",
      icon: LayoutDashboard,
      href: "/management",
      variant: pathname === "/management" ? "default" : "ghost",
    },
    {
      title: "Institutions",
      icon: School,
      href: "/management/institutions",
      variant: pathname.includes("/management/institutions") ? "default" : "ghost",
    },
    {
      title: "Financial",
      icon: Landmark,
      href: "/management/financial",
      variant: pathname.includes("/management/financial") ? "default" : "ghost",
    },
    {
      title: "Performance",
      icon: LineChart,
      href: "/management/performance",
      variant: pathname.includes("/management/performance") ? "default" : "ghost",
    },
    {
      title: "Human Resources",
      icon: Users,
      href: "/management/hr",
      variant: pathname.includes("/management/hr") ? "default" : "ghost",
    },
    {
      title: "Reports",
      icon: ClipboardList,
      href: "/management/reports",
      variant: pathname.includes("/management/reports") ? "default" : "ghost",
    },
    {
      title: "Strategic Planning",
      icon: Briefcase,
      href: "/management/planning",
      variant: pathname.includes("/management/planning") ? "default" : "ghost",
    },
    {
      title: "Settings",
      icon: Settings,
      href: "/management/settings",
      variant: pathname.includes("/management/settings") ? "default" : "ghost",
      hasSubMenu: true,
      isExpanded: isSettingsExpanded,
      onClick: () => setIsSettingsExpanded(!isSettingsExpanded),
      subMenu: [
        {
          title: "General",
          href: "/management/settings/general",
          variant: pathname.includes("/management/settings/general") ? "default" : "ghost",
        },
        {
          title: "Security",
          href: "/management/settings/security",
          variant: pathname.includes("/management/settings/security") ? "default" : "ghost",
        },
        {
          title: "Notifications",
          href: "/management/settings/notifications",
          variant: pathname.includes("/management/settings/notifications") ? "default" : "ghost",
        },
        {
          title: "Integrations",
          href: "/management/settings/integrations",
          variant: pathname.includes("/management/settings/integrations") ? "default" : "ghost",
        },
        {
          title: "Configuration",
          href: "/management/settings/configuration",
          variant: pathname.includes("/management/settings/configuration") ? "default" : "ghost",
        },
      ]
    },
    {
      title: "Enrollment",
      icon: Users,
      href: "/management/enrollment",
      variant: pathname === "/management/enrollment" ? "default" : "ghost",
    },
  ];

  return (
    <div className="flex min-h-screen w-full bg-gray-50 dark:bg-gray-950">
      {/* Sidebar for desktop */}
      <div
        className={cn(
          "fixed hidden h-screen border-r bg-white dark:bg-gray-950 md:flex md:flex-col transition-all duration-300",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        <div className={cn("flex h-14 items-center border-b px-4", 
                          isCollapsed ? "justify-center" : "justify-between")}>
          {!isCollapsed && (
            <div className="flex items-center space-x-2">
              <Landmark className="h-6 w-6 text-blue-600" />
              <span className="text-lg font-semibold">LMS Management</span>
            </div>
          )}
          {isCollapsed && <Landmark className="h-6 w-6 text-blue-600" />}
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsCollapsed(!isCollapsed)}
            title={isCollapsed ? "Expand" : "Collapse"}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex-1 overflow-auto py-2">
          <div className="py-2">
            <nav className="grid gap-1 px-2">
              {managementNavLinks.map((link, index) => (
                <div key={index}>
                  {link.hasSubMenu ? (
                    <div>
                      <button
                        onClick={link.onClick}
                        className={cn(
                          "w-full flex items-center justify-between rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600 dark:text-gray-400 dark:hover:text-gray-50",
                          link.variant === "default" &&
                            "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-50",
                          isCollapsed &&
                            "justify-center"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <link.icon className={cn("h-5 w-5", isCollapsed ? "h-5 w-5" : "h-4 w-4")} />
                          {!isCollapsed && (
                            <span className="truncate">{link.title}</span>
                          )}
                        </div>
                        {!isCollapsed && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className={cn("h-4 w-4 transition-transform", link.isExpanded ? "rotate-180" : "")}
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        )}
                      </button>
                      
                      {link.isExpanded && !isCollapsed && (
                        <div className="ml-6 mt-1 border-l border-gray-200 dark:border-gray-800">
                          {link.subMenu.map((subLink, subIndex) => (
                            <Link
                              key={subIndex}
                              href={subLink.href}
                              className={cn(
                                "flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600 dark:text-gray-400 dark:hover:text-gray-50",
                                subLink.variant === "default" &&
                                  "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-50",
                              )}
                            >
                              <span className="truncate">{subLink.title}</span>
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        "flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600 dark:text-gray-400 dark:hover:text-gray-50",
                        link.variant === "default" &&
                          "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-50",
                        isCollapsed &&
                          "justify-center"
                      )}
                    >
                      <link.icon className={cn("h-5 w-5", isCollapsed ? "h-5 w-5" : "h-4 w-4")} />
                      {!isCollapsed && (
                        <span className="truncate">{link.title}</span>
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Logout button */}
        <div className={cn("border-t p-4", 
                          isCollapsed ? "flex justify-center" : "")}>
          <Button variant="ghost" className={cn("w-full", isCollapsed ? "" : "flex items-center gap-2 justify-start")} asChild>
            <Link href="/login">
              <LogOut className="h-4 w-4" />
              {!isCollapsed && <span>Log out</span>}
            </Link>
          </Button>
        </div>
      </div>

      {/* Main content area */}
      <div className={cn("flex flex-col w-full", 
                         "md:ml-64 transition-all duration-300", 
                         isCollapsed && "md:ml-16")}>
        {/* Header */}
        <div className="flex h-14 items-center px-4 border-b bg-white dark:bg-gray-950">
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="flex flex-col p-0">
                <div className="flex items-center justify-between h-14 px-4 border-b">
                  <div className="flex items-center space-x-2">
                    <Landmark className="h-6 w-6 text-blue-600" />
                    <span className="text-lg font-semibold">LMS Management</span>
                  </div>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <X className="h-5 w-5" />
                    </Button>
                  </SheetTrigger>
                </div>
                <div className="flex-1 overflow-auto py-2">
                  <nav className="grid gap-1 px-2">
                    {managementNavLinks.map((link, index) => (
                      <div key={index}>
                        {link.hasSubMenu ? (
                          <div>
                            <button
                              onClick={link.onClick}
                              className={cn(
                                "w-full flex items-center justify-between rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600",
                                link.variant === "default" &&
                                  "bg-blue-50 text-blue-700"
                              )}
                            >
                              <div className="flex items-center gap-2">
                                <link.icon className="h-4 w-4" />
                                <span className="truncate">{link.title}</span>
                              </div>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={cn("h-4 w-4 transition-transform", link.isExpanded ? "rotate-180" : "")}
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                            
                            {link.isExpanded && (
                              <div className="ml-6 mt-1 border-l border-gray-200 dark:border-gray-800">
                                {link.subMenu.map((subLink, subIndex) => (
                                  <Link
                                    key={subIndex}
                                    href={subLink.href}
                                    className={cn(
                                      "flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600",
                                      subLink.variant === "default" &&
                                        "bg-blue-50 text-blue-700"
                                    )}
                                  >
                                    <span className="truncate">{subLink.title}</span>
                                  </Link>
                                ))}
                              </div>
                            )}
                          </div>
                        ) : (
                          <Link
                            href={link.href}
                            className={cn(
                              "flex items-center gap-2 rounded-lg px-3 py-2 text-gray-500 transition-all hover:text-blue-600",
                              link.variant === "default" &&
                                "bg-blue-50 text-blue-700"
                            )}
                          >
                            <link.icon className="h-4 w-4" />
                            <span className="truncate">{link.title}</span>
                          </Link>
                        )}
                      </div>
                    ))}
                  </nav>
                </div>
                <div className="border-t p-4">
                  <Button variant="ghost" className="w-full flex items-center gap-2 justify-start mb-2" asChild>
                    <Link href="/">
                      <Home className="h-4 w-4" />
                      <span>Back to Home</span>
                    </Link>
                  </Button>
                  <Button variant="ghost" className="w-full flex items-center gap-2 justify-start" asChild>
                    <Link href="/login">
                      <LogOut className="h-4 w-4" />
                      <span>Log out</span>
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="flex-1">
            <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 ml-6">
              <Button variant="ghost" asChild>
                <Link href="/" className="flex items-center text-sm font-medium transition-colors">
                  <Home className="mr-2 h-4 w-4" />
                  Back to Home
                </Link>
              </Button>
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar>
                    <AvatarImage src="/avatars/manager-1.png" alt="Manager User" />
                    <AvatarFallback>MG</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end">
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Sarah Johnson</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      management@example.com
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuLabel>Switch Dashboard</DropdownMenuLabel>
                <DropdownMenuItem asChild>
                  <Link href="/admin">Admin</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/administrative">Administrative</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/management">Management</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/principal">Principal</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  Profile Settings
                </DropdownMenuItem>
                <DropdownMenuItem>
                  Help & Documentation
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => {
                  // Clear authentication state
                  localStorage.removeItem('authToken');
                  localStorage.removeItem('refreshToken');
                  localStorage.removeItem('user');
                  // Redirect to login
                  router.push('/login');
                }}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-7xl">
            <AuthGuard>
              {children}
            </AuthGuard>
          </div>
        </main>
      </div>
    </div>
  );
}
