export type BoutiqueId = "centre-urbain-nord" | "rue-lac-victoria";

export interface Boutique {
  id: BoutiqueId;
  name: string;
  latitude: number;
  longitude: number;
  googleMapsUrl: string;
}

export const boutiques: Boutique[] = [
  {
    id: "centre-urbain-nord",
    name: "Joaillerie Bouakline Centre Urbain Nord",
    latitude: 36.846094341885426,
    longitude: 10.197552942729272,
    googleMapsUrl: "https://www.google.com/maps?q=36.846094341885426,10.197552942729272",
  },
  {
    id: "rue-lac-victoria",
    name: "Joaillerie Bouakline Rue Lac Victoria",
    latitude: 36.83819716017934,
    longitude: 10.239492293663027,
    googleMapsUrl: "https://www.google.com/maps?q=36.83819716017934,10.239492293663027",
  },
];

export const allBoutiqueIds: BoutiqueId[] = boutiques.map((boutique) => boutique.id);

export const boutiqueById: Record<BoutiqueId, Boutique> = boutiques.reduce(
  (acc, boutique) => {
    acc[boutique.id] = boutique;
    return acc;
  },
  {} as Record<BoutiqueId, Boutique>,
);
