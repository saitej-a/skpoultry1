export type Leader = {
  name: string;
  role: string;
  credential?: string;
  image?: string;
  bio: string;
};

export const leadership: Leader[] = [
  {
    name: "Mr. Srikanth M",
    role: "Managing Partner & CEO",
    credential: "Treasurer, IPEMA",
    image: "/images/team-srikanth.jpg",
    bio: "Co-founded SKPE in 1994 and has led it since. Represents the company in the Indian Poultry Equipment Manufacturers' Association, where he serves as Treasurer — which is where most of what we know about how other markets build equipment comes from.",
  },
  {
    name: "Mr. Naveen Kumar",
    role: "Managing Partner & Operations Head",
    image: "/images/team-naveen.jpg",
    bio: "Runs the day-to-day: production quality, supply chain and customer relationships. If an order is late, this is the desk it is late on — and the reason it rarely is.",
  },
  {
    name: "M. Santhosh Kumar",
    role: "Managing Partner & Sales Director",
    image: "/images/team-santhosh.jpg",
    bio: "Built the dealer and distribution network across Telangana, Andhra Pradesh and beyond, and still spends most of the month on the road between farms.",
  },
  {
    name: "M. Sairam",
    role: "Director — Operations",
    credential: "MBA, Symbiosis",
    image: "/images/team-sairam.jpg",
    bio: "Brings formal operations management to a business that grew up on the shop floor. Focused on production planning, process discipline and the EC project schedule.",
  },
  {
    name: "M. Sarayu",
    role: "Management Associate",
    credential: "Master's, Singapore Management University",
    image: "/images/team-sarayu.jpg",
    bio: "Works across marketing, systems and new product planning — the bridge between how the company has always done things and how it needs to scale.",
  },
];

export const principles = [
  {
    index: "01",
    title: "We mould it ourselves",
    body: "Two factories, our own tooling, our own moulds. When a part fails we do not blame a supplier — we open the tool and change the part. That is the whole argument for buying from a manufacturer rather than a trader.",
  },
  {
    index: "02",
    title: "It has to survive the shed",
    body: "Indian poultry houses run hot, wet and crowded, and equipment is washed with chemicals between flocks. Every material choice is made against that, not against a showroom. UV-stabilised polymer, stainless where it touches water, brass where it meets flame.",
  },
  {
    index: "03",
    title: "The system is the product",
    body: "A drinker is a drinker. A drinker line that holds pressure from the first nipple to the last, in a shed that is ventilated to a set point, is a different business. We sell the second thing, and we install it ourselves.",
  },
];

export const competencies = [
  {
    title: "Manufacturing",
    body: "Injection moulding at Kondapur and Karimnagar, with in-house tooling so a design change does not wait on an outside vendor.",
    points: [
      "Injection moulding on both sites",
      "In-house mould and tool maintenance",
      "Dimensional checks on every batch",
      "35 product lines under one roof",
    ],
  },
  {
    title: "Quality control",
    body: "Raw material in, finished goods out, with inspection at each stage rather than one final check.",
    points: [
      "Multi-stage production checks",
      "Bird-safe, non-toxic material grades",
      "Dimensional accuracy verified per batch",
      "Designs built for wash-down hygiene",
    ],
  },
  {
    title: "Installation",
    body: "Complete EC systems designed, supplied and installed by our own crews — not subcontracted to a third party.",
    points: [
      "In-house EC installation teams",
      "System design against the shed plan",
      "Commissioning and set-point handover",
      "After-sales service on installed systems",
    ],
  },
  {
    title: "Distribution",
    body: "Factory-direct supply to dealers and farms across Telangana, Andhra Pradesh and neighbouring states, from three sites.",
    points: [
      "Dealers across Telangana and Andhra Pradesh",
      "Factory-direct pricing",
      "Nagole depot for Hyderabad counter sales",
      "Spare parts held across the range",
    ],
  },
];

export type Testimonial = {
  name: string;
  location: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Ramesh Kumar",
    location: "Nizamabad",
    quote:
      "We have been using their drinkers and feeders for more than ten years. The plastic holds up to washing between flocks, and when a part does go they send it without an argument.",
  },
  {
    name: "Nacharaju Raghavendra Rao",
    location: "Hyderabad",
    quote:
      "Good quality plastic products at a fair price. I have bought twice now and both times the delivery came when they said it would.",
  },
  {
    name: "Sri Vijayalakshmi",
    location: "Telangana",
    quote:
      "One place for all the poultry equipment we need. The staff know the products properly, which is not true everywhere.",
  },
  {
    name: "Laxman Reguri",
    location: "Karimnagar",
    quote:
      "Best quality for a reasonable price, and made here in Karimnagar — which means a replacement is a short drive away, not a week.",
  },
  {
    name: "Srinivas",
    location: "Telangana",
    quote:
      "Good products and excellent service. They came out to the farm when we had a problem with the line instead of sending instructions over the phone.",
  },
  {
    name: "Venkat Prasad",
    location: "Warangal",
    quote:
      "Factory-direct pricing makes a real difference at our scale, and the delivery was faster than we expected.",
  },
];

