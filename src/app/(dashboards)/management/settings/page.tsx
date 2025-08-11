"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  
  // Redirect to the general settings page
  useEffect(() => {
    router.push("/management/settings/general");
  }, [router]);

  return null; // No UI needed as we're redirecting
}
