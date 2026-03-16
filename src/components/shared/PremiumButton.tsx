import * as React from "react";

import { cn } from "@/lib/utils";

type PremiumButtonVariant = "solid" | "outline";
type PremiumButtonSize = "sm" | "md" | "lg";

export interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: PremiumButtonVariant;
  size?: PremiumButtonSize;
  className?: string;
}

const variantClasses: Record<PremiumButtonVariant, string> = {
  solid: "bg-gold-rich text-noir hover:bg-gold-rich/90",
  outline: "border border-gold-rich bg-transparent text-gold-rich hover:bg-gold-rich hover:text-noir",
};

const sizeClasses: Record<PremiumButtonSize, string> = {
  sm: "px-6 py-2 text-xs",
  md: "px-10 py-4 text-sm",
  lg: "px-12 py-5 text-base",
};

const baseClasses =
  "inline-flex items-center justify-center rounded-md font-sans tracking-ultra uppercase transition-all duration-700 ease-out hover:-translate-y-[2px] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-rich focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 disabled:hover:translate-y-0 disabled:hover:shadow-none";

export const PremiumButton = React.forwardRef<HTMLButtonElement, PremiumButtonProps>(
  ({ children, variant = "solid", size = "md", className, type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(baseClasses, variantClasses[variant], sizeClasses[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  },
);

PremiumButton.displayName = "PremiumButton";
