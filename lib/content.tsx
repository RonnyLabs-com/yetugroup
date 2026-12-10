import type { ReactNode } from "react";

type Item = { icon: ReactNode };

export const BUSINESSES: ({ name: string; tag: string } & Item)[] = [
  { name: "YetuLabs", tag: "Technology & Innovation", icon: <><rect x="4" y="4" width="16" height="11" rx="1.5" /><path d="M2 19h20l-1.5-4h-17z" /></> },
  { name: "YetuFinance", tag: "Financial Services", icon: <><path d="M4 8h15a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11" /><path d="M15 12h6v4h-6a2 2 0 0 1 0-4z" /></> },
  { name: "YetuCommerce", tag: "Retail & E-commerce", icon: <><path d="M2 3h3l2.6 12.4a1.5 1.5 0 0 0 1.5 1.1h8.6a1.5 1.5 0 0 0 1.5-1.1L21 7H6" /><circle cx="9.5" cy="20.5" r="1.3" /><circle cx="17.5" cy="20.5" r="1.3" /></> },
  { name: "YetuMobility", tag: "Transport & Logistics", icon: <><path d="M3 15v-3l2-5a2 2 0 0 1 2-1.3h9.5a2 2 0 0 1 1.7 1L21 12v3a1 1 0 0 1-1 1h-1.2M3 15a1 1 0 0 0 1 1h1.2M9 16h6" /><circle cx="7" cy="16.5" r="2" /><circle cx="17" cy="16.5" r="2" /><path d="M4 11h17" /></> },
  { name: "YetuProperties", tag: "Real Estate & PropTech", icon: <><path d="M3 11 12 3l9 8" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" /></> },
  { name: "YetuMedia", tag: "Advertising & Media", icon: <><circle cx="12" cy="12" r="9.5" /><path d="M10 8.5v7l5.5-3.5z" /></> },
  { name: "YetuTravel", tag: "Travel & Hospitality", icon: <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" /> },
  { name: "YetuVentures", tag: "Investments & New Ventures", icon: <><path d="m12 2 10 5-10 5L2 7z" /><path d="m2 12 10 5 10-5" /><path d="m2 17 10 5 10-5" /></> },
];

export const IMPACT: ({ title: string; text: string } & Item)[] = [
  { title: "People", text: "Jobs, skills and opportunities", icon: <><circle cx="12" cy="7" r="3" /><path d="M6 21v-2a6 6 0 0 1 12 0v2" /><circle cx="4.5" cy="9" r="2" /><circle cx="19.5" cy="9" r="2" /><path d="M1.5 18v-1a3.5 3.5 0 0 1 4-3.4M22.5 18v-1a3.5 3.5 0 0 0-4-3.4" /></> },
  { title: "Economy", text: "Supporting businesses and local growth", icon: <><rect x="3" y="13" width="4" height="8" /><rect x="10" y="9" width="4" height="12" /><rect x="17" y="3" width="4" height="18" /></> },
  { title: "Africa", text: "A more inclusive and sustainable future", icon: <><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z" /><path d="M2 21c0-3 1.9-5.4 5.1-6C9.5 14.5 12 13 13 12" /></> },
];
