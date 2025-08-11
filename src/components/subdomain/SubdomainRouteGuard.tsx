'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { getSubdomain } from '@/lib/subdomain';

/**
 * Component to redirect users away from protected routes when on a subdomain
 * On subdomains, only the login page should be accessible
 */
export function SubdomainRouteGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  
  useEffect(() => {
    const subdomain = getSubdomain();
    
    // Allow subdomain access to login and management pages
    const allowedPathsOnSubdomain = [
      '/login', 
      '/management',
      '/management/institutions',
      '/management/financial',
      '/management/performance',
      '/management/hr',
      '/management/reports',
      '/management/planning',
      '/management/settings'
    ];
    
    // Check if the current path starts with any of the allowed paths
    const isAllowedPath = allowedPathsOnSubdomain.some(path => 
      pathname === path || pathname.startsWith(`${path}/`)
    );
    
    // If we're on a subdomain and NOT on an allowed page
    if (subdomain && !isAllowedPath) {
      console.log(`Subdomain route guard: redirecting from ${pathname} to /login`);
      // Redirect to login
      router.push('/login');
    }
  }, [pathname, router]);
  
  return <>{children}</>;
}
