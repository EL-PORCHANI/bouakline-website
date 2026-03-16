import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isLight = mounted && resolvedTheme === "light";
  const nextTheme = isLight ? "dark" : "light";
  const label = isLight ? "Sombre" : "Clair";

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={`Activer le mode ${label.toLowerCase()}`}
      className={cn(
        "inline-flex items-center gap-2 rounded-md border border-gold-rich/35 bg-background/75 px-4 py-2 text-xs font-sans uppercase tracking-luxury text-foreground backdrop-blur-sm transition-all duration-300 hover:border-gold-rich hover:text-gold-rich focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-rich focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        className,
      )}
    >
      {isLight ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
      <span>{label}</span>
    </button>
  );
};

export default ThemeToggle;
