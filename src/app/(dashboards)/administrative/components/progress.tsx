"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  className?: string;
  indicatorClassName?: string;
}

const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ value = 0, className, indicatorClassName, ...props }, ref) => {
    // Ensure value is safe for display
    const safeValue = Math.max(0, Math.min(100, value));
    
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-valuenow={safeValue}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn("relative w-full bg-muted rounded-full overflow-hidden", className)}
        {...props}
      >
        <div
          className={cn(
            "h-2 bg-primary transition-all duration-300",
            indicatorClassName
          )}
          style={{ width: `${safeValue}%` }}
        />
      </div>
    );
  }
);

Progress.displayName = "Progress";

export { Progress };
