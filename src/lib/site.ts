export const site = {
  name: "Sai Krishna Poultry Equipments",
  short: "SKPE",
  legal: "Sai Krishna Plastic Industries",
  founded: 1994,
  years: "30+",
  tagline: "Poultry equipment, manufactured — not resold.",
  description:
    "Sai Krishna Poultry Equipments has manufactured plastic poultry equipment in Telangana since 1994 — drinkers, feeders, brooders, transport crates and complete environment-controlled farm systems.",
  email: "info@saikrishnapoultry.com",
  emailHref: "mailto:info@saikrishnapoultry.com",
  hours: "Monday – Saturday, 9:00 – 21:00",
  hoursNote: "Sunday closed",
  whatsappNumber: "919246659508",
  ecSpecialist: "9121203288",
  phones: [
    { label: "Head office & factory", number: "9246659508" },
    { label: "Kondapur works", number: "8897911508" },
    { label: "Karimnagar factory", number: "9440406200" },
    { label: "Karimnagar works", number: "9849059508" },
  ],
  social: {
    instagram: "https://www.instagram.com/saikrishna_poultryequipments/",
    facebook: "https://www.facebook.com/saikrishnapoultryequipments",
    linkedin: "https://www.linkedin.com/company/sai-krishna-plastic-1994",
  },
};

export const stats = [
  { value: "30+", label: "Years manufacturing", note: "Since 1994" },
  { value: "35", label: "Products in range", note: "Across 7 categories" },
  { value: "3", label: "Sites", note: "2 factories, 1 depot" },
  { value: "1,000+", label: "Farm clients", note: "Across 3 states" },
];

export type Location = {
  id: string;
  name: string;
  kind: string;
  address: string[];
  phones: string[];
  maps: string;
  note?: string;
};

export const locations: Location[] = [
  {
    id: "kondapur",
    name: "Kondapur",
    kind: "Head office & factory",
    address: [
      "Plot 35/A, 36/B, 39/B, 40/A",
      "Industrial Park, Kondapur Village",
      "Medak District – 502 336, Telangana",
    ],
    phones: ["9246659508", "8897911508"],
    maps: "https://www.google.com/maps/search/?api=1&query=Industrial+Park+Kondapur+Village+Medak+Telangana+502336",
    note: "Injection moulding, tooling and dispatch.",
  },
  {
    id: "karimnagar",
    name: "Karimnagar",
    kind: "Second factory",
    address: ["Behind Petrol Bunk", "Padmanagar", "Karimnagar – 505 002, Telangana"],
    phones: ["9440406200", "9849059508"],
    maps: "https://www.google.com/maps/search/?api=1&query=Padmanagar+Karimnagar+505002+Telangana",
    note: "Regional production and dealer supply.",
  },
  {
    id: "nagole",
    name: "Nagole",
    kind: "Sales depot",
    address: ["Plot 16, Road No. 2", "Mamatanagar Colony", "Nagole, Hyderabad – 68"],
    phones: ["9246659508"],
    maps: "https://www.google.com/maps/search/?api=1&query=Mamatanagar+Colony+Nagole+Hyderabad",
    note: "Hyderabad counter sales and same-week delivery.",
  },
];

export function waLink(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/**
 * Certifications are only rendered when a reference is supplied.
 * Add an entry here once the certificate body and number are confirmed.
 */
export const certifications: { label: string; reference: string }[] = [];

export const disputes = {
  spec: "Specifications describe the standard build for this equipment class, drawn from published figures for Indian poultry equipment of the same type. Exact dimensions, material grade and finish are confirmed on the quotation.",
};
