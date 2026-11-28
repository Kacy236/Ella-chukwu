// All editable site content lives here. Ella's team updates these lists; pages render them automatically.
// Do not add placeholder or invented items: only verified content.

export const site = {
  name: "Ella Chuku",
  titles: ["Business Operations Strategist", "Events & Entertainment Consultant", "Venue Management Expert", "Systems Development Specialist"],
  tagline: "Building Sustainable Businesses Through Structure, Systems, and Strategic Execution.",
  email: "", // TODO: approved business email
  phone: "", // TODO
  socials: [] as { label: string; href: string }[], // TODO: official links
};

export const nav = [
  { href: "/", label: "Home" }, { href: "/about", label: "About" }, { href: "/expertise", label: "Expertise" },
  { href: "/speaking", label: "Speaking" }, { href: "/media", label: "Media" },
  { href: "/books", label: "Books & Resources" }, { href: "/contact", label: "Contact" },
];

export const services = [
  { title: "Business Operations Strategy", text: "Helping businesses review operations, improve processes, clarify responsibilities and establish structures that support performance and growth." },
  { title: "Events & Entertainment Consulting", text: "Strategic and operational support for events and entertainment businesses, helping teams plan, coordinate and deliver effectively." },
  { title: "Venue Management", text: "Supporting venue operations through stronger systems, service standards, team coordination, customer experience and operational performance." },
  { title: "Systems Development", text: "Developing practical workflows, operating procedures and management systems that improve consistency, accountability and efficiency." },
];

export const organisations = [
  { name: "A2Z Events (All To Zilch Events)", role: "Principal Consultant", description: "", href: "" },
  { name: "Future Now Innovations & Concepts", role: "Managing Partner", description: "", href: "" },
]; // TODO: approved descriptions, logos, links

export const speaking = {
  topics: [
    "Building Sustainable Businesses Through Structure and Systems",
    "From Strategy to Execution: Making Business Plans Work",
    "Operational Excellence: Creating Businesses That Run Better",
    "Building Effective Systems for Growth and Accountability",
    "The Business of Events: Strategy, Operations and Experience",
    "Venue Management: From Service Delivery to Sustainable Performance",
  ],
  formats: ["Keynote presentations", "Conference and summit sessions", "Panel discussions", "Corporate workshops and training", "Moderated conversations", "Virtual engagements"],
  styles: [
    { title: "Warm & Strategic", text: "Speaks with calm authority, clarity and grounded confidence." },
    { title: "Legacy-Driven", text: "Inspires action that endures beyond the room or the moment." },
    { title: "Practical & Provocative", text: "Delivers frameworks that spark reflection and drive execution." },
  ],
  speakerKitUrl: "", // TODO: path to speaker kit PDF in /public
};

export type Engagement = { event: string; organiser: string; date: string; location: string; role: string; image: string };
export const engagements: Engagement[] = []; // verified past engagements only

export type MediaItem = { platform: string; title: string; date: string; image: string; href: string };
export const mediaFeatures: MediaItem[] = []; // verified features only

export type Article = { slug: string; title: string; date: string; excerpt: string };
export const articles: Article[] = []; // approved articles only

export const productCategories = ["Books & Publications", "Digital Products", "Guides, Templates & Workbooks"];

export type Product = {
  slug: string; name: string; category: string; description: string; longDescription: string;
  audience: string; benefits: string[]; format: string; price: string; image: string; buyUrl: string; delivery: string;
};
export const products: Product[] = []; // add products here; /books/[slug] pages are generated automatically
