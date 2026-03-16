import { cn } from "@/lib/utils";

interface LuxuryDividerProps {
  className?: string;
}

export const LuxuryDivider = ({ className }: LuxuryDividerProps) => {
  return (
    <div className={cn("flex items-center gap-4", className)} aria-hidden>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-gold-rich to-transparent" />
      <span className="text-gold-rich opacity-60">✦</span>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-gold-rich to-transparent" />
    </div>
  );
};
