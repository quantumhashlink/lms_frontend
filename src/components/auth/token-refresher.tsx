"use client";

import { useEffect, useState } from "react";
import { getApiBaseUrl } from "@/lib/utils/api-url";

/**
 * TokenRefresher component that periodically refreshes the authentication token
 * This component should be placed high in the component tree, like in layout.tsx
 */
export default function TokenRefresher() {
  const [initialized, setInitialized] = useState(false);

  // Function to refresh the token
  const refreshToken = async () => {
    try {
      // Check if we have a refresh token
      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        console.log("No refresh token available");
        return false;
      }

      // Get the API base URL dynamically
      const apiBaseUrl = getApiBaseUrl();
      const response = await fetch(`${apiBaseUrl}/api/auth/token/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          refresh: refreshToken,
        }),
      });

      if (!response.ok) {
        console.error("Failed to refresh token:", response.statusText);
        return false;
      }

      const data = await response.json();
      
      // Update the auth token in localStorage
      if (data.access) {
        localStorage.setItem('authToken', data.access);
        console.log("Token refreshed successfully");
        return true;
      }
      
      return false;
    } catch (error) {
      console.error("Error refreshing token:", error);
      return false;
    }
  };

  useEffect(() => {
    // Only run on the client side
    if (typeof window === 'undefined') return;
    
    // Set up a timer to refresh the token periodically (e.g., every 15 minutes)
    const tokenRefreshInterval = 15 * 60 * 1000; // 15 minutes
    
    // Do an initial token refresh
    refreshToken();
    
    // Set up the interval
    const intervalId = setInterval(refreshToken, tokenRefreshInterval);
    setInitialized(true);
    
    // Clean up on unmount
    return () => {
      clearInterval(intervalId);
    };
  }, []);

  // This component doesn't render anything visible
  return null;
}
