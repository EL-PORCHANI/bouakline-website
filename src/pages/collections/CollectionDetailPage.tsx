import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCollectionBySlug } from "@/data/collections";
import Navbar from "@/components/navigation/Navbar";
import Footer from "@/components/navigation/Footer";
import { ArrowLeft } from "lucide-react";
import { WhatsAppItemReservationForm } from "@/components/forms/WhatsAppItemReservationForm";
import { SEO } from "@/components/shared/SEO";
import { boutiqueById } from "@/data/boutiques";
import type { JewelryItem } from "@/data/collections";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ItemReservationDialogProps {
  item: JewelryItem;
  collectionName: string;
}

const ItemReservationDialog = ({ item, collectionName }: ItemReservationDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="block w-full text-center border border-primary bg-background/80 backdrop-blur-sm px-6 py-3 text-sm tracking-luxury text-primary font-sans uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
        >
          Réserver
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Réserver cette pièce</DialogTitle>
        </DialogHeader>
        <WhatsAppItemReservationForm
          itemName={item.name}
          collectionName={collectionName}
          availableBoutiqueIds={item.boutiques}
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

const CollectionDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const collection = getCollectionBySlug(slug || "");

  if (!collection) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <SEO
          title="Page Non Trouvée | Joaillerie Bouakline"
          description="La collection demandée est introuvable. Explorez les collections de Joaillerie Bouakline à Tunis."
        />
        <div className="text-center">
          <h1 className="font-serif text-4xl text-foreground mb-4">Collection introuvable</h1>
          <Link to="/" className="text-primary hover:text-primary/80 transition-colors text-sm tracking-luxury uppercase font-sans">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`Collection ${collection.name} | Joaillerie Bouakline`}
        description={`${collection.description} Découvrez les pièces de la collection ${collection.name} chez Joaillerie Bouakline.`}
      />
      <Navbar />

      {/* Hero banner */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={collection.image}
          alt={collection.name}
          className="theme-image-dark absolute inset-0 h-full w-full object-cover"
        />
        {collection.lightImage ? (
          <img
            src={collection.lightImage}
            alt={collection.name}
            className="theme-image-light absolute inset-0 h-full w-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <Link
            to="/#collections"
            className="inline-flex items-center gap-2 text-xs tracking-luxury text-primary/80 hover:text-primary font-sans uppercase mb-6 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            Toutes les collections
          </Link>
          <p className="text-xs tracking-luxury text-primary font-sans uppercase mb-3">
            {collection.subtitle}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light text-foreground">
            {collection.name}
          </h1>
        </div>
      </section>

      {/* Description */}
      <section className="container mx-auto px-6 py-16 md:py-20 text-center max-w-3xl">
        <div className="luxury-divider mb-8" />
        <p className="font-display text-xl md:text-2xl text-foreground/85 leading-relaxed">
          {collection.description}
        </p>
      </section>

      {/* Items grid */}
      <section className="container mx-auto px-6 pb-24 md:pb-32">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {collection.items.map((item) => (
            <div key={item.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden bg-card mb-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 border border-transparent group-hover:border-primary/20 transition-colors duration-500" />

                {/* Hover CTA */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <ItemReservationDialog item={item} collectionName={collection.name} />
                </div>
              </div>
              <h3 className="font-serif text-2xl text-foreground mb-1">{item.name}</h3>
              <p className="font-display text-base text-foreground/80 leading-relaxed">
                {item.description}
              </p>
              <div className="mt-3">
                <p className="text-xs tracking-luxury uppercase text-primary/80 mb-2">Disponible dans</p>
                <div className="flex flex-col gap-1">
                  {(item.boutiques ?? []).map((boutiqueId) => (
                    <a
                      key={`${item.id}-${boutiqueId}`}
                      href={boutiqueById[boutiqueId].googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-foreground/75 hover:text-primary transition-colors"
                    >
                      {boutiqueById[boutiqueId].name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CollectionDetailPage;
