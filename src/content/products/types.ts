export type ProductCategory =
  | "drinking"
  | "feeding"
  | "climate"
  | "transport"
  | "brooding"
  | "other"
  | "ec";

export type Spec = { label: string; value: string };

export type Product = {
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  tagline: string;
  intro: string[];
  specs: Spec[];
  features: string[];
  applications: string[];
};

export const categoryMeta: Record<
  ProductCategory,
  { label: string; short: string; blurb: string }
> = {
  drinking: {
    label: "Drinking",
    short: "Drinking",
    blurb: "Jar drinkers, bell drinkers and complete nipple lines.",
  },
  feeding: {
    label: "Feeding",
    short: "Feeding",
    blurb: "Pan feeders and trays that carry a flock from day-old to market weight.",
  },
  climate: {
    label: "Climate Control",
    short: "Climate",
    blurb: "Fans, pads, foggers and sprinklers for sheds that run hot.",
  },
  transport: {
    label: "Transport",
    short: "Transport",
    blurb: "Egg trays and crates built to survive a loaded truck.",
  },
  brooding: {
    label: "Brooding",
    short: "Brooding",
    blurb: "Heat for the first fourteen days, when the flock is most fragile.",
  },
  other: {
    label: "Farm Essentials",
    short: "Essentials",
    blurb: "Vaccination, beak trimming and shed sanitisation.",
  },
  ec: {
    label: "EC Farm Systems",
    short: "EC Farm",
    blurb: "The installed systems that make an environment-controlled shed work.",
  },
};

export const categoryOrder: ProductCategory[] = [
  "drinking",
  "feeding",
  "climate",
  "transport",
  "brooding",
  "other",
  "ec",
];
