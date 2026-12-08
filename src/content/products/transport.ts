import type { Product } from "./types";

export const transport: Product[] = [
  {
    slug: "egg-tray",
    name: "Egg Tray",
    category: "transport",
    image: "/products/egg-tray.png",
    tagline: "Thirty eggs, supported at the base, stacked twelve high.",
    intro: [
      "An egg tray that flexes loses eggs. Ours is a rigid 30-egg mould with full bottom support under each cup, so the load passes down the tray rather than through the shell.",
      "They stack into a stable column and nest when empty, which matters when a truck is doing both legs of a run.",
    ],
    specs: [
      { label: "Capacity", value: "30 eggs" },
      { label: "Dimensions", value: "295 × 295 × 45 mm (nominal)" },
      { label: "Weight", value: "160 – 200 g depending on grade" },
      { label: "Material", value: "Polypropylene or PVC" },
      { label: "Stacking", value: "Interlocking, nests when empty" },
      { label: "Cup support", value: "Full bottom-surface support" },
    ],
    features: [
      "Rigid cups hold shape under a full stack",
      "Interlocking feet keep the column square in transit",
      "Nests flat for return journeys",
      "Washable and reusable across many cycles",
    ],
    applications: [
      "Hatchery egg handling",
      "Farm-to-market transport",
      "Breeder and layer collection",
    ],
  },
  {
    slug: "chick-transport-box",
    name: "Chick Transport Box",
    category: "transport",
    image: "/products/chick-transport-box.png",
    tagline: "Four compartments, cross-ventilated, stackable to twelve hundred millimetres.",
    intro: [
      "A day-old chick loses heat fast and suffocates faster. The transport box splits the load into four compartments with ventilation through both the walls and the dividers, so air moves through the whole stack and not just the outer boxes.",
      "Ribs on the floor stop the chicks from splaying, and the whole box nests when the run is over.",
    ],
    specs: [
      { label: "Capacity", value: "100 chicks (4 × 25)" },
      { label: "Dimensions", value: "665 – 670 × 500 × 145 mm" },
      { label: "Weight", value: "1.3 – 1.6 kg per box" },
      { label: "Material", value: "Virgin polypropylene, UV-stabilised" },
      { label: "Ventilation", value: "Cross-flow through walls and partitions" },
      { label: "Stacking", value: "Up to 1,200 mm high (10 boxes)" },
    ],
    features: [
      "Four fixed compartments limit crowding in transit",
      "Vent slots in dividers as well as outer walls",
      "Anti-skid floor ribs protect chick legs",
      "Nests when empty; stacks securely when loaded",
    ],
    applications: [
      "Hatchery-to-farm delivery",
      "Day-old chick holding",
      "Vaccination and grading lines",
    ],
  },
  {
    slug: "bird-transport-box",
    name: "Bird Transport Box",
    category: "transport",
    image: "/products/bird-transport-box.png",
    tagline: "A live-bird crate that survives loading, transit and washing.",
    intro: [
      "Live-bird crates take more abuse than any other plastic item on a farm. This one is a push-fit, self-locking assembly with a perforated floor, so it can be knocked down for return and rebuilt at the other end.",
      "The top door opens wide for loading, and the ribs are aligned so air moves through a full truck stack.",
    ],
    specs: [
      { label: "Dimensions", value: "910 × 560 × 280 mm" },
      { label: "Capacity", value: "12 – 15 broilers at 2 kg" },
      { label: "Weight", value: "~6.5 kg per crate" },
      { label: "Material", value: "Polypropylene / HDPE, UV-stabilised" },
      { label: "Door", value: "Top sliding / large opening" },
      { label: "Assembly", value: "Collapsible push-fit, self-locking" },
      { label: "Floor", value: "Perforated, ribbed for grip" },
    ],
    features: [
      "Knocks down flat, so return trips carry more crates per truck",
      "Self-locking joints with no loose pins to lose",
      "Perforated floor drains wash-down water",
      "Ribs aligned with airflow for stacked transport",
    ],
    applications: [
      "Live-bird market delivery",
      "Processor holding and lairage",
      "Catching and loading crews",
    ],
  },
];
