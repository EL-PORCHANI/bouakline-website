import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import BrandLogo from "@/components/shared/BrandLogo";
import { PremiumButton } from "@/components/shared/PremiumButton";
import ThemeToggle from "@/components/shared/ThemeToggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navigationItems = [
  { label: "Collections", id: "collections" },
  { label: "Pièces Signatures", id: "signatures" },
  { label: "La Maison", id: "maison" },
  { label: "Contact", id: "contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-border bg-background/95 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between gap-6 px-6 py-5">
        <button
          type="button"
          onClick={() => scrollTo("hero")}
          className="flex shrink-0 items-center gap-3"
        >
          <BrandLogo imageClassName="h-[4.5rem] w-auto object-contain md:h-24" />
        </button>

        <div className="hidden items-center gap-8 md:flex">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="font-sans text-sm uppercase tracking-luxury text-foreground/85 transition-colors duration-300 hover:text-gold-rich"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          <PremiumButton
            variant="outline"
            size="sm"
            type="button"
            onClick={() => scrollTo("contact")}
          >
            Réserver
          </PremiumButton>
        </div>

        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="text-foreground md:hidden"
              aria-label="Ouvrir le menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-80">
            <div className="mt-12 flex flex-col gap-6">
              <ThemeToggle className="w-fit" />
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className="text-left text-base uppercase tracking-luxury text-foreground transition-colors hover:text-gold-rich"
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-border pt-4">
                <PremiumButton
                  variant="outline"
                  size="sm"
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="w-fit"
                >
                  Réserver
                </PremiumButton>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};

export default Navbar;
