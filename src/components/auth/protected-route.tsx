"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AuthLoading from '@/components/auth/auth-loading';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Safe access to localStorage (only in browser context)
    function checkAuth() {
      try {
        // For admin dashboard, we don't need tenant-specific auth
        // Just check if we have any auth token
        const authToken = localStorage.getItem("authToken");
        console.log("ADMIN ROUTE - Auth check:");
        console.log("- Token present:", !!authToken);
        console.log("- Path: Admin dashboard (protected but no tenant required)");
        
        if (!authToken) {
          console.log("No auth token found, redirecting to main login");
          // For admin dashboard, always redirect to main domain login
          router.push("/login");
        } else {
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error("Error checking authentication:", err);
        // If error accessing localStorage, redirect to login
        router.push("/login");
      }
    }
    
    // Ensure we're in browser context before accessing localStorage
    if (typeof window !== 'undefined') {
      checkAuth();
    }
  }, [router]);

  // Show loading while checking authentication
  if (isAuthenticated === null) {
    return <AuthLoading />;
  }

  // If authenticated, show the protected content
  return isAuthenticated ? <>{children}</> : null;
}
