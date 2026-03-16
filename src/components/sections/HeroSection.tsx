import darkHeroImage from "@/assets/hero-jewelry.jpg";
import lightHeroImage from "@/assets/light-hero-jewelry.jpg";
import { LuxuryDivider } from "@/components/shared/LuxuryDivider";

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex h-screen items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <img
          src={darkHeroImage}
          alt="Joaillerie Bouakline - Haute Joaillerie"
          className="hero-image-dark h-full w-full object-cover"
        />
        <img
          src={lightHeroImage}
          alt="Joaillerie Bouakline - Haute Joaillerie"
          className="hero-image-light absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10 lg:px-16">
        <div className="max-w-3xl text-left">
          <div
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <LuxuryDivider className="mb-8 max-w-xs" />
          </div>

          <h1
            className="mb-6 font-elegant text-6xl font-light tracking-wider text-foreground drop-shadow-lg opacity-0 animate-fade-in md:text-8xl lg:text-9xl"
            style={{ animationDelay: "0.5s" }}
          >
            Joaillerie
            <br />
            <span className="text-gold-rich">Bouakline</span>
          </h1>

          <p
            className="mb-10 font-serif-body text-xl tracking-wide text-foreground/90 opacity-0 animate-fade-in md:text-2xl"
            style={{ animationDelay: "0.8s" }}
          >
            L&apos;art de la haute joaillerie à Tunis
          </p>

          <div
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: "1.1s" }}
          >
            <span className="inline-block motion-safe:animate-cta-pulse">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-block border border-gold-rich px-10 py-4 text-sm font-sans uppercase tracking-luxury text-gold-rich transition-all duration-500 hover:bg-gold-rich hover:text-noir"
              >
                Prendre Rendez-vous
              </button>
            </span>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in"
        style={{ animationDelay: "1.5s" }}
      >
        <div className="relative mx-auto h-16 w-px overflow-hidden bg-gradient-to-b from-gold-rich/70 to-transparent">
          <span className="absolute left-0 top-0 h-4 w-px bg-gold-rich motion-safe:animate-scroll-drift" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
