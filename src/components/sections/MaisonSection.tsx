import boutiqueImg from "@/assets/boutique-interior.jpg";
import { LuxuryDivider } from "@/components/shared/LuxuryDivider";

const MaisonSection = () => {
  return (
    <section id="maison" className="relative isolate overflow-hidden py-24 md:py-32 bg-background">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 luxury-pattern-pinstripe opacity-[0.50]" />
        <div className="absolute inset-0 opacity-[0.50] bg-[linear-gradient(to_bottom,rgba(0,0,0,0.2),transparent_24%,transparent_80%,rgba(0,0,0,0.15))]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
          {/* Image */}
          <div className="w-full md:w-1/2">
            <div className="relative overflow-hidden rounded-md border border-gold-rich/25 shadow-[0_14px_38px_rgba(0,0,0,0.38)]">
              <img
                src={boutiqueImg}
                alt="Boutique Joaillerie Bouakline - Tunis"
                className="w-full h-auto object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 border border-gold-rich/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent" />
            </div>
          </div>

          {/* Text */}
          <div className="w-full md:w-1/2">
            <p className="text-sm tracking-luxury text-gold-rich font-sans uppercase mb-4">La Maison</p>
            <LuxuryDivider className="md:mx-0 mb-6 max-w-sm" />
            <h2 className="font-elegant text-5xl md:text-6xl font-light text-foreground mb-8">
              Un <span className="text-gold-rich">Héritage</span>
              <br />
              <span className="font-serif-body text-foreground">d'Excellence</span>
            </h2>
            <div className="space-y-6 font-serif-body text-xl text-foreground/85 leading-relaxed">
              <p>
                Depuis sa fondation, la Maison Bouakline perpétue l'art de la haute joaillerie avec une
                passion inébranlable pour l'excellence et le savoir-faire artisanal.
              </p>
              <p>
                Chaque création est le fruit d'une rencontre entre des pierres précieuses
                soigneusement sélectionnées et l'expertise de nos maîtres joailliers,
                donnant naissance à des pièces d'une beauté intemporelle.
              </p>
              <p>
                Située au cœur de Tunis, notre boutique vous invite à découvrir un univers
                où le luxe et l'élégance se conjuguent en toute intimité.
              </p>
            </div>
            <LuxuryDivider className="md:mx-0 mt-10 max-w-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MaisonSection;
