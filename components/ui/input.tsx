import * as React from "react";

import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "h-11 w-full rounded-full border border-charcoal-light/50 bg-white px-4 py-2 text-sm text-charcoal shadow-sm placeholder:text-charcoal-light/60 focus:outline-none focus:ring-2 focus:ring-gold",
        className,
      )}
      {...props}
    />
  );
}

