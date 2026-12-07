// Every value marked CONFIRM must be replaced with the real one and tested before launch (spec §8).
export const site = {
  name: "R Group Global Trade",
  parent: "R GROUP OF COMPANIES",
  parentUrl: "#", // CONFIRM: R GROUP website
  tagline: "INDIA TO THE WORLD.",
  email: "trade@rgroup.example", // CONFIRM
  phone: "+91 00000 00000", // CONFIRM
  phoneHref: "tel:+910000000000", // CONFIRM
  whatsapp: "910000000000", // CONFIRM: digits only, with country code
  city: "Goa, India",
  goa: { lon: 73.83, lat: 15.49 },
};

export const whatsappLink = (text = "Hello R Group Global Trade, I have a trade enquiry.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const capabilities = ["Sourcing", "Supplier coordination", "Export documentation", "Quality checks", "Distribution"];

export type Mode = "sea" | "air" | "road" | "rail";

export const modes: Record<Mode, { title: string; route: string; body: string; points: string[] }> = {
  sea: {
    title: "Sea freight",
    route: "Mundra / Mormugao → UAE",
    body: "Full and part container loads from west-coast ports, planned around the buyer's port and incoterm.",
    points: ["FCL and LCL", "Port-to-port or door-to-door", "Packing list, invoice and certificate of origin prepared"],
  },
  air: {
    title: "Air freight",
    route: "Goa (GOX) / Mumbai → Gulf & South-East Asia",
    body: "For samples, perfume batches and urgent garment orders where time matters more than cost.",
    points: ["Samples and small batches", "Dangerous-goods paperwork for fragrances", "Booked with partner forwarders"],
  },
  road: {
    title: "Road",
    route: "Supplier → warehouse → port",
    body: "Pick-up from Indian suppliers, consolidation at the warehouse and delivery to the port of loading.",
    points: ["Supplier pick-ups", "Consolidation", "Last-mile in India"],
  },
  rail: {
    title: "Rail",
    route: "Inland suppliers → west-coast ports",
    body: "Containers from inland production hubs to the port by rail where it is cheaper and steadier than road.",
    points: ["Inland container depots", "Heavy cargo such as gypsum", "Planned with road for the last leg"],
  },
};

export const divisions = [
  {
    id: "perfume",
    name: "R Luxury Perfume",
    body: "Attars, perfume oils and finished fragrances sourced from Indian makers, packed for export.",
    model: "bottle" as const,
  },
  {
    id: "garments",
    name: "R Garments",
    body: "Woven and knit garments from Indian mills and units, from sampling to cartoned shipment.",
    model: "shirt" as const,
  },
  {
    id: "gypsum",
    name: "R Gypsum",
    body: "Gypsum boards, plasters and ceiling systems for builders and distributors abroad.",
    model: "board" as const,
  },
  {
    id: "interiors",
    name: "R Luxury Interiors",
    body: "Bath fittings, taps and interior finishes sourced to a specification and shipped together.",
    model: "tap" as const,
  },
];

export type Category = "Fragrances" | "Garments" | "Gypsum" | "Interiors";

// Sample catalogue. CONFIRM every product, spec and packaging line with the divisions before launch.
export const products: {
  id: string;
  name: string;
  category: Category;
  summary: string;
  specs: string[];
  packaging: string;
  moq: string;
}[] = [
  { id: "attar-oil", name: "Attar perfume oils", category: "Fragrances", summary: "Alcohol-free perfume oils in traditional and modern blends.", specs: ["6 ml, 12 ml and bulk", "Custom blends on request"], packaging: "Glass roll-ons in cartons; bulk in aluminium bottles", moq: "On request" },
  { id: "edp", name: "Eau de parfum", category: "Fragrances", summary: "Finished EDP bottles under the buyer's label or ours.", specs: ["50 ml and 100 ml", "Private label available"], packaging: "Boxed bottles, cartons of 48", moq: "On request" },
  { id: "bakhoor", name: "Bakhoor and incense", category: "Fragrances", summary: "Incense chips and sticks for Gulf markets.", specs: ["Tins and jars", "Several grades"], packaging: "Retail boxes in master cartons", moq: "On request" },
  { id: "cotton-shirts", name: "Cotton shirts", category: "Garments", summary: "Woven cotton and linen-blend shirts for men.", specs: ["Sizes S–XXL", "Buyer's colours and labels"], packaging: "Folded, polybagged, cartons by size ratio", moq: "On request" },
  { id: "knitwear", name: "Knit T-shirts and polos", category: "Garments", summary: "Cotton and blended jersey for retail and uniforms.", specs: ["160–220 GSM", "Print and embroidery"], packaging: "Polybagged, export cartons", moq: "On request" },
  { id: "workwear", name: "Workwear", category: "Garments", summary: "Coveralls and uniforms for site and hospitality work.", specs: ["Poly-cotton twill", "Reflective tape options"], packaging: "Folded, cartons of 20", moq: "On request" },
  { id: "gypsum-board", name: "Gypsum boards", category: "Gypsum", summary: "Standard, moisture-resistant and fire-rated boards.", specs: ["9.5 mm and 12.5 mm", "1200 × 2400 mm"], packaging: "Palletised and wrapped", moq: "On request" },
  { id: "gypsum-plaster", name: "Gypsum plaster", category: "Gypsum", summary: "Wall and ceiling plasters for interior finishing.", specs: ["25 kg and 40 kg bags", "Machine and hand grades"], packaging: "Bags on shrink-wrapped pallets", moq: "On request" },
  { id: "ceiling-tiles", name: "Ceiling tiles and grid", category: "Gypsum", summary: "Laminated ceiling tiles with matching T-grid.", specs: ["600 × 600 mm", "Several finishes"], packaging: "Cartons on pallets", moq: "On request" },
  { id: "taps", name: "Taps and mixers", category: "Interiors", summary: "Brass basin and kitchen mixers in several finishes.", specs: ["Chrome, matte black, brushed gold", "Buyer's specification"], packaging: "Individually boxed, master cartons", moq: "On request" },
  { id: "showers", name: "Shower systems", category: "Interiors", summary: "Overhead and hand showers with diverters.", specs: ["Brass and stainless steel", "Concealed and exposed"], packaging: "Boxed sets", moq: "On request" },
  { id: "hardware", name: "Interior hardware", category: "Interiors", summary: "Handles, hinges and accessories to a finish schedule.", specs: ["Brass and zinc alloy", "Matched finishes"], packaging: "Boxed by room set", moq: "On request" },
];

export const markets = [
  { id: "ARE", name: "UAE", lon: 54.4, lat: 24.4, categories: ["Fragrances", "Garments", "Gypsum", "Interiors"] },
  { id: "OMN", name: "Oman", lon: 58.4, lat: 23.6, categories: ["Fragrances", "Gypsum", "Interiors"] },
  { id: "MDV", name: "Maldives", lon: 73.5, lat: 4.2, categories: ["Interiors", "Gypsum", "Garments"] },
  { id: "LKA", name: "Sri Lanka", lon: 80.0, lat: 7.9, categories: ["Garments", "Gypsum"] },
  { id: "MYS", name: "Malaysia", lon: 101.7, lat: 3.1, categories: ["Fragrances", "Garments"] },
  { id: "SGP", name: "Singapore", lon: 103.8, lat: 1.35, categories: ["Fragrances", "Interiors"] },
  { id: "IDN", name: "Indonesia", lon: 106.8, lat: -6.2, categories: ["Fragrances", "Garments"] },
  { id: "VNM", name: "Vietnam", lon: 106.7, lat: 10.8, categories: ["Garments", "Interiors"] },
];

export const steps = [
  { title: "Tell us the need", body: "Product, quantity, destination and target price, by form or WhatsApp." },
  { title: "We source", body: "We shortlist Indian suppliers and send samples or specifications." },
  { title: "Quality check", body: "Pre-shipment inspection against the agreed specification." },
  { title: "Documents", body: "Invoice, packing list, certificate of origin and what your country needs." },
  { title: "Ship", body: "Sea, air, road or rail, booked with partner forwarders." },
  { title: "Deliver and follow up", body: "Tracking until arrival, then the next order is easier." },
];

export const services = [
  { title: "Sourcing", body: "We find Indian makers that fit your specification, volume and price, and send samples." },
  { title: "Supplier coordination", body: "One contact for many suppliers: timelines, changes and production follow-up." },
  { title: "Documentation", body: "Export invoices, packing lists, certificates of origin and buyer-country paperwork." },
  { title: "Distribution", body: "Consolidation, freight booking and delivery to your port, warehouse or door." },
];
