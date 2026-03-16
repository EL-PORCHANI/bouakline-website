import braceletsCollectionImg from "@/assets/collection/bracelets.png";
import earringsCollectionImg from "@/assets/collection/earnings.png";
import lightBraceletsCollectionImg from "@/assets/collection/light-bracelets.png";
import lightEarringsCollectionImg from "@/assets/collection/light-earnings.png";
import lightNecklacesCollectionImg from "@/assets/collection/light-necklaces.png";
import lightRingsCollectionImg from "@/assets/collection/light-rings.png";
import necklacesCollectionImg from "@/assets/collection/necklaces.png";
import ringsCollectionImg from "@/assets/collection/rings.png";
import bracelet1Img from "@/assets/photos/bracelet_1.png";
import bracelet2Img from "@/assets/photos/bracelet_2.png";
import bracelet3Img from "@/assets/photos/bracelet_3.png";
import bracelet4Img from "@/assets/photos/bracelet_4.png";
import earring1Img from "@/assets/photos/earning_1.png";
import earring2Img from "@/assets/photos/earning_2.png";
import earringFlowerImg from "@/assets/photos/earning_flower.png";
import necklace1Img from "@/assets/photos/necklace_1.png";
import necklace2Img from "@/assets/photos/necklace_2.png";
import necklace3Img from "@/assets/photos/necklace_3.png";
import necklaceFlowerImg from "@/assets/photos/necklace_flower.png";
import ring1Img from "@/assets/photos/ring_1.png";
import ring2Img from "@/assets/photos/ring_2.png";
import ring3Img from "@/assets/photos/ring_3.png";
import ring4Img from "@/assets/photos/ring_4.png";
import ring5Img from "@/assets/photos/ring_5.png";
import ringFlowerImg from "@/assets/photos/ring_flower.png";
import { allBoutiqueIds, type BoutiqueId } from "@/data/boutiques";

export interface JewelryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  boutiques?: BoutiqueId[];
}

export interface Collection {
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  lightImage?: string;
  description: string;
  items: JewelryItem[];
}

const rawCollections: Collection[] = [
  {
    slug: "bagues",
    name: "Bagues",
    subtitle: "L'éclat éternel",
    image: ringsCollectionImg,
    lightImage: lightRingsCollectionImg,
    description:
      "Chaque bague Bouakline est une promesse d'éternité, façonnée dans l'or le plus pur et sertie de pierres d'exception.",
    items: [
      {
        id: "b1",
        name: "Étoile de Tunis",
        description:
          "Bague en or 18 carats sertie de diamants, inspirée de l'architecture tunisienne.",
        image: ring1Img,
      },
      {
        id: "b2",
        name: "Solstice Doré",
        description:
          "Alliance en or jaune ciselée à la main avec motifs géométriques.",
        image: ring2Img,
      },
      {
        id: "b3",
        name: "Rose du Sahel",
        description:
          "Bague cocktail ornée d'un saphir rose entouré de diamants.",
        image: ring3Img,
      },
      {
        id: "b4",
        name: "Arabesque Royale",
        description:
          "Bague en or blanc avec gravures inspirées de l'art islamique.",
        image: ring4Img,
      },
      {
        id: "b5",
        name: "Lumière d'Or",
        description:
          "Solitaire en or 18 carats avec diamant taille brillant.",
        image: ring5Img,
      },
      {
        id: "b6",
        name: "Fleur de Jasmin",
        description:
          "Bague florale en or jaune sertie de diamants, pensée comme une pièce signature de la maison.",
        image: ringFlowerImg,
      },
    ],
  },
  {
    slug: "colliers",
    name: "Colliers",
    subtitle: "Grâce infinie",
    image: necklacesCollectionImg,
    lightImage: lightNecklacesCollectionImg,
    description:
      "Nos colliers capturent la lumière méditerranéenne et habillent le décolleté d'une grâce intemporelle.",
    items: [
      {
        id: "c1",
        name: "Collier Médina",
        description:
          "Pendentif en or ciselé à la main, hommage aux artisans de la Médina.",
        image: necklace1Img,
      },
      {
        id: "c2",
        name: "Cascade d'Or",
        description:
          "Collier multi-rangs en or jaune avec perles de culture.",
        image: necklace2Img,
      },
      {
        id: "c3",
        name: "Croissant de Lune",
        description:
          "Pendentif en or blanc avec diamants en forme de croissant.",
        image: necklace3Img,
      },
      {
        id: "c4",
        name: "Fleur de Carthage",
        description:
          "Collier en or jaune et diamants formant un motif floral, conçu pour illuminer le port de tête.",
        image: necklaceFlowerImg,
      },
    ],
  },
  {
    slug: "bracelets",
    name: "Bracelets",
    subtitle: "L'art du poignet",
    image: braceletsCollectionImg,
    lightImage: lightBraceletsCollectionImg,
    description:
      "Chaque bracelet Bouakline enlace le poignet avec raffinement, mêlant savoir-faire ancestral et design contemporain.",
    items: [
      {
        id: "br1",
        name: "Jonc Impérial",
        description:
          "Jonc en or massif avec finition satinée et fermoir serti.",
        image: bracelet1Img,
      },
      {
        id: "br2",
        name: "Chaîne Dorée",
        description:
          "Bracelet chaîne en or jaune avec maillons ciselés à la main.",
        image: bracelet2Img,
      },
      {
        id: "br3",
        name: "Manchette Sultane",
        description:
          "Manchette large en or avec motifs arabesques gravés.",
        image: bracelet3Img,
      },
      {
        id: "br4",
        name: "Fil de Soie",
        description:
          "Bracelet délicat en or rose avec diamant central.",
        image: bracelet4Img,
      },
    ],
  },
  {
    slug: "boucles-d-oreilles",
    name: "Boucles d'Oreilles",
    subtitle: "Lumière captivée",
    image: earringsCollectionImg,
    lightImage: lightEarringsCollectionImg,
    description:
      "Nos boucles d'oreilles captent et reflètent la lumière, encadrant le visage d'un éclat précieux.",
    items: [
      {
        id: "bo1",
        name: "Lumière du Sahel",
        description:
          "Boucles en or et pierres précieuses, reflet de la lumière méditerranéenne.",
        image: earring1Img,
      },
      {
        id: "bo2",
        name: "Gouttes de Miel",
        description:
          "Pendants d'oreilles en or jaune avec citrine taille goutte.",
        image: earring2Img,
      },
      {
        id: "bo3",
        name: "Fleur du Sahel",
        description:
          "Boucles d'oreilles florales en or jaune et diamants, créées pour accompagner les pièces signatures de la collection.",
        image: earringFlowerImg,
      },
    ],
  },
];

export const collections: Collection[] = rawCollections.map((collection) => ({
  ...collection,
  items: collection.items.map((item) => ({
    ...item,
    boutiques:
      item.boutiques && item.boutiques.length > 0
        ? item.boutiques
        : [...allBoutiqueIds],
  })),
}));

export const getCollectionBySlug = (slug: string) =>
  collections.find((c) => c.slug === slug);
