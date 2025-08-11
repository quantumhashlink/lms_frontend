import { API_BASE_URL } from "@/config/api";

// Interface for institute branding data
export interface InstituteBranding {
  institute_name: string;
  subdomain: string;
  primary_color: string;
  secondary_color: string;
  logo_url: string | null;
}

// Default branding to use if no subdomain is detected or API call fails
export const DEFAULT_BRANDING: InstituteBranding = {
  institute_name: "Quantum Hash Link LMS",
  subdomain: "",
  primary_color: "#1e40af", // Default blue
  secondary_color: "#3b82f6",
  logo_url: null
};

/**
 * Extract subdomain from the current hostname
 * e.g., 'hope.quantumhashlink.com' returns 'hope'
 */
export function getSubdomain(): string | null {
  if (typeof window === 'undefined') {
    return null; // Server-side rendering
  }

  const hostname = window.location.hostname;
  const parts = hostname.split('.');
  
  // Development with explicit subdomain (e.g., hope.localhost)
  if (parts.length >= 2 && parts[parts.length - 1] === 'localhost') {
    console.log('Detected localhost subdomain:', parts[0]);
    
    // Special case: "localhost" itself should not be considered a subdomain
    if (parts[0] === 'localhost') {
      return null;
    }
    
    return parts[0];
  }
  
  // For simple localhost without subdomain
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    // Check for subdomain in URL params for testing
    const urlParams = new URLSearchParams(window.location.search);
    const subdomain = urlParams.get('subdomain');
    if (subdomain) {
      console.log('Using subdomain from URL params:', subdomain);
    }
    return subdomain;
  }
  
  // For production with real subdomains
  // e.g., hope.quantumhashlink.com
  if (parts.length >= 3) {
    console.log('Detected production subdomain:', parts[0]);
    return parts[0];
  }
  
  console.log('No subdomain detected');
  return null;
}

/**
 * Fetch branding information for the given subdomain
 */
export async function fetchBranding(subdomain: string | null): Promise<InstituteBranding> {
  if (!subdomain) {
    return DEFAULT_BRANDING;
  }
  
  try {
    const response = await fetch(`${API_BASE_URL}/api/registration/institutes/branding/?subdomain=${subdomain}`);
    
    if (!response.ok) {
      console.error(`Failed to fetch branding for subdomain ${subdomain}:`, response.statusText);
      return DEFAULT_BRANDING;
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    console.error(`Error fetching branding for subdomain ${subdomain}:`, error);
    return DEFAULT_BRANDING;
  }
}
