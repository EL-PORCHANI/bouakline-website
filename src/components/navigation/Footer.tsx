import BrandLogo from "@/components/shared/BrandLogo";
import { LuxuryDivider } from "@/components/shared/LuxuryDivider";

const Footer = () => {
  return (
    <footer className="relative isolate overflow-hidden py-12 bg-background border-t border-border">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 luxury-pattern-pinstripe opacity-[0.35]" />
        <div className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(circle_at_center,rgba(212,170,60,0.18),transparent_62%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <LuxuryDivider className="mb-8 mx-auto max-w-xl" />

        <div className="flex flex-col items-center text-center">
          <div className="mb-6">
            <BrandLogo imageClassName="h-28 md:h-32 w-auto object-contain" />
          </div>

          <p className="mb-3 font-display text-xs md:text-sm uppercase tracking-ultra text-gold-rich/90">
            Haute Joaillerie - Tunis
          </p>

          <p className="font-display text-sm md:text-base tracking-wide text-foreground/75">
            © {new Date().getFullYear()} <span className="text-gold-rich">Joaillerie Bouakline</span> - Haute
            Joaillerie, Tunis
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
