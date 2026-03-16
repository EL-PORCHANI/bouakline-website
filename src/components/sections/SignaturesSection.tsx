import { useState } from "react";
import circleCollectionImg from "@/assets/Pieces_signatures/circle_collection.png";
import lightCircleCollectionImg from "@/assets/Pieces_signatures/light-circle_collection.png";
import signatureFlowerSetImg from "@/assets/Pieces_signatures/flower_collection.png";
import lightSignatureFlowerSetImg from "@/assets/Pieces_signatures/light-flower_collection.png";
import solarBloomImg from "@/assets/Pieces_signatures/solar_bloom.png";
import lightSolarBloomImg from "@/assets/Pieces_signatures/light-solar_bloom.png";
import { collections } from "@/data/collections";
import { WhatsAppItemReservationForm } from "@/components/forms/WhatsAppItemReservationForm";
import { LuxuryDivider } from "@/components/shared/LuxuryDivider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const signatureIds = [
  { slug: "colliers", itemId: "c4" },
  { slug: "boucles-d-oreilles", itemId: "bo3" },
];

const collectionSignatures = signatureIds
  .map(({ slug, itemId }) => {
    const collection = collections.find((entry) => entry.slug === slug);
    const item = collection?.items.find((entry) => entry.id === itemId);

    if (!collection || !item) {
      return null;
    }

    return {
      name: item.name,
      description: item.description,
      darkImage: item.image,
    };
  })
  .filter(
    (piece): piece is { name: string; description: string; darkImage: string } =>
      piece !== null,
  );

const signatures = [
  {
    name: "Parure Fleur Signature",
    description:
      "Une composition florale réunissant la bague Fleur de Jasmin, le collier Fleur de Carthage et les boucles Fleur du Sahel dans une même parure précieuse.",
    darkImage: signatureFlowerSetImg,
    lightImage: lightSignatureFlowerSetImg,
  },
  ...collectionSignatures.map((piece, index) =>
    index === 0
      ? {
          ...piece,
          darkImage: circleCollectionImg,
          lightImage: lightCircleCollectionImg,
        }
      : index === 1
        ? {
            ...piece,
            darkImage: solarBloomImg,
            lightImage: lightSolarBloomImg,
          }
        : piece,
  ),
];

interface SignatureReservationDialogProps {
  itemName: string;
}

const SignatureReservationDialog = ({
  itemName,
}: SignatureReservationDialogProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button
          type="button"
          className="inline-block border border-gold-rich px-8 py-3 text-sm tracking-luxury text-gold-rich font-sans uppercase hover:bg-gold-rich hover:text-noir transition-all duration-500"
        >
          Réserver cette pièce
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Réserver cette pièce</DialogTitle>
        </DialogHeader>
        <WhatsAppItemReservationForm
          itemName={itemName}
          collectionName="Pièces Signatures"
          onSuccess={() => setOpen(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

const SignaturesSection = () => {
  return (
    <section
      id="signatures"
      className="relative isolate overflow-hidden py-24 md:py-32 bg-card"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 luxury-pattern-filigree opacity-[0.75]" />
        <div className="absolute inset-0 opacity-[0.75] bg-[radial-gradient(circle_at_18%_20%,rgba(212,170,60,0.22),transparent_44%),radial-gradient(circle_at_85%_80%,rgba(212,170,60,0.14),transparent_48%)]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <p className="text-sm tracking-luxury text-gold-rich font-sans uppercase mb-4">
            Pièces Signatures
          </p>
          <LuxuryDivider className="mx-auto mb-6 max-w-md" />
          <h2 className="font-elegant text-5xl md:text-6xl font-light text-foreground mb-6">
            Créations d'Exception
          </h2>
        </div>

        <div className="space-y-24 max-w-6xl mx-auto">
          {signatures.map((piece, i) => (
            <div
              key={piece.name}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-12 md:gap-20 rounded-md border border-gold-rich/20 bg-background/20 p-4 md:p-6 backdrop-blur-[1px]`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative overflow-hidden aspect-[4/5] rounded-md border border-gold-rich/25 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                  <img
                    src={piece.darkImage}
                    alt={piece.name}
                    className="theme-image-dark absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  {piece.lightImage ? (
                    <img
                      src={piece.lightImage}
                      alt={piece.name}
                      className="theme-image-light absolute inset-0 h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                  ) : null}
                  <div className="absolute inset-0 border border-gold-rich/20" />
                </div>
              </div>

              <div className="w-full md:w-1/2 text-center md:text-left">
                <LuxuryDivider className="md:mx-0 mb-6 max-w-64" />
                <h3 className="font-elegant text-4xl md:text-5xl text-foreground mb-4">
                  <span className="text-gold-rich">{piece.name}</span>
                </h3>
                <p className="font-serif-body text-xl text-foreground/85 leading-relaxed mb-8">
                  {piece.description}
                </p>
                <SignatureReservationDialog itemName={piece.name} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SignaturesSection;
