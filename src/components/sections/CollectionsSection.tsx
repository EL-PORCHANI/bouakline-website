import { Link } from "react-router-dom";
import { collections } from "@/data/collections";
import { LuxuryDivider } from "@/components/shared/LuxuryDivider";

const CollectionsSection = () => {
  return (
    <section id="collections" className="relative isolate overflow-hidden py-24 md:py-32 bg-background">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 luxury-pattern-grid opacity-[0.35]" />
        <div className="absolute inset-0 opacity-[0.35] bg-[radial-gradient(circle_at_top,rgba(212,170,60,0.2),transparent_60%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-sm tracking-luxury text-gold-rich font-sans uppercase mb-4">Nos Collections</p>
          <LuxuryDivider className="mx-auto mb-6 max-w-md" />
          <h2 className="font-elegant text-5xl md:text-6xl font-light text-foreground mb-6">
            L'Élégance Intemporelle
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {collections.map((collection, i) => (
            <Link
              key={collection.slug}
              to={`/collection/${collection.slug}`}
              className="group relative aspect-square overflow-hidden rounded-md border border-gold-rich/15 bg-card shadow-[0_10px_35px_rgba(0,0,0,0.35)] transition-all duration-700 hover:-translate-y-1 hover:border-gold-rich/45 hover:shadow-[0_16px_45px_rgba(184,134,11,0.22)]"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="theme-image-dark absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              {collection.lightImage ? (
                <img
                  src={collection.lightImage}
                  alt={collection.name}
                  className="theme-image-light absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-t from-background/92 via-background/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="text-xs tracking-luxury text-gold-rich/90 font-sans uppercase mb-2">
                  {collection.subtitle}
                </p>
                <h3 className="font-elegant text-3xl text-foreground drop-shadow-sm">{collection.name}</h3>
                <p className="text-sm text-gold-rich/80 mt-2 font-serif-body">
                  {collection.items.length} pièces
                </p>
              </div>
              <div className="absolute inset-0 border border-transparent group-hover:border-gold-rich/35 transition-colors duration-500" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
