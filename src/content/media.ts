export type Video = {
  id: string;
  youtube: string;
  title: string;
  channel: string;
  published: string;
  note: string;
  views?: string;
  featured?: boolean;
};

/**
 * Every video below is trade coverage of SKPE made by someone else —
 * exhibition channels and regional business television. The card names the
 * channel that made it and links back to the original upload.
 */
export const videos: Video[] = [
  {
    id: "hybiztv-2022",
    youtube: "_a-vyjWBnjQ",
    title: "Poultry drinkers, feeders and egg tray manufacturing",
    channel: "HYBIZTV HD",
    published: "November 2022",
    views: "5,079 views",
    note: "A walk through the drinker, feeder and egg tray lines, filmed at the factory.",
    featured: true,
  },
  {
    id: "h5tv-2024",
    youtube: "YmHxRR50zqg",
    title: "16th Poultry India Exhibition, Hitex",
    channel: "H5tv",
    published: "December 2024",
    views: "469 views",
    note: "Coverage from the SKPE stand at the 16th Poultry India exhibition in Hyderabad.",
  },
  {
    id: "hybiztv-2012",
    youtube: "SCDQzu80jik",
    title: "Santosh Kumar, Partner — Poultry India 2012",
    channel: "HYBIZTV HD",
    published: "December 2012",
    views: "2,433 views",
    note: "The earliest surviving footage of the company at a national exhibition.",
  },
  {
    id: "ipema-nepal",
    youtube: "b1KIKS3bd6E",
    title: "Innovative poultry equipment — IPEMA Nepal–India Expo",
    channel: "Hybiz tv",
    published: "IPEMA expo",
    note: "Coverage from the IPEMA Nepal–India expo, where SKPE exhibits alongside other Indian manufacturers.",
  },
  {
    id: "poultry-india-17",
    youtube: "lwbY56-gI-A",
    title: "17th Poultry India exhibition at Hitex",
    channel: "Trade coverage",
    published: "17th edition",
    note: "Exhibition-floor coverage including the SKPE range.",
  },
];

export const instagram = {
  handle: "@saikrishna_poultryequipments",
  url: "https://www.instagram.com/saikrishna_poultryequipments/",
  followers: "5,200+",
  note: "Reels from the factory floor and from EC installations, posted by the company itself.",
};

export type Reel = {
  id: string;
  /** Instagram shortcode — the "code" part of instagram.com/reel/<code>/ */
  code: string;
  title: string;
  published: string;
  poster: string;
  note: string;
};

/**
 * Public reels from the company's own Instagram account, embedded from
 * instagram.com. Poster frames are the reels' own cover images.
 */
export const reels: Reel[] = [
  {
    id: "factory-floor",
    code: "DV3YsUWibYg",
    title: "Inside the factory",
    published: "March 2026",
    poster: "/reels/DV3YsUWibYg.jpg",
    note: "Quality, hygiene and efficiency on the line — and how the range is kept in steady supply for farms.",
  },
  {
    id: "four-ec-sheds",
    code: "DYrdfBRJx4B",
    title: "Four EC sheds, one village",
    published: "May 2026",
    poster: "/reels/DYrdfBRJx4B.jpg",
    note: "Walked through a four-shed EC installation at Chegunta, Mahbubnagar — feeders, cooling and full farm fit-out.",
  },
  {
    id: "ec-farm-complete",
    code: "DbdgU7YJ_RM",
    title: "Everything an EC farm needs",
    published: "July 2026",
    poster: "/reels/DbdgU7YJ_RM.jpg",
    note: "Feeding, watering, climate control, cooling pads, ventilation, cages and infrastructure in one supply.",
  },
  {
    id: "customers",
    code: "Da293KxpFJu",
    title: "The people who buy from us",
    published: "July 2026",
    poster: "/reels/Da293KxpFJu.jpg",
    note: "Installations, returning customers and farm feedback, collected from the farms we supply.",
  },
  {
    id: "full-range",
    code: "DVlVXR1kZml",
    title: "The full range, in one place",
    published: "March 2026",
    poster: "/reels/DVlVXR1kZml.jpg",
    note: "From drinking and feeding systems to ventilation, cooling and housing — the range on the floor.",
  },
  {
    id: "range-end-to-end",
    code: "DSDE0uQEpDs",
    title: "Complete setups, not parts",
    published: "December 2025",
    poster: "/reels/DSDE0uQEpDs.jpg",
    note: "Turbo chick feeders, automatic feeding and drinking systems, vaccinators and the supporting range.",
  },
];

export function instagramReel(code: string) {
  return `https://www.instagram.com/reel/${code}/`;
}

export function instagramEmbed(code: string) {
  return `https://www.instagram.com/reel/${code}/embed/`;
}

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeWatch(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
