/** Detail copy for the Businesses page, keyed by business name (icons and taglines live in content.tsx). */
export type BusinessDetail = {
  slug: string;
  summary: string;
  offers: string[];
  connects: string[];
  /** optional product brand shown on the visual panel */
  brand?: { name: string; src: string; w: number; h: number };
  /** optional photo/cut-out for the visual panel */
  art?: { src: string; w: number; h: number };
  /** optional business logo, shown as the hero of the visual panel */
  logo?: { src: string; w: number; h: number };
  /** products and brands this company runs (shown in the group structure on the About page) */
  products?: Product[];
};

export type Product = { name: string; kind: string; text?: string; logo?: { src: string; w: number; h: number } };

/** find a company by its URL slug */
export const bySlug = (slug: string) => Object.entries(DETAILS).find(([, d]) => d.slug === slug);

export const DETAILS: Record<string, BusinessDetail> = {
  YetuLabs: {
    slug: "yetulabs",
    summary: "The technology and innovation engine of Yetu Group. YetuLabs builds the software, AI systems and digital platforms that every Yetu business runs on, and creates new technology for Africa and beyond.",
    offers: ["Software and digital platforms", "AI, data and automation", "Secure digital identity with YetuAuth", "Robotics and emerging-tech research"],
    connects: ["YetuFinance", "YetuCommerce", "YetuMobility", "YetuMedia"],
    products: [
      { name: "YetuAuth", kind: "Identity platform", text: "One secure account and sign-in for every Yetu service.", logo: { src: "/brand/yetuauth-mark-3d.svg", w: 700, h: 815 } },
      { name: "YetuLabs Robotics", kind: "Research", text: "Legged robots and automation for inspection, logistics and safety.", logo: { src: "/assets/yetulabs-robot.png", w: 1100, h: 832 } },
    ],
    brand: { name: "YetuAuth", src: "/brand/yetuauth-mark-3d.svg", w: 700, h: 815 },
    art: { src: "/assets/yetulabs-robot.png", w: 1100, h: 832 },
  },
  YetuFinance: {
    slug: "yetufinance",
    summary: "Financial services that make it simpler for people and businesses to pay, save and grow, built to be accessible, affordable and secure.",
    offers: ["One wallet for every Yetu service with YetuPay", "Savings and access to credit", "Merchant and business payments", "Insurance through trusted partners"],
    connects: ["YetuCommerce", "YetuMobility", "YetuProperties", "YetuTravel"],
    brand: { name: "YetuPay", src: "/brand/yetupay-mark-3d.svg", w: 680, h: 540 },
    products: [{ name: "YetuPay", kind: "Wallet & payments", text: "Pay once. Use everywhere. One wallet and checkout across every Yetu service.", logo: { src: "/brand/yetupay-mark-3d.svg", w: 680, h: 540 } }],
  },
  YetuCommerce: {
    slug: "yetucommerce",
    summary: "Retail and e-commerce that connects shoppers with the products they need and gives merchants the tools to sell, deliver and grow online.",
    offers: ["Scan, pay and go shopping with YetuGo", "Online marketplace", "Tools for merchants and sellers", "Fast, tracked delivery"],
    connects: ["YetuFinance", "YetuMobility", "YetuMedia"],
    brand: { name: "YetuGo", src: "/brand/yetugo-mark-3d.svg", w: 720, h: 540 },
    products: [{ name: "YetuGo", kind: "Scan. Pay. Go.", text: "Scan items as you shop, pay on your phone and walk out.", logo: { src: "/brand/yetugo-mark-3d.svg", w: 720, h: 540 } }],
  },
  YetuMobility: {
    slug: "yetumobility",
    summary: "Transport and logistics that move people and goods safely and reliably, from everyday rides to deliveries across the city.",
    offers: ["Ride-hailing with YetuCabs", "Parcel and goods delivery", "Fleet management tools", "Cleaner, electric transport"],
    connects: ["YetuCommerce", "YetuFinance", "YetuTravel"],
    brand: { name: "YetuCabs", src: "/brand/yetucabs-mark-3d.svg", w: 990, h: 750 },
    logo: { src: "/brand/yetumobility-mark-3d.svg", w: 960, h: 700 },
    products: [{ name: "YetuCabs", kind: "Ride-hailing", text: "Safe, reliable rides across the city.", logo: { src: "/brand/yetucabs-mark-3d.svg", w: 990, h: 750 } }],
  },
  YetuProperties: {
    slug: "yetuproperties",
    summary: "Real estate and PropTech that create modern places to live and work, and make finding, renting and managing property easier.",
    offers: ["Homes to rent with YetuHomes", "Residential and commercial projects", "Property management platform", "Smart, sustainable buildings"],
    connects: ["YetuFinance", "YetuLabs", "YetuVentures"],
    brand: { name: "YetuHomes", src: "/brand/yetuhomes-mark-3d.svg", w: 535, h: 535 },
    products: [{ name: "YetuHomes", kind: "Home rentals", text: "Find, rent and live in a home you love. Rent, live, belong.", logo: { src: "/brand/yetuhomes-mark-3d.svg", w: 535, h: 535 } }],
  },
  YetuMedia: {
    slug: "yetumedia",
    summary: "Advertising and media that tell African stories, connect brands with audiences and help businesses across the group reach the people they serve.",
    offers: ["Digital advertising", "Content and creative studio", "Brand campaigns", "Audience insights"],
    connects: ["YetuCommerce", "YetuTravel", "YetuLabs"],
  },
  YetuTravel: {
    slug: "yetutravel",
    summary: "Travel and hospitality that make it easy to explore Africa and the world, with simple booking and trusted partners on every trip.",
    offers: ["Flight and hotel booking", "Tours and local experiences", "Corporate travel", "Hospitality partnerships"],
    connects: ["YetuMobility", "YetuFinance", "YetuMedia"],
  },
  YetuVentures: {
    slug: "yetuventures",
    summary: "The investment arm of Yetu Group. YetuVentures backs bold ideas, builds new businesses and partners with founders creating Africa’s future.",
    offers: ["Early-stage investment", "Building new ventures", "Strategic partnerships", "Support for founders"],
    connects: ["YetuLabs", "YetuProperties", "YetuFinance"],
  },
};
