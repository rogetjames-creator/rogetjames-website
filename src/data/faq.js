// ONE source for every question-and-answer on the site.
//
// - Each page's Q&A block (shown on the page, and given to Google as FAQPage
//   structured data) is read from here by src/utils/faqBlock.js.
// - Jai, the chat assistant (netlify/functions/chat.js), reads the same list,
//   so an answer changed here changes on the site and in Jai together.
//
// Wording comes from James (Jai's knowledge, Dec 2026 policy answers).
// Edit the words freely; keep each answer short and true.

export const FAQ = {
  home: {
    eyebrow: "Questions",
    items: [
      {
        q: "How long does laser cut wall art take to deliver?",
        a: "Production lead time is typically 3–6 weeks, followed by careful packing and Australia-wide delivery to your door.",
      },
      {
        q: "Do you deliver laser cut art Australia-wide?",
        a: "Yes. ROGETjames delivers laser cut wall art, sculpture and architectural features Australia-wide, working from Perth, Brisbane and Melbourne.",
      },
      {
        q: "Can I get custom sized laser cut wall art?",
        a: "Yes. Designs come in standard sizes, and most can be custom sized to suit your space.",
      },
      {
        q: "What is Corten steel and how does it weather?",
        a: "Corten steel is a weathering steel that forms a stable, rust-like patina over time, protecting the metal beneath while giving each piece a warm, natural, evolving finish — ideal for outdoor wall art and sculpture.",
      },
      {
        q: "Do you do bespoke commissions?",
        a: "Yes. ROGETjames creates original bespoke commissions for residential, commercial and public projects, collaborating on concept and fabrication from initial idea through to installation.",
      },
    ],
  },

  "wall-art": {
    eyebrow: "Wall art questions",
    items: [
      {
        q: "What metals is the wall art made in?",
        a: "Powdercoated aluminium, Corten steel and 316 stainless steel. Every piece is made to order.",
      },
      {
        q: "Can I get a design in a custom size?",
        a: "Yes. Designs come in standard catalogue sizes, and most can be custom sized to suit the space in Corten steel or powdercoated aluminium. Send your preferred dimensions and material with your enquiry.",
      },
      {
        q: "Will Corten wall art stain my wall?",
        a: "Corten leaches rust, mostly in its early weathering phase, and this slows as the patina stabilises. The 30–40 mm wall spacers supplied with each piece hold it off the wall, which helps keep runoff from running down the wall surface. Over hard paving in a rain-exposed spot it will stain the ground — plan for that.",
      },
      {
        q: "How long does powdercoated aluminium last outdoors?",
        a: "In a standard exterior setting a quality powder coat holds its appearance for 15–20 years with minimal maintenance. The aluminium is acid etched and given a conversion coating before the colour goes on. Coastal sites get super-durable exterior-grade powders rated for high UV and salt air, from Dulux and Interpon.",
      },
      {
        q: "Can I install it myself?",
        a: "A professional installer is recommended, but a reasonably skilled, careful person can install most pieces. Fixings and spacers are included. Carry the piece upright to avoid stressing the design. Installation is available in WA; outside WA pieces are delivered ready to install.",
      },
      {
        q: "How long does it take?",
        a: "Production is typically 3–6 weeks, then delivery Australia-wide.",
      },
    ],
  },

  sculpture: {
    eyebrow: "Sculpture questions",
    items: [
      {
        q: "How does Corten sculpture weather?",
        a: "Corten starts to rust on first exposure, then the rust tightens into a protective patina — bright orange, then amber and red, then a dark chocolate brown. The patina typically takes 1–3 years to stabilise, depending on climate and exposure. It can be sealed at any stage to hold a tone.",
      },
      {
        q: "Where should an outdoor Corten sculpture sit?",
        a: "Over a garden bed, soil or gravel rather than hard paving. Corten leaches rust during the weathering phase, and runoff will stain paving and light-coloured surfaces next to it.",
      },
      {
        q: "Is Corten suitable near the coast?",
        a: "Yes. Salt air speeds up the weathering. On exposed beachfront sites a sealed finish may be worth considering.",
      },
      {
        q: "Does Corten need maintenance?",
        a: "Very little once the patina has stabilised. No painting or sealing is needed unless preferred. Avoid anything that keeps the surface permanently wet.",
      },
      {
        q: "How long does it take?",
        a: "Production is typically 3–6 weeks, then delivery Australia-wide.",
      },
    ],
  },

  screens: {
    eyebrow: "Screen questions",
    items: [
      {
        q: "Can the screens be used as balustrades or barriers?",
        a: "Yes, on request. Designs are customised to suit the barrier requirements of the project.",
      },
      {
        q: "What grade of stainless steel do you use?",
        a: "316 marine grade, for interiors, exteriors and coastal sites. Finishes are brushed or mill. Polished (mirror) stainless is generally 304, suited to interiors and sites away from the coast.",
      },
      {
        q: "Which metal suits a coastal site?",
        a: "Powdercoated aluminium with a super-durable exterior-grade powder, or 316 stainless steel. Corten also works near the coast, though salt air speeds up its weathering.",
      },
      {
        q: "Do you supply CAD files?",
        a: "No. ROGETjames designs are copyright protected, so CAD files are not supplied.",
      },
      {
        q: "How long does it take?",
        a: "Production is typically 3–6 weeks, then delivery Australia-wide.",
      },
    ],
  },

  "bespoke-sculpture": {
    eyebrow: "Commission questions",
    items: [
      {
        q: "How does a bespoke commission work?",
        a: "Enquire with your brief, dimensions and preferred material. Then design — including in-situ rendering, so you see the piece in your actual space before fabrication. Then fabrication in WA, VIC or QLD workshops, and delivery Australia-wide. Design fees may apply.",
      },
      {
        q: "What materials can a commission be made in?",
        a: "Corten steel, powdercoated aluminium and 316 stainless steel, as well as stone, concrete and wood.",
      },
      {
        q: "How long does a commission take?",
        a: "It depends on the scale of the work — enquire for current scheduling. Catalogue designs are typically 3–6 weeks.",
      },
      {
        q: "What deposit is required?",
        a: "A 50% deposit to begin, with the balance due before delivery. Terms can vary by order.",
      },
    ],
  },
  perth: {
    eyebrow: "Perth questions",
    items: [
      {
        q: "What metals do you work in?",
        a: "Powdercoated aluminium, Corten steel and 316 stainless steel. Every piece is made to order.",
      },
      {
        q: "Can you design a one-off piece for a Perth project?",
        a: "Yes. Alongside the curated catalogue, ROGETjames designs bespoke wall art, sculpture and architectural features — including screens and gates — to a project's brief.",
      },
      {
        q: "Do you work with architects, builders and developers?",
        a: "Yes. ROGETjames works directly with architects, interior designers, builders and developers on private residences, display homes, hotels and public spaces.",
      },
      {
        q: "Do you deliver and install in Perth?",
        a: "Yes. Delivery and installation are available across Perth and surrounds — Cottesloe, Dalkeith, Nedlands, Peppermint Grove, City Beach, Applecross, Subiaco, Claremont, Osborne Park, Fremantle and beyond. ROGETjames also delivers to regional WA including Geraldton, Margaret River and Esperance, and ships Australia-wide.",
      },
      {
        q: "How long does it take?",
        a: "Production is typically 3–6 weeks, then delivery.",
      },
    ],
  },

  melbourne: {
    eyebrow: "Melbourne questions",
    items: [
      {
        q: "What metals do you work in?",
        a: "Powdercoated aluminium, Corten steel and 316 stainless steel. Every piece is made to order.",
      },
      {
        q: "Can you design a one-off piece for a Melbourne project?",
        a: "Yes. Alongside the curated catalogue, ROGETjames designs bespoke wall art, sculpture and architectural features — including screens and gates — to a project's brief.",
      },
      {
        q: "Do you work with architects, builders and developers?",
        a: "Yes. ROGETjames works directly with architects, interior designers, builders and developers on private residences, display homes, hotels and public spaces.",
      },
      {
        q: "Do you deliver to Melbourne?",
        a: "Yes. Pieces are delivered to your door across Melbourne and Australia-wide, ready to install with fixings and spacers included.",
      },
      {
        q: "How long does it take?",
        a: "Production is typically 3–6 weeks, then delivery.",
      },
    ],
  },
};

// Jai gets every answer as plain text, page by page.
export function faqAsText() {
  return Object.values(FAQ)
    .map((p) => `${p.eyebrow}:\n` + p.items.map((f) => `- Q: ${f.q}\n  A: ${f.a}`).join("\n"))
    .join("\n\n");
}
