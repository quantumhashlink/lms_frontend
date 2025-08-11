"use client";

import { LoginForm } from "@/components/shared/login-form";
import { ResendVerificationForm } from "@/app/(auth)/resend-verification/page";
import { useState, useEffect } from "react";
import { useBranding } from "@/providers/branding-provider";
import Image from "next/image";
import { getSubdomain } from "@/lib/subdomain";

// Default logo path
const DEFAULT_LOGO = "/assets/QHL_Logos.png";

export default function LoginPage() {
  const [showResendForm, setShowResendForm] = useState(false);
  const [subdomain, setSubdomain] = useState<string | null>(null);
  const { branding, isLoading } = useBranding();
  
  // Get the current subdomain
  useEffect(() => {
    const currentSubdomain = getSubdomain();
    setSubdomain(currentSubdomain);
  }, []);

  // Apply dynamic CSS variables for components to use
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--brand-primary', branding.primary_color || '#4F46E5');
      document.documentElement.style.setProperty('--brand-secondary', branding.secondary_color || '#9333EA');
    }
  }, [branding.primary_color, branding.secondary_color]);

  // Calculate dynamic styles
  const primaryColor = branding.primary_color || "#4F46E5";
  const secondaryColor = branding.secondary_color || "#9333EA";
  const brandGradient = {
    background: `linear-gradient(135deg, ${primaryColor} 0%, ${secondaryColor} 100%)`,
  };
  
  // Get formatted institute name from subdomain
  const getInstituteName = () => {
    if (!subdomain) return branding.institute_name || "Quantum Hash Link LMS";
    
    return subdomain
      .split('-')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const instituteName = getInstituteName();

  return (
    <div className="flex min-h-screen w-full">
      {/* Left Panel - Branding */}
      <div 
        className="hidden md:flex md:w-1/2 flex-col items-center justify-center relative overflow-hidden"
        style={brandGradient}
      >
        {/* Decorative elements */}
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-0 left-0 w-full h-full bg-grid-white/10"></div>
        </div>
        
        <div className="relative z-10 p-12 text-center max-w-md">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <div className="rounded-2xl bg-white/10 p-4 backdrop-blur-sm shadow-xl">
              <Image 
                src={branding.logo_url || DEFAULT_LOGO}
                alt={instituteName}
                width={160}
                height={160}
                className="object-contain drop-shadow-lg"
              />
            </div>
          </div>
          
          {/* Institute name and tagline */}
          <h2 className="text-4xl font-bold mb-6 text-white drop-shadow-md">
            {instituteName}
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-md mx-auto">
            Welcome to your personalized learning environment
          </p>
          
          {/* Quote */}
          <div className="hidden lg:block mt-16 bg-white/10 p-6 rounded-xl backdrop-blur-sm border border-white/20 shadow-xl">
            <p className="italic text-white/90 text-lg">
              "Education is the passport to the future, for tomorrow belongs to those who prepare for it today."
            </p>
            <p className="mt-3 font-medium text-white/80">— Malcolm X</p>
          </div>
        </div>
      </div>
      
      {/* Right side - Login form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="text-center mb-8">
            {/* Show logo on mobile only (already on left panel for desktop) */}
            <div className="md:hidden flex justify-center mb-6">
              <Image 
                src={branding.logo_url || DEFAULT_LOGO}
                alt={instituteName}
                width={100}
                height={100}
                className="object-contain"
              />
            </div>
            
            <h1 className="text-3xl font-bold mb-2" style={{ color: primaryColor }}>
              Sign In
            </h1>
            <p className="text-gray-600">Access your personalized learning dashboard</p>
          </div>
          
          {/* Login form */}
          <LoginForm />
          
          {/* Resend verification */}
          <div className="mt-8 text-center">
            <button 
              onClick={() => setShowResendForm(!showResendForm)}
              className="text-sm hover:underline font-medium"
              style={{ color: secondaryColor }}
            >
              {showResendForm ? "Hide verification form" : "Didn't receive verification email?"}
            </button>
          </div>

          {showResendForm && (
            <div className="mt-4">
              <ResendVerificationForm />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
