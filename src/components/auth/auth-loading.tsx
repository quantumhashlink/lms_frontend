"use client";

import { Loader2 } from "lucide-react";

/**
 * A simple loading indicator component to show while authentication state is being checked
 */
export default function AuthLoading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[200px]">
      <Loader2 className="h-8 w-8 text-primary animate-spin" />
      <p className="text-sm text-muted-foreground mt-4">Verifying authentication...</p>
    </div>
  );
}
