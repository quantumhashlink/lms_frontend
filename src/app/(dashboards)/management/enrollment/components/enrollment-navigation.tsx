"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Users, UserPlus, GraduationCap, FileBarChart } from "lucide-react";

export default function EnrollmentNavigation() {
  const pathname = usePathname();
  
  const navItems = [
    {
      title: "Dashboard",
      icon: <Users className="mr-2 h-4 w-4" />,
      href: "/management/enrollment",
      active: pathname === "/management/enrollment",
    },
    {
      title: "Students",
      icon: <UserPlus className="mr-2 h-4 w-4" />,
      href: "/management/enrollment/students",
      active: pathname === "/management/enrollment/students",
    },
    {
      title: "Teachers",
      icon: <GraduationCap className="mr-2 h-4 w-4" />,
      href: "/management/enrollment/teachers",
      active: pathname === "/management/enrollment/teachers",
    },
    {
      title: "Reports",
      icon: <FileBarChart className="mr-2 h-4 w-4" />,
      href: "/management/enrollment/reports",
      active: pathname === "/management/enrollment/reports",
    }
  ];

  return (
    <div className="mb-6 flex flex-wrap gap-2">
      {navItems.map((item) => (
        <Link key={item.href} href={item.href}>
          <Button 
            variant={item.active ? "default" : "outline"} 
            size="sm"
            className={cn(
              "flex items-center",
              item.active ? "bg-primary text-primary-foreground" : "text-muted-foreground"
            )}
          >
            {item.icon}
            {item.title}
          </Button>
        </Link>
      ))}
    </div>
  );
}
