import * as React from "react";

import { cn } from "@/lib/utils";

export interface PremiumFormInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const PremiumFormInput = React.forwardRef<
  HTMLInputElement,
  PremiumFormInputProps
>(({ label, id, type = "text", className, ...props }, ref) => {
  const generatedId = React.useId();
  const inputId = id ?? `premium-input-${generatedId}`;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-2 block text-xs font-light uppercase tracking-ultra text-gold-rich"
      >
        {label}
      </label>
      <input
        ref={ref}
        id={inputId}
        type={type}
        className={cn(
          "flex h-10 w-full rounded-md bg-charcoal-light/50 border border-gold-rich/20 px-3 py-2 text-sm text-ivory placeholder-platinum/40 transition-all duration-300 ease-out focus:border-gold-rich focus:outline-none focus:ring-1 focus:ring-gold-rich/30 disabled:cursor-not-allowed disabled:opacity-60",
          className,
        )}
        {...props}
      />
    </div>
  );
});

PremiumFormInput.displayName = "PremiumFormInput";
