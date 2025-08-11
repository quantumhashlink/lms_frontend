"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { API_ENDPOINTS } from "@/lib/config/api";
import { LoginFormData, loginSchema } from "@/lib/schemas/auth-schemas";
import { getSubdomain } from "@/lib/subdomain";
import { getCookie } from "@/lib/utils/cookies";
import { fetchCsrfToken } from "@/lib/utils/csrf";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

export function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState("admin");
  const router = useRouter();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // State to track if we're on a subdomain and other debug info
  const [isSubdomain, setIsSubdomain] = useState(false);
  const [subdomainName, setSubdomainName] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<string>('');
  const [apiBaseUrl, setApiBaseUrl] = useState<string>('');
  
  // Detect if we're on a subdomain and fetch CSRF token
  useEffect(() => {
    // Get subdomain information
    const subdomain = getSubdomain();
    setIsSubdomain(!!subdomain);
    setSubdomainName(subdomain);
    
    // Also check if we have a tenant parameter in the URL
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const tenantParam = urlParams.get('tenant');
      if (tenantParam) {
        console.log("Tenant parameter found in URL:", tenantParam);
        localStorage.setItem('tenant', tenantParam);
      }
    }
    
    // Get the dynamic API base URL
    import("@/lib/utils/api-url").then(({ getApiBaseUrl }) => {
      const dynamicBaseUrl = getApiBaseUrl();
      setApiBaseUrl(dynamicBaseUrl);
      
      // Log detailed information for debugging
      console.log("Subdomain detection results:");
      console.log("- Is on subdomain:", !!subdomain);
      console.log("- Subdomain name:", subdomain);
      console.log("- Current hostname:", typeof window !== 'undefined' ? window.location.hostname : 'SSR');
      console.log("- Current origin:", typeof window !== 'undefined' ? window.location.origin : 'SSR');
      console.log("- Dynamic API Base URL:", dynamicBaseUrl);
      
      // Prepare login endpoint
      const loginEndpoint = subdomain 
        ? `${dynamicBaseUrl}/api/auth/tenant/login/`
        : `${dynamicBaseUrl}/api/auth/login/`;
      console.log("- Will use login endpoint:", loginEndpoint);
      
      // Store debug info for display
      setDebugInfo(`Mode: ${subdomain ? 'Tenant-specific' : 'Standard'} login
Subdomain: ${subdomain || 'none'}
Hostname: ${window.location.hostname}
API Base: ${dynamicBaseUrl}
Endpoint: ${loginEndpoint}`);
      
      // Fetch CSRF token for the appropriate login endpoint
      fetchCsrfToken(loginEndpoint).catch(e => {
        console.warn("Failed to fetch CSRF token:", e);
      });
    });
  }, []);

  async function onSubmit(data: LoginFormData) {
    try {
      setIsLoading(true);
      
      // Get the latest dynamic API endpoints
      const { getTenantLoginEndpoint, getStandardLoginEndpoint } = await import("@/lib/utils/api-url");
      
      // Determine which login endpoint to use based on whether we're on a subdomain
      const loginEndpoint = isSubdomain 
        ? getTenantLoginEndpoint()
        : getStandardLoginEndpoint();
        
      console.log("Using login endpoint:", loginEndpoint);
      console.log("Current hostname:", window.location.hostname);
      console.log("Is subdomain:", isSubdomain);
      console.log("Subdomain name:", subdomainName);
      
      // Try a preflight OPTIONS request to get CSRF token if needed
      try {
        await fetchCsrfToken(loginEndpoint);
      } catch (e) {
        console.log("CSRF preflight request failed, continuing anyway:", e);
      }
      
      // API call to login
      const response = await fetch(loginEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRFToken': getCookie('csrftoken') || '', // Add CSRF token
        },
        credentials: 'include', // Include cookies
        body: JSON.stringify({
          email: data.email,
          password: data.password,
        }),
      });
      
      // For non-OK responses, try to parse the error response first
      if (!response.ok) {
        console.log("Login response not OK:", response.status, response.statusText);
        
        // If it's a 404, we know the endpoint doesn't exist
        if (response.status === 404) {
          throw new Error(`Login endpoint ${loginEndpoint} not found. Please check the API URL configuration.`);
        }
        
        // Try to parse the response as JSON
        try {
          const result = await response.json();
          console.log("Error response:", result);
          throw new Error(result.error || result.detail || result.message || `Login failed with status: ${response.status}`);
        } catch (e) {
          // If JSON parsing fails, throw the original HTTP error
          throw new Error(`Login failed with status: ${response.status} ${response.statusText}`);
        }
      }

      const result = await response.json();

      if (!response.ok) {
        // Handle API errors based on specific error types
        if (result.error === 'Invalid email pattern') {
          throw new Error('Invalid email format for tenant login. Please use format: username@admin.tenant.com');
        } else if (result.error === 'Invalid tenant') {
          throw new Error('Invalid tenant or domain mismatch. Please check your email and subdomain.');
        } else if (result.error === 'Wrong password') {
          throw new Error('Incorrect password. Please try again');
        } else if (result.error === 'Invalid user/email not exists') {
          throw new Error('Email not found. Please check your email address');
        } else if (result.email_error && result.password_error) {
          throw new Error('Both email and password are incorrect');
        } else if (result.email_error) {
          throw new Error('Email not found. Please check your email address');
        } else if (result.password_error) {
          throw new Error('Incorrect password. Please try again');
        } else if (result.verification_error) {
          // For unverified accounts
          localStorage.setItem('unverifiedEmail', data.email);
          throw new Error('Email not verified. Please verify your account before logging in');
        } else {
          // Generic error case
          throw new Error(result.detail || result.error || result.message || 'Login failed. Please check your credentials.');
        }
      }

      // If login successful, store tokens and user data in localStorage
      // Log the entire response to debug token structure
      console.log("%c===== LOGIN SUCCESS =====", "background: green; color: white; font-size: 16px");
      console.log("Full login response:", result);
      
      // Clear any existing auth data
      localStorage.removeItem('authToken');
      localStorage.removeItem('refreshToken');
      
      // Flag to track if we found a token
      let tokenFound = false;
      
      // Handle nested tokens structure from the API - this is the expected format
      // from the Django backend that correctly implements JWT tokens
      if (result.tokens) {
        if (result.tokens.access) {
          localStorage.setItem('authToken', result.tokens.access);
          console.log("%cAccess token stored:", "color: green; font-weight: bold", result.tokens.access.substring(0, 20) + '...');
          tokenFound = true;
        }
        
        if (result.tokens.refresh) {
          localStorage.setItem('refreshToken', result.tokens.refresh);
          console.log("%cRefresh token stored:", "color: green; font-weight: bold", result.tokens.refresh.substring(0, 20) + '...');
        }
      } 
      // Handle standard Django REST Framework JWT response structure (flat)
      else if (result.access) {
        localStorage.setItem('authToken', result.access);
        console.log("%cAccess token stored:", "color: green; font-weight: bold", result.access.substring(0, 20) + '...');
        tokenFound = true;
      }
      
      else if (result.refresh) {
        localStorage.setItem('refreshToken', result.refresh);
        console.log("%cRefresh token stored:", "color: green; font-weight: bold", result.refresh.substring(0, 20) + '...');
      }
      
      // Backward compatibility with token field if that's what API returns
      else if (result.token) {
        localStorage.setItem('authToken', result.token);
        console.log("%cToken stored from 'token' field:", "color: green; font-weight: bold", result.token.substring(0, 20) + '...');
        tokenFound = true;
      }
      
      // If no token was found, throw an error - we need proper tokens from the backend
      if (!tokenFound) {
        console.error("%cNo token provided in API response! Authentication will fail.", "color: red; font-weight: bold");
        throw new Error("The API response didn't include authentication tokens. Please make sure the backend is returning proper access and refresh tokens.");
      }
      
      // Double-check that we stored the token
      const storedToken = localStorage.getItem('authToken');
      const storedRefreshToken = localStorage.getItem('refreshToken');
      
      if (!storedToken) {
        console.error("%cERROR: Failed to store auth token!", "color: red; font-weight: bold");
      } else {
        console.log("%cVerified: Auth token is in localStorage", "color: green; font-weight: bold");
      }
      
      if (!storedRefreshToken) {
        console.warn("%cWARNING: No refresh token stored", "color: orange; font-weight: bold");
      } else {
        console.log("%cVerified: Refresh token is in localStorage", "color: green; font-weight: bold");
      }
      
      // Show success toast notification
      toast.success('Authenticated', {
        description: 'You are successfully authenticated.',
        duration: 5000, // Toast will disappear after 5 seconds
        position: 'top-right', // Show next to the bell icon
        style: {
          background: '#10B981',
          color: 'white',
          fontSize: '16px',
          fontWeight: '500',
        },
      });
      
      if (result.user) {
        // Store user data
        localStorage.setItem('user', JSON.stringify(result.user));
        console.log("User data stored:", result.user);
      }
      
      // For tenant-specific login, also store tenant information
      if (isSubdomain && result.tenant) {
        localStorage.setItem('tenant', result.tenant);
        console.log("Tenant stored:", result.tenant);
        
        // Add tenant to user data if available
        const userData = localStorage.getItem('user');
        if (userData) {
          try {
            const user = JSON.parse(userData);
            user.tenant = result.tenant;
            localStorage.setItem('user', JSON.stringify(user));
          } catch (e) {
            console.error('Failed to add tenant to user data:', e);
          }
        }
      }
      
      // Import the auth utilities for redirect logic
      const { getPostLoginRedirectUrl } = await import("@/lib/utils/auth-utils");
      
      // Add a slight delay before redirecting to ensure tokens are stored
      setTimeout(() => {
      // Simple redirect logic:
      // 1. For tenant-specific logins (subdomain), redirect to management dashboard
      // 2. For main domain logins, redirect to admin dashboard
      
      // CRITICAL: Verify that localStorage is accessible and working
      try {
        localStorage.setItem('_test_key', 'working');
        const testValue = localStorage.getItem('_test_key');
        console.log("LocalStorage test:", testValue === 'working' ? 'PASSED ✓' : 'FAILED ✗');
        localStorage.removeItem('_test_key');
        
        // Double-check authToken again
        const doubleCheckToken = localStorage.getItem('authToken');
        console.log("Auth token double-check:", doubleCheckToken ? `Present (${doubleCheckToken.length} chars)` : 'MISSING ✗');
      } catch (storageErr) {
        console.error("LocalStorage test failed:", storageErr);
      }        // Determine if this is a tenant login
        const isTenantLogin = isSubdomain || result.tenant;
        const tenantName = result.tenant || (isSubdomain ? subdomainName : null);
        
        // Log what we're going to do
        console.log("%c===== REDIRECTING AFTER LOGIN =====", "background: blue; color: white; font-size: 16px");
        console.log("%cLogin successful, determining redirect:", "color: blue; font-weight: bold");
        console.log("- Is tenant login:", isTenantLogin);
        console.log("- Tenant name:", tenantName);
        console.log("- Is on subdomain:", isSubdomain);
        console.log("- Subdomain name:", subdomainName);
        
        // Check if the API provided a specific redirect URL
        if (result.redirectUrl) {
          // Use the redirect URL provided by the API
          console.log("%c🔄 API PROVIDED REDIRECT URL:", "background: blue; color: white;", result.redirectUrl);
          
          // Fix URL if it's /management-dashboard which doesn't exist
          let fixedUrl = result.redirectUrl;
          if (fixedUrl.startsWith('/management-dashboard')) {
            fixedUrl = fixedUrl.replace('/management-dashboard', '/management');
            console.log("%c🔧 FIXED URL to:", "background: orange; color: white;", fixedUrl);
          }
          
          setTimeout(() => {
            router.push(fixedUrl);
          }, 300);
        }
        // FORCE TENANT USERS TO MANAGEMENT DASHBOARD if no redirectUrl provided
        else if (isSubdomain) {
          // We're on a subdomain, ALWAYS go to management with tenant parameter
          const redirectUrl = `/management?tenant=${encodeURIComponent(subdomainName || '')}`;
          console.log("%c🔄 TENANT USER - REDIRECTING TO:", "background: purple; color: white;", redirectUrl);
          
          // VERIFY AUTH TOKEN AGAIN
          const verifyToken = localStorage.getItem("authToken");
          console.log("Final auth check:", !!verifyToken, verifyToken ? `(${verifyToken.length} chars)` : '');
          
          setTimeout(() => {
            router.push(redirectUrl);
          }, 300);
        } else {
          // Main domain users go to admin
          console.log("%c🔄 MAIN USER - REDIRECTING TO: /admin", "background: green; color: white;");
          setTimeout(() => {
            router.push('/admin');
          }, 300);
        }
      }, 1000); // 1000ms delay (increased to ensure tokens are stored)
      
    } catch (error: any) {
      console.error('Login error:', error);
      
      // Format the error message for display
      const errorMessage = error.message || 'Login failed. Please try again.';
      
      // Show error to user
      form.setError('root', { 
        type: 'manual',
        message: errorMessage
      });
      
      // For 404 errors, provide more context if we're in tenant mode
      if (errorMessage.includes('404') && isSubdomain) {
        form.setError('root.details', {
          type: 'manual',
          message: `The tenant login API endpoint could not be found. This could mean:
          1. The backend server is not running
          2. The tenant API is not properly configured
          3. The URL in the frontend configuration is incorrect`
        });
      }
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">Sign In</CardTitle>
        <CardDescription className="text-center">
          Enter your credentials to access your account
          {isSubdomain && (
            <div className="mt-2 p-2 bg-blue-50 text-blue-700 rounded-md text-xs font-mono">
              {subdomainName ? `Tenant login for: ${subdomainName}` : 'Tenant login mode'}
            </div>
          )}
        </CardDescription>
        {/* Debug info in development mode */}
        {process.env.NODE_ENV !== 'production' && debugInfo && (
          <div className="mt-2 text-xs text-gray-500 border border-gray-200 p-2 rounded-md font-mono whitespace-pre-wrap">
            {debugInfo}
          </div>
        )}
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" suppressHydrationWarning>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <div suppressHydrationWarning>
                      <Input 
                        type="email" 
                        placeholder="Enter your email" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <div suppressHydrationWarning>
                      <Input 
                        type="password" 
                        placeholder="Enter your password" 
                        {...field} 
                        disabled={isLoading}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            {form.formState.errors.root && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-3 rounded mt-4">
                <p className="font-medium">{form.formState.errors.root.message}</p>
                
                {/* Show detailed error info if available */}
                {form.formState.errors.root?.details?.message && (
                  <div className="mt-2 text-xs font-mono whitespace-pre-wrap border-t border-red-200 pt-2">
                    {form.formState.errors.root.details.message}
                  </div>
                )}
                
                {/* Show debug info for 404 or 403 errors */}
                {(form.formState.errors.root.message?.includes('404') || 
                  form.formState.errors.root.message?.includes('403')) && (
                  <div className="mt-2 text-xs">
                    <p className="font-medium">Debug Info:</p>
                    <pre className="bg-red-100 p-2 rounded overflow-auto">
                      Hostname: {window.location.hostname}
                      API Base URL: {apiBaseUrl}
                      Is Subdomain: {isSubdomain ? 'Yes' : 'No'}
                      Subdomain Name: {subdomainName || 'None'}
                    </pre>
                  </div>
                )}
              </div>
            )}
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        {/* <div className="text-center text-sm">
          <Link href="/forgot-password" className="text-blue-600 hover:underline">
            Forgot Password?
          </Link>
        </div> */}
        <div className="text-center text-sm">
          Don't have an account?{" "}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}
