// Client projects, shared by the home page, /portfolio and the case-study pages.
// Everything here is taken from the live sites; the screenshots in public/work were captured from them.
export type Shot = { src: string; width: number; height: number; alt: string };

export type Project = {
  id: string; // also the case-study URL: /portfolio/[id]
  title: string;
  summary: string;
  tags: string[];
  image: string; // desktop screenshot of the live site
  mobileImage: string;
  logo: string;
  url: string;
  // case study
  headline: string;
  industry: string;
  location: string;
  scope: string[];
  stats: { value: string; label: string }[];
  features: { title: string; desc: string }[];
  fullPage: Shot; // the whole phone page, scrollable inside a phone frame
  panels: { title: string; text: string; shots: (Shot & { frame: "phone" | "browser" })[] }[];
};

export const PROJECTS: Project[] = [
  {
    id: "md-parfum",
    title: "M&D Parfum",
    summary: "An online store for a luxury fragrance brand, with a product catalogue, multilingual pages and checkout.",
    tags: ["E-commerce", "Web development"],
    image: "/work/md-desktop.webp",
    mobileImage: "/work/md-mobile.webp",
    logo: "/work/md-logo.webp",
    url: "https://www.m38dparfum.com/",
    headline: "An online perfume store in French, Arabic and English",
    industry: "Luxury fragrance retail",
    location: "Algeria",
    scope: ["Design", "Online store", "Admin area", "Hosting"],
    stats: [
      { value: "3", label: "Languages, switched in one tap" },
      { value: "RTL", label: "Full right-to-left layout in Arabic" },
      { value: "1", label: "Admin area for the shop team" },
    ],
    features: [
      { title: "Three languages", desc: "Every page works in French, Arabic and English. In Arabic the whole layout flips to read right to left." },
      { title: "Catalogue and filters", desc: "Fragrances sorted by women, men and unisex, with search, a price range filter and saved favourites." },
      { title: "Cart and order tracking", desc: "Customers order online and can follow their order afterwards." },
      { title: "Admin area", desc: "The shop team manages the store from its own private admin pages." },
      { title: "WhatsApp and contact form", desc: "Customers reach the boutique the way they already do, from any page." },
      { title: "Built for phones", desc: "A bottom navigation bar on mobile keeps the shop, categories and favourites one thumb away." },
    ],
    fullPage: { src: "/work/md-mobile-full.webp", width: 585, height: 4590, alt: "The full M&D Parfum home page on a phone" },
    panels: [
      {
        title: "Same store, read both ways",
        text: "French and Arabic customers get the same store. Switching language turns the navigation, text and buttons to the right direction.",
        shots: [
          { src: "/work/md-mobile.webp", width: 780, height: 1688, alt: "M&D Parfum home page in French", frame: "phone" },
          { src: "/work/md-ar-mobile.webp", width: 780, height: 1688, alt: "M&D Parfum home page in Arabic, laid out right to left", frame: "phone" },
        ],
      },
      {
        title: "A real boutique, online",
        text: "The about section brings the shop itself onto the site, with the address, phone number and social accounts close to hand.",
        shots: [{ src: "/work/md-about.webp", width: 1440, height: 900, alt: "M&D Parfum about section with a photo of the boutique", frame: "browser" }],
      },
    ],
  },
  {
    id: "king-delivery",
    title: "King Delivery",
    summary: "The Arabic website for a parcel delivery company, with service pages for pickup, packaging and nationwide delivery.",
    tags: ["Web app", "Mobile app"],
    image: "/work/kd-desktop.webp",
    mobileImage: "/work/kd-mobile.webp",
    logo: "/work/kd-logo.webp",
    url: "https://www.king-delivery.site/",
    headline: "An Arabic website that explains every delivery service and signs up new merchants",
    industry: "Parcel delivery and logistics",
    location: "Algeria",
    scope: ["Design", "Website", "Request form", "Hosting"],
    stats: [
      { value: "69", label: "Provinces covered, as shown on the site" },
      { value: "4", label: "Core services: storage, packaging, delivery, payment collection" },
      { value: "3", label: "Fields in the request form" },
    ],
    features: [
      { title: "Arabic first", desc: "Written in Algerian Arabic for local merchants and laid out right to left from the start." },
      { title: "One service per section", desc: "Pickup, packaging, storage, delivery, tracking, cash on delivery and returns, each explained on its own." },
      { title: "Request form", desc: "Phone number, name and province. A merchant can ask for a call back in under a minute." },
      { title: "Call or WhatsApp", desc: "Phone numbers and WhatsApp are on the page, because that is how most clients get in touch." },
      { title: "Find the office", desc: "A link opens the company's office straight in Google Maps." },
      { title: "Made for phones", desc: "Most merchants visit from a phone, so every section was designed for a small screen first." },
    ],
    fullPage: { src: "/work/kd-mobile-full.webp", width: 585, height: 8151, alt: "The full King Delivery home page on a phone" },
    panels: [
      {
        title: "Three fields to a new client",
        text: "The request form asks only for what the sales team needs to call back: a phone number, a name and the province.",
        shots: [
          { src: "/work/kd-form-desktop.webp", width: 1440, height: 900, alt: "King Delivery request form on a computer", frame: "browser" },
          { src: "/work/kd-form-mobile.webp", width: 780, height: 1688, alt: "King Delivery request form on a phone", frame: "phone" },
        ],
      },
      {
        title: "Every service, explained",
        text: "Each service has its own full-screen section, so merchants see exactly what they get before they call.",
        shots: [
          { src: "/work/kd-mobile-25.webp", width: 780, height: 1688, alt: "King Delivery tracking and storage sections on a phone", frame: "phone" },
          { src: "/work/kd-mobile-50.webp", width: 780, height: 1688, alt: "King Delivery cash on delivery section on a phone", frame: "phone" },
        ],
      },
    ],
  },
];
