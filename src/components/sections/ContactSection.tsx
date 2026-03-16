import { WhatsAppReservationForm } from "@/components/forms/WhatsAppReservationForm";
import { WhatsAppContactForm } from "@/components/forms/WhatsAppContactForm";
import { LuxuryDivider } from "@/components/shared/LuxuryDivider";
import { boutiques } from "@/data/boutiques";

const ContactSection = () => {
  return (
    <section id="contact" className="relative isolate overflow-hidden py-24 md:py-32 bg-card">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 luxury-pattern-diamond opacity-[0.75]" />
        <div className="absolute inset-0 opacity-[0.75] bg-[radial-gradient(circle_at_top,rgba(212,170,60,0.2),transparent_58%)]" />
      </div>

      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm tracking-luxury text-gold-rich font-sans uppercase mb-4">Rendez-vous Privé</p>
          <LuxuryDivider className="mx-auto mb-6 max-w-md" />
          <h2 className="font-elegant text-5xl md:text-6xl font-light text-foreground mb-6">
            Votre Expérience
            <br />
            <span className="text-gold-rich">Exclusivité</span>
          </h2>
          <p className="font-serif-body text-xl text-foreground/85 leading-relaxed mb-12">
            Réservez un rendez-vous privé, ou envoyez-nous un message détaillé. Les deux formulaires
            pré-remplissent automatiquement WhatsApp pour accélérer votre prise en charge.
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="bg-card rounded-lg p-8 border border-gold-rich/20 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
            <h3 className="font-elegant text-2xl text-gold-rich mb-3">Réserver un Rendez-vous</h3>
            <LuxuryDivider className="mb-6 max-w-xs" />
            <WhatsAppReservationForm />
          </div>

          <div className="bg-card rounded-lg p-8 border border-gold-rich/20 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
            <h3 className="font-elegant text-2xl text-gold-rich mb-3">Nous Contacter</h3>
            <LuxuryDivider className="mb-6 max-w-xs" />
            <WhatsAppContactForm />
          </div>
        </div>

        <div className="my-12">
          <LuxuryDivider className="mx-auto max-w-lg" />
        </div>

        {/* Address + maps */}
        <div className="mt-20 pt-10 border-t border-gold-rich/25">
          <p className="text-center text-sm tracking-luxury text-gold-rich/90 font-sans uppercase mb-8">
            Visitez-nous
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {boutiques.map((boutique) => (
              <div key={boutique.id} className="rounded-md border border-gold-rich/25 bg-background/90 backdrop-blur-sm overflow-hidden shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
                <div className="p-4">
                  <p className="font-display text-lg text-foreground">{boutique.name}</p>
                  <p className="text-sm text-foreground/75 mt-1">
                    {boutique.latitude}, {boutique.longitude}
                  </p>
                  <a
                    href={boutique.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-2 text-sm text-gold-rich hover:text-gold-rich/75 transition-colors"
                  >
                    Ouvrir dans Google Maps
                  </a>
                </div>
                <iframe
                  title={`Carte ${boutique.name}`}
                  src={`https://maps.google.com/maps?q=${boutique.latitude},${boutique.longitude}&z=16&output=embed`}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
