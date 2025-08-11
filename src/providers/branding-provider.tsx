"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { InstituteBranding, DEFAULT_BRANDING, getSubdomain, fetchBranding } from "@/lib/subdomain";

// Create context for institute branding
interface BrandingContextType {
  branding: InstituteBranding;
  isLoading: boolean;
  error: Error | null;
}

const BrandingContext = createContext<BrandingContextType>({
  branding: DEFAULT_BRANDING,
  isLoading: true,
  error: null
});

// Hook for accessing branding throughout the app
export const useBranding = () => useContext(BrandingContext);

// Provider component to fetch and provide branding
export function BrandingProvider({ children }: { children: React.ReactNode }) {
  const [branding, setBranding] = useState<InstituteBranding>(DEFAULT_BRANDING);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const loadBranding = async () => {
      try {
        setIsLoading(true);
        const subdomain = getSubdomain();
        
        if (subdomain) {
          console.log(`Detected subdomain: ${subdomain}, fetching branding...`);
          const brandingData = await fetchBranding(subdomain);
          setBranding(brandingData);
          console.log("Loaded branding:", brandingData);
          
          // Apply branding to document (CSS variables)
          if (typeof document !== 'undefined') {
            document.documentElement.style.setProperty('--primary-color', brandingData.primary_color);
            document.documentElement.style.setProperty('--secondary-color', brandingData.secondary_color);
          }
        } else {
          console.log("No subdomain detected, using default branding");
        }
      } catch (err) {
        console.error("Error loading branding:", err);
        setError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setIsLoading(false);
      }
    };

    loadBranding();
  }, []);

  return (
    <BrandingContext.Provider value={{ branding, isLoading, error }}>
      {children}
    </BrandingContext.Provider>
  );
}
