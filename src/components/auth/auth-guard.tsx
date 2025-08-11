"use client";

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getSubdomain } from '@/lib/subdomain';
import { isAuthPage } from '@/lib/utils/auth-utils';
import AuthLoading from '@/components/auth/auth-loading';

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null); // null = loading state
  
  useEffect(() => {
    // This will run only on the client side
    const checkAuth = async () => {
      try {
        console.log("%c========== AUTH CHECK STARTING ==========", "background: #222; color: #bada55; font-size: 16px;");
        console.log(`Checking auth for path: ${pathname}`);
        
        // Check if we're on /admin which doesn't need tenant authentication
        // Admin page has its own ProtectedRoute component
        if (pathname.startsWith('/admin')) {
          console.log('%cAdmin page detected, skipping tenant auth check', 'color: green; font-weight: bold');
          setIsAuthenticated(true);
          return;
        }
        
        // CRITICAL DEBUG: Get all localStorage values
        console.log("🔑 AUTH STORAGE CHECK:");
        const allKeys = [];
        for(let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key) {
            const value = localStorage.getItem(key);
            if (key === 'authToken' || key === 'refreshToken') {
              allKeys.push(`${key}: ${value ? value.substring(0, 15) + '...' : 'null'}`);
            } else {
              allKeys.push(`${key}: ${value ? (value.length > 50 ? value.substring(0, 50) + '...' : value) : 'null'}`);
            }
          }
        }
        console.log(allKeys);
        
        // Check if the user is authenticated
        const authToken = localStorage.getItem('authToken');
        const userData = localStorage.getItem('user');
        
        // Get current tenant information
        const subdomain = getSubdomain();
        let storedTenant = localStorage.getItem('tenant');
        
        console.log('%cAuthGuard check details:', 'color: blue; font-weight: bold', {
          authToken: authToken ? `${authToken.substring(0, 10)}...` : 'NULL - NOT AUTHENTICATED',
          tokenLength: authToken?.length,
          hasUserData: !!userData,
          userData: userData ? JSON.parse(userData) : 'no user data',
          currentSubdomain: subdomain || 'no subdomain',
          storedTenant: storedTenant || 'no tenant stored',
          pathname
        });
        
        // If there's no authentication token, redirect to login
        if (!authToken) {
          console.log('%c⚠️ No auth token found, redirecting to login', 'color: red; font-weight: bold');
          setIsAuthenticated(false);
          
          // Determine the correct login path based on subdomain
          let loginPath = '/login';
          
          // If we're on a subdomain, use that subdomain's login
          // Otherwise, use the main domain login
          if (subdomain) {
            // We're on a subdomain, so preserve that in the URL
            console.log(`On subdomain ${subdomain}, staying on subdomain for login`);
          } else if (storedTenant) {
            // We have a stored tenant but not on subdomain, add as query param
            loginPath += `?tenant=${encodeURIComponent(storedTenant)}`;
          }
          
          // CRITICAL: If we're already on login page, don't redirect (prevents loops)
          if (pathname.includes('/login')) {
            console.log('%cAlready on login page, not redirecting', 'color: blue; font-weight: bold');
            setIsAuthenticated(false);
            return;
          }
          
          // Don't redirect if we're on any auth or public page (prevents loops)
          if (!isAuthPage(pathname)) {
            // Store the current path for redirecting back after login
            localStorage.setItem('redirectPath', pathname);
            console.log('%cRedirecting to login:', 'color: red; font-weight: bold', loginPath);
            router.push(loginPath);
          } else {
            console.log('%cAuth page detected, not redirecting', 'color: blue; font-weight: bold');
          }
          return;
        }
        
        // CRITICAL DEBUG: For management dashboard, we need tenant authentication
        if (pathname.startsWith('/management')) {
          console.log('%cManagement page detected, verifying tenant auth', 'color: purple; font-weight: bold');
          
          // For management, we need both auth token AND matching tenant
          if (subdomain) {
            console.log('We are on subdomain:', subdomain);
            
            // Store the subdomain as tenant if not already stored
            if (!storedTenant) {
              console.log('No tenant stored but on subdomain. Setting tenant to:', subdomain);
              localStorage.setItem('tenant', subdomain);
              storedTenant = subdomain;
            }
            
            // Check for tenant mismatch
            if (storedTenant && subdomain !== storedTenant) {
              console.log('%cTenant mismatch detected!', 'color: red; font-weight: bold', {
                subdomain, 
                storedTenant
              });
              
              // Option 1: Update stored tenant to match current subdomain
              console.log('Updating stored tenant to match current subdomain');
              localStorage.setItem('tenant', subdomain);
            }
          }
        }
        
        // We have a valid token
        setIsAuthenticated(true);
        console.log('%cUser is authenticated ✓ Allowing access to: ' + pathname, 'color: green; font-weight: bold');
      } catch (error) {
        console.error('Error in AuthGuard:', error);
        setIsAuthenticated(false);
        router.push('/login');
      }
    };
    
    checkAuth();
  }, [router, pathname]);
  
  // Show loading indicator while checking authentication status
  if (isAuthenticated === null) {
    return <AuthLoading />;
  }
  
  // If authentication failed, we'll redirect, but still show loading
  if (isAuthenticated === false) {
    return <AuthLoading />;
  }
  
  // User is authenticated, render children
  return <>{children}</>;
}