export const milestones = [
  {
    year: "1994",
    title: "The first mould",
    body: "Sai Krishna Plastic Industries begins manufacturing poultry equipment in Hyderabad, with a single moulding machine and a short product list.",
  },
  {
    year: "2012",
    title: "Poultry India, first appearance",
    body: "The company exhibits at Poultry India in Hyderabad and is interviewed by trade press as a partner of Sai Krishna Plastic Industries.",
  },
  {
    year: "2022",
    title: "National trade coverage",
    body: "HYBIZTV HD films the drinker, feeder and egg tray lines at the factory for a national business audience — the most-watched coverage of the company to date.",
  },
  {
    year: "2024",
    title: "16th Poultry India, Hitex",
    body: "Coverage at the 16th Poultry India exhibition, alongside the EC farm systems range.",
  },
  {
    year: "Today",
    title: "Two factories and an EC division",
    body: "Kondapur and Karimnagar manufacturing, a Nagole sales depot, and in-house design and installation of complete environment-controlled farm systems.",
  },
];

export const ecAreas = [
  {
    index: "01",
    title: "Tunnel ventilation",
    body: "A bank of cone fans at one end wall, inlets at the other, pulling air down the length of the house at 2.5–3 m/s over the birds.",
    image: "/images/ec-shed-feeding.jpg",
  },
  {
    index: "02",
    title: "Cooling pad systems",
    body: "Cellulose pads on the inlet wall, wetted from a header pipe and sized against fan capacity at 1 m² per 6,400 m³/hr.",
    image: "/products/cooling-pad-controllers.png",
  },
  {
    index: "03",
    title: "Nipple drinker lines",
    body: "Plumbed, pressure-regulated lines at bird height, winched to the ceiling between flocks.",
    image: "/images/chicks-drinking.jpg",
  },
  {
    index: "04",
    title: "High-pressure fogging",
    body: "Fine mist lines for the hottest weeks, placed to evaporate before the litter takes the water.",
    image: "/products/foggers.png",
  },
  {
    index: "05",
    title: "Automatic feeding",
    body: "Hopper, auger and pan lines delivering measured feed along the length of the shed.",
    image: "/images/ec-shed-feeding.jpg",
  },
  {
    index: "06",
    title: "Environment controllers",
    body: "Temperature, humidity and static pressure held in one loop, with staged fans, inlets, heat and cooling.",
    image: "/products/environmental-control-systems.png",
  },
];

export const ecProcess = [
  {
    step: "Design",
    title: "Sized against your shed",
    body: "Fan count from the house cross-section, pad area from fan capacity, drinker and feeder counts from bird numbers at market weight. You get a schedule, not a catalogue page.",
  },
  {
    step: "Supply",
    title: "Made in our own factories",
    body: "Fans, pads, lines, controllers and panels come from our own production and our workshop. Nothing is drop-shipped from a third party and passed off as ours.",
  },
  {
    step: "Install",
    title: "Our crews, on your site",
    body: "Installation is done by our own teams, then commissioned against the set points and handed over with the schedule. After-sales support runs on the same crew.",
  },
];

export const dealerBenefits = [
  {
    title: "Factory-direct supply",
    body: "Stock moves from our factories to you. No distributor layer, no second margin to absorb.",
  },
  {
    title: "Competitive dealer margins",
    body: "Pricing is set to leave room for the dealer to sell, not just to place the order.",
  },
  {
    title: "Marketing and display support",
    body: "Product displays and printed material for your counter, so the range sells when you are busy.",
  },
  {
    title: "Training on the range",
    body: "Your staff are briefed on the products, including the EC systems, before they sell them.",
  },
  {
    title: "A network across Telangana and Andhra Pradesh",
    body: "You are joining dealers who already cover the two states where our range is best known.",
  },
  {
    title: "Spare parts availability",
    body: "Wide spare-parts coverage across the range, because a dealer is judged on the replacement, not the sale.",
  },
];
