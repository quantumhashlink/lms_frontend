"use client";

/**
 * Utility functions for authentication-related checks
 */

/**
 * Checks if the current path is a login, authentication-related, or public page
 * Used to prevent redirect loops between auth pages and to skip auth checks for public routes
 */
export function isAuthPage(pathname: string): boolean {
  const authPages = [
    '/login',
    '/signup',
    '/register',
    '/forgot-password',
    '/reset-password',
    '/verify-email',
    '/auth',
  ];
  
  const publicPages = [
    '/admin', // Main domain admin dashboard doesn't need tenant auth
  ];
  
  // Check if the pathname matches or starts with any auth page path
  const isAuth = authPages.some(page => 
    pathname === page || 
    pathname.startsWith(`${page}/`) ||
    pathname.startsWith(`${page}?`)
  );
  
  // Check if the pathname is a public page
  const isPublic = publicPages.some(page =>
    pathname === page ||
    pathname.startsWith(`${page}/`) ||
    pathname.startsWith(`${page}?`)
  );
  
  return isAuth || isPublic;
}

/**
 * Determines the appropriate redirect URL after login
 * based on user role and tenant information
 * 
 * ROUTING RULES:
 * - Tenant users (on subdomain) ALWAYS go to /management dashboard with tenant parameter
 * - Main domain (non-tenant) users ALWAYS go to /admin dashboard
 */
export function getPostLoginRedirectUrl(
  role: string | undefined,
  tenant: string | undefined,
  isSubdomain: boolean = false
): string {
  console.log("%c[AUTH ROUTING]", "background: #222; color: yellow;", {
    role,
    tenant,
    isSubdomain
  });
  
  // SUBDOMAIN CHECK TAKES PRIORITY
  // If we're on a subdomain or have a tenant, go to management
  if (isSubdomain || tenant) {
    const redirectUrl = `/management?tenant=${encodeURIComponent(tenant || '')}`;
    console.log("%c[AUTH ROUTING] TENANT USER → MANAGEMENT", "color: purple;", redirectUrl);
    return redirectUrl;
  }
  
  // For non-tenant users (main domain users), always go to admin dashboard
  console.log("%c[AUTH ROUTING] MAIN USER → ADMIN", "color: green;");
  return '/admin';
}
