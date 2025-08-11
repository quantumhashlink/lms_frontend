"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { API_ENDPOINTS } from "@/lib/config/api";
import ProtectedRoute from "@/components/auth/protected-route";
import { LayoutDashboard, Users, BookOpen, School, Calendar, Settings, Bell, LogOut, Menu, X, ClipboardList, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// Metadata moved to a separate server component file

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  
  // Handle logout function
  const handleLogout = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    try {
      setIsLoggingOut(true);
      
      // Get the refresh token from localStorage
      const refreshToken = localStorage.getItem("refreshToken");
      
      // Call the logout API
      const response = await fetch(API_ENDPOINTS.LOGOUT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("authToken") || ""}`
        },
        body: JSON.stringify({ refresh: refreshToken })
      });
      
      // Clear all auth-related items from localStorage
      localStorage.removeItem("authToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      
      // Redirect to login page
      router.push("/login");
      
    } catch (error) {
      console.error("Logout error:", error);
      // If API call fails, still clear localStorage and redirect
      localStorage.removeItem("authToken");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("user");
      router.push("/login");
    } finally {
      setIsLoggingOut(false);
    }
  };

  // Define navigation links for admin dashboard
  const adminNavLinks = [
    {
      title: "Overview",
      icon: LayoutDashboard,
      href: "/admin",
      variant: pathname === "/admin" ? "default" : "ghost",
    },
    {
      title: "Institutes",
      icon: School,
      href: "/admin/institutes",
      variant: pathname.includes("/admin/institutes") ? "default" : "ghost",
    },
    {
      title: "User Management",
      icon: Users,
      href: "/admin/users",
      variant: pathname.includes("/admin/users") ? "default" : "ghost",
    },
    {
      title: "Settings",
      icon: Settings,
      href: "/admin/settings",
      variant: pathname.includes("/admin/settings") ? "default" : "ghost",
    },
  ];

  return (
    <ProtectedRoute>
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
                <School className="h-6 w-6 text-blue-600" />
                <span className="text-lg font-semibold">LMS Admin</span>
              </div>
            )}
            {isCollapsed && <School className="h-6 w-6 text-blue-600" />}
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
                {adminNavLinks.map((link, index) => (
                  <Link
                    key={index}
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
                ))}
              </nav>
            </div>
          </div>

          {/* Logout button */}
          <div className={cn("border-t p-4", 
                            isCollapsed ? "flex justify-center" : "")}>
            <Button 
              variant="ghost" 
              className={cn("w-full", isCollapsed ? "" : "flex items-center gap-2 justify-start")} 
              onClick={handleLogout}
              disabled={isLoggingOut}
            >
              <LogOut className="h-4 w-4" />
              {!isCollapsed && <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>}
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
                      <School className="h-6 w-6 text-blue-600" />
                      <span className="text-lg font-semibold">LMS Admin</span>
                    </div>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-5 w-5" />
                      </Button>
                    </SheetTrigger>
                  </div>
                  <div className="flex-1 overflow-auto py-2">
                    <nav className="grid gap-1 px-2">
                      {adminNavLinks.map((link, index) => (
                        <Link
                          key={index}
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
                    <Button 
                      variant="ghost" 
                      className="w-full flex items-center gap-2 justify-start"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                    >
                      <LogOut className="h-4 w-4" />
                      <span>{isLoggingOut ? "Logging out..." : "Log out"}</span>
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
                      <AvatarImage src="/avatars/admin-1.png" alt="Admin User" />
                      <AvatarFallback>AD</AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">John Doe</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        admin@example.com
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuLabel>Switch Dashboard</DropdownMenuLabel>
                  <DropdownMenuItem asChild>
                    <Link href="/admin">Admin</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/teacher">Teacher</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/student">Student</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/parent">Parent</Link>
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
                  <DropdownMenuItem onClick={handleLogout} disabled={isLoggingOut}>
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Main content */}
          <main className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="mx-auto max-w-7xl">
              {children}
            </div>
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
