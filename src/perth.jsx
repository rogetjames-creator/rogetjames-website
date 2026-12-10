import { createRoot } from "react-dom/client";
import CityPage from "./components/CityPage";
import "./index.css";
import "./utils/countVisit";

// ── Perth page data ───────────────────────────────────────────
// Live since 16 September 2026. Copy is James's own.
const PERTH = {
  name: "Perth",
  region: "WA",
  // Heading face — Ivy Mode Regular.
  // Sizes give the same cap height as the MELBOURNE mark (cap ratio 0.728).
  heroTypeClass: "font-ivymode font-normal text-[34.3px] md:text-[58.0px] lg:text-[71.2px]",
  heroStretch: 1.12,   // slight horizontal stretch
  displayLine: "",
  intro: [
    "Original laser-cut metal wall art, sculpture & architectural features — curated catalogues and bespoke works, crafted in Perth, Western Australia.",
    "Since 2008 ROGETjames has designed and created original laser-cut metal wall art and sculpture, developing an ever-evolving curated catalogue of unique designs. Highly detailed and meticulously designed creations are features that set these artworks on their own path.",
    "Sculptural works, free-form wall art, screens and bespoke commissions stretch across Perth and the wider Western Australian region. Found in venues such as Homebase Design Centre, Kings Park, Fiona Stanley Hospital Sculpture Park \u2014 home to Balga Mia Mia \u2014 and Centennial Park; across a gamut of commercial venues including the Cottesloe Hotel, the Duxton Hotel and Lalla Rookh; and in many of Perth's display homes and finest private residences.",
    "Made to last, with durable materials and quality finishes. These works are statement features tailored for architecture, landscapes and interior styling, where \u2026",
  ],
  hero: "/images/hero/hero-marakesh-wide.jpg",
  // Hero pictures — they cross-fade, first to last and back round. Slide 1 is
  // whatever is uploaded to Perth's hero spot at /media (the Home Base
  // shopfront); slide 2 is the Corten teardrops in the fountain, the same
  // photo the Melbourne page opens with.
  heroSlides: [
    "/images/hero/hero-marakesh-wide.jpg",
    "/images/uploads/1787360688694_qcw4sh.jpg",
  ],
  projects: [
    { src: "/images/hero/hero-gren-edge-1.jpg",        title: "GREN Edge — Wall Feature", detail: "Placeholder — replace with real Perth project" },
    { src: "/images/hero/hero-creeping-fig-grande.jpg", title: "Creeping Fig — Screen",    detail: "Placeholder — replace with real Perth project" },
    { src: "/images/screens/elle-corten.jpg",           title: "ELLE — Corten Screen",     detail: "Placeholder — replace with real Perth project" },
    { src: "/images/screens/ergo-cottesloe-gate.jpg",   title: "ERGO — Gate",              detail: "Cottesloe" },
    { src: "/images/custom/custom-hollingworth-1.jpg",  title: "Custom Gate & Infill",     detail: "Placeholder — replace with real Perth project" },
    { src: "/images/hero/hero-vasuki.jpg",              title: "VASUKI — Sculpture",       detail: "Placeholder — replace with real Perth project" },
  ],
  services: [
    // Same words; three of them now open their gallery.
    { label: "Metal Wall Art", href: "/wall-art" },
    { label: "Sculpture", href: "/sculpture" },
    "Bespoke Commissions",
    { label: "Architectural Screens", href: "/screens" },
    "Public Art", "Facade & Entry Statements",
    "Installation — Perth & surrounds",
  ],
  // FAQ — shown on the page and mirrored as FAQPage schema in perth.html.
  faq: [
    { q: "What metals do you work in?",
      a: "Powdercoated aluminium, Corten steel (weathering rusting steel) and stainless steel. Every piece is made to order." },
    { q: "Can you design a one-off piece for a Perth project?",
      a: "Yes. Alongside the curated catalogue, ROGETjames designs bespoke wall art, sculpture and architectural features — including screens and gates — to a project's brief." },
    { q: "Do you work with architects, builders and developers?",
      a: "Yes. ROGETjames works directly with architects, interior designers, builders and developers on private residences, display homes, hotels and public spaces." },
    { q: "Do you deliver and install in Perth?",
      a: "Yes. Delivery and installation are available across Perth and surrounds — Cottesloe, Dalkeith, Nedlands, Peppermint Grove, City Beach, Applecross, Subiaco, Claremont, Osborne Park, Fremantle and beyond. ROGETjames also delivers to regional WA including Geraldton, Margaret River and Esperance, and ships Australia-wide." },
  ],
  // The page talks to people who specify work, not to homeowners.
  ctaHeading: "Specifying a piece for a Perth project?",
  headingText: "Laser cut metal wall art and sculpture in Perth, Western Australia",
  // The spiel ends on the ART meets design mark, not the words.
  closingMark: true,
  craftedIn: "Perth, Western Australia",
  // Perth suburbs first, then the WA towns James also delivers to — Geraldton,
  // Margaret River and Esperance are regional, not Perth.
  suburbs: [
    "Cottesloe", "Dalkeith", "Nedlands", "Peppermint Grove", "City Beach", "Applecross",
    "Mount Lawley", "Subiaco", "Claremont", "Swanbourne", "Fremantle", "Mosman Park",
    "North Beach", "Bicton", "Darlington", "Osborne Park",
    "Geraldton", "Margaret River", "Esperance",
  ],
};

createRoot(document.getElementById("perth-root")).render(<CityPage city={PERTH} />);
