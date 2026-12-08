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
 * Every video below is third-party trade coverage of SKPE.
 * SKPE does not operate an official YouTube channel, and the site says so.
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

export function youtubeThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function youtubeWatch(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}
