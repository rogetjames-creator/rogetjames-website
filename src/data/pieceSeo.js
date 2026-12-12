// ─────────────────────────────────────────────────────────────────────────
//  THE WORDS ON EACH PIECE'S OWN PAGE
//
//  Every catalogued design gets its own address — /wall-art/<range>/<piece>.
//  This file holds what Google reads and what a visitor reads on it:
//
//    subject — what the piece IS, in the words a stranger types. This goes
//              above the name and into the page title, because nobody
//              searches "OBLIATIONES".
//
//  RULES FOR WRITING THESE — set after getting it wrong:
//    • No species names, no botany, unless James has said it himself.
//      A banksia is "banksia". Not "Banksia baueri".
//    • Only what is visibly in the photograph or in the piece's own name.
//    • Powder-coated aluminium is what most people order — it leads.
//      Corten steel comes second, always with the word "rust" nearby.
//    • Never a price, a price range, or the word "from".
//
//  Anything without an entry falls back to its range's subject and a plain
//  sentence, so a new piece is never left without a page.
// ─────────────────────────────────────────────────────────────────────────


// ─────────────────────────────────────────────────────────────────────────
//  JAMES'S OWN WORDS — used on every piece page. Do not reword these.
// ─────────────────────────────────────────────────────────────────────────

// Sits under the piece's own spiel, on every page.
// The opening line is about the Wall Art Editions, so it belongs on wall art
// pages only — it was appearing on the sculpture pages too. Removed from
// sculpture on James's instruction, 2026-09-10.
export const WALL_ART_SPIEL =
  "Step into the captivating world of ROGETjames iconic free form Wall Art Editions, where inspiration is found in wild landscapes and cultural motifs from home and afar.";

// Said of the whole collection, so it sits on every piece page.
export const BRAND_SPIEL = [
  "The ROGETjames collection of wall art, garden sculptures and decorative screens effortlessly infuses drama and designer style into any setting, whether an indoor oasis or outdoor retreat. Each piece is scrupulously crafted and made using the most durable and sustainable materials available, ensuring they stay stunning through sun, rain, or shine.",
];

// The spiel for a whole subject — used by every piece it covers.
export const SUBJECT_SPIEL = {
  creepingFig:
    "What originated from a custom design — Creeping Fig Spring — spawned into a growing range of organic free form designs. A quiet wanderer, creeping across the surface like tendrils of art claiming a bare wall.",
};

// The plant behind a piece, in James's words. Only where he has given it —
// never worked out from a photograph.
export const BOTANY = {
  "BANKSIA Oldmanis": [
    ["Common name", "Old Man Banksia"],
    ["Scientific name", "Banksia serrata", { i: true }],
    ["Family", "Proteaceae"],
  ],
  WANDOO: [
    ["Common name", "Wandoo"],
    ["Scientific name", "Eucalyptus wandoo", { i: true }],
    ["Family", "Myrtaceae"],
    ["Type", "Eucalyptus (gum) tree"],
  ],
  "DIAMOND BLOOM": [
    ["Common name", "Ginkgo / Maidenhair Tree"],
    ["Scientific name", "Ginkgo biloba", { i: true }],
    ["Family", "Ginkgoaceae"],
  ],
  WATTLE: [
    ["Common name", "Wattle"],
    ["Scientific genus", "Acacia", { i: true }],
    ["Family", "Fabaceae"],
    ["Australia's national floral emblem", "Golden Wattle — Acacia pycnantha"],
  ],
};

// The face a piece's name is set in — each one taken from James's own SVG
// artwork for that piece, keyed by the first word of the name. Adobe Fonts
// kit idb3goe carries them; anything without an entry falls back to Syne.
//
// Where a name has a qualifier (Card, Round, Deco…) the first word is set in
// the face and the qualifier follows in the standard face, smaller. Names
// listed in FULL_TITLE_IN_FACE are set in the face end to end, as drawn.
export const TITLE_FONT = {
  BANKSIA: "joschmi",              // BANKSIA.svg
  WANDOO: "adorn-condensed-sans",  // WANDOO.svg
  PETUNIA: "grange",               // PETUNIA.svg — Grange Medium, stretched 1.21 wide
  // WATTLE is drawn, not typed — see src/data/wordmarks.js.
};
export const FONT_KIT = "ano2imi";

// The face used by anything that has not been given one of its own — no
// wordmark drawn for it, no face set for its range, no face set for its name.
// NEAZAR, IKONA and the rest sit here until James picks something for them.
export const DEFAULT_FACE = { face: "ivymode", weight: 400 };
export const FULL_TITLE_IN_FACE = [];  // BANKSIA OLDMANIS is drawn — see wordmarks.js

// A piece whose title is set by hand: the word in its own face, and what
// follows in the standard face underneath.
export const TITLE_OVERRIDE = {
  "VITAE — GREN": { face: "gloss-drop", word: "GREN", qual: "Vitae series" },
  // RUE & RUE the 3rd.svg — both set in PF Marlet Display, the qualifier in
  // the same face as James drew it.
  RUE: { face: "pf-marlet-display", word: "RUE" },
  "RUE the 3rd": { face: "pf-marlet-display", word: "RUE", qual: "the 3rd", qualInFace: true },
};

// Words that belong to a whole range rather than one piece.
export const RANGE_SPIEL = {
  "CREEPING FIGS": SUBJECT_SPIEL.creepingFig,
  BRANCHES:
    "Gren is Norwegian for branches. This beautiful design is directly inspired by nature, which morphed into a range of formats to really complement a broad scope of settings. Its flow and delicate intricacy is what really makes it an art form.",
};

export const RANGE_BOTANY = {
  "CREEPING FIGS": [
    ["Common name", "Creeping Fig"],
    ["Scientific name", "Ficus pumila", { i: true }],
    ["Family", "Moraceae"],
    ["Type", "Climbing / creeping evergreen vine"],
  ],
};

// A range whose pieces are titled "<prefix> — <piece>", the prefix set in its
// own face. James's CREEPING FIGS.svg is drawn in PF Marlet Display, and the
// title reads CREEPING FIG (singular) with the piece name under it.
// A whole range set in one face — the piece's own name, end to end, no prefix.
// James picked these from /fonts.
export const RANGE_FACE = {
  PENDANTS: { face: "casablanca-urw", weight: 300 },
  NEAZAR: { face: "casablanca-urw", weight: 300 },
  "B EDITIONS": { face: "organda-mn", weight: 700 },
  OBLIATIONES: { face: "organda-mn", weight: 700 },
  JUNGLE: { face: "ars-nova", weight: 400 },
  THERUS: { face: "ivymode", weight: 400 },
  BIRDS: { face: "scotch-display-compressed", weight: 500, italic: true },
  RETRO: { face: "artdeco-mn", weight: 400 },
};

// A single piece in its own face, overriding whatever its range is set in.
// Shaped exactly like RANGE_FACE.
export const PIECE_FACE = {
  JEAGER: { face: "organda-mn", weight: 700 },   // Organda MN Bold, inside RETRO
};

export const RANGE_TITLE = {
  "CREEPING FIGS": { prefix: "CREEPING FIG", face: "pf-marlet-display" },
  BRANCHES: { prefix: "GREN", face: "gloss-drop" },  // GREN.svg
};

// "Material and colour options" — opens on the page.
export const MATERIAL_COPY = [
  {
    id: "corten",
    heading: "Corten steel",
    text: "Corten Steel develops a unique natural patina that changes as it ages. It is important to note that the Corten steel may leach (drip rust) during the ageing process, and the bright orange tones that can appear initially will stabilise to a deeper, more even, rusted finish.",
    // James, 12 Dec 2026: supplied raw, with how to activate the patina two ways.
    // "Natural" is his own FAQ answer. "Accelerated" goes in here once he gives
    // his method; never publish an invented one.
    supplied: "Corten is supplied raw.",
    patina: [
      { label: "Natural patina", text: "Corten starts to rust on first exposure, then the rust tightens into a protective patina — bright orange, then amber and red, then a dark chocolate brown. The patina typically takes 1–3 years to stabilise, depending on climate and exposure. It can be sealed at any stage to hold a tone." },
    ],
  },
  {
    id: "aluminium",
    heading: "Aluminium",
    text: "Aluminium won't age or leach like Corten steel, and the powder coated colour range is extensive. The Corten real 'rust' look can be achieved by choosing the Interpon Sable 'Corten' powder coat colour. Standard thickness 3 mm. We recommend choosing a textured, matte or satin finish for outdoor wall art — a glossy finish can reflect sunlight and show marks. For more colour options, view the colour chart in Catalogues on the menu.",
  },
];

// "Tips for installation" — opens on the page. {fixings} is filled in with the
// number that piece actually needs.
export const INSTALL_TIPS = [
  "Wall art can be delicate and should be transported flat to avoid any damage during transit.",
  "When handling try to lift vertically to avoid bending.",
  "Place the artwork on the wall in desired position, mark the designated holes on the wall and drill appropriate holes for fixing.",
  "Mount the art a few centimetres out from the wall for stunning shadows during the day. You can also add lights for shadows at night.",
  "Lead time approximately 3–6 weeks.",
  "Powder coated stand-offs are available to purchase and can be powder-coated to match the piece.",  // no outside supplier is ever named
  "{fixings} standoffs required.",
];

// The searchable subject for each range — used when a piece has no subject
// of its own, and for the range's own page.
export const RANGE_SUBJECT = {
  "AUSTRALIAN NATIVES": "Australian native metal wall art",
  "CREEPING FIGS": "Creeping fig metal wall art",
  BRANCHES: "Branch & tree metal wall art",
  "FLOWERS & BLOOMS": "Floral metal wall art",
  PLUMES: "Feather metal wall art",
  JUNGLE: "Tropical metal wall art",
  "B EDITIONS": "Abstract metal wall art",
  THERUS: "Coastal metal wall art",
  IKONA: "Sculptural metal wall art",
  PENDANTS: "Tall metal wall panel",
  NEAZAR: "Pattern metal wall art",
  OBLIATIONES: "Round metal wall art",
  BIRDS: "Bird metal wall art",
  RETRO: "Retro metal wall art",
  VITAE: "Metal wall art panel",
  CUSTOM: "Custom metal wall art",
  "The Classics": "Corten steel garden sculpture",
  "Leaf Sculptures": "Leaf garden sculpture",
  "Bon Bons & Genie Bottles": "Freestanding garden sculpture",
};

// Per piece. `s` = the subject line above the name — what a stranger types.
// There is no description field: the only words on a page are James's own.
export const PIECE_SEO = {
  // ── AUSTRALIAN NATIVES ────────────────────────────────────────────────
  "BANKSIA Card": { s: "Banksia metal wall art" },
  // Oldmanis carries the Banksia spiel without its closing clause.
  // Runs on from the title — starts on the dots, lower case, deliberately.
  "BANKSIA Oldmanis": { s: "Banksia metal wall art", spiel: "...redefines an outdoor and indoor space. Beautifully crafted to showcase the allure of Australia's native flora. Designed in-house, this chic, highly detailed interpretation of the iconic banksia flower adds articulate styling and an elegant posturing to outdoor and indoor settings that behooves an upright piece." },
  WANDOO: { s: "Gum leaves metal wall art" },
  "BANKSIA Free Range": { s: "Banksia metal wall art" },
  "BANKSIA Rec Landscape": { s: "Banksia metal wall art" },
  "BANKSIA Rec Portrait": { s: "Banksia metal wall art" },
  "BANKSIA Free Range — Custom": { s: "Custom banksia metal wall art" },
  "BANKSIA Round": { s: "Round banksia metal wall art" },
  "BANKSIA Deco": { s: "Banksia metal wall panel" },
  WATTLE: {
    s: "Wattle metal wall art",
    spiel: "Wattle is one of ROGETjames most iconic original designs. The Wattle design can also be found in our screens gallery.",
    links: [["screens gallery", "/screens"]],
  },

  // ── CREEPING FIGS ─────────────────────────────────────────────────────
  AUTUMN: { s: "Creeping fig metal wall art" },
  GRANDE: { s: "Creeping fig metal wall art" },
  SPRING: { s: "Creeping fig metal wall art" },
  FIGARO: { s: "Creeping fig metal wall art" },
  ONTIO: { s: "Creeping fig metal wall art" },
  NUVINE: { s: "Creeping fig metal wall art" },
  BUTTERFLY: { s: "Creeping fig metal wall art" },
  "CREEPING FIG SERIES": { s: "Creeping fig metal wall art" },

  // ── BRANCHES ──────────────────────────────────────────────────────────
  "GREN Edge": { s: "Branch metal wall art" },
  "GREN Tao": { s: "Branch metal wall art" },
  "GREN Free": { s: "Branch metal wall art" },
  "GREN X": { s: "Branch metal wall art" },
  "VITAE — GREN": { s: "Branch metal wall panel" },

  // ── FLOWERS & BLOOMS ──────────────────────────────────────────────────
  RUE: {
    s: "Round floral metal wall art",
    spiel: "Rue is a uniquely poised abstract flowered feature that stands alone or in balance with a 3rd.",
  },
  "RUE the 3rd": {
    s: "Round floral metal wall art",
    spiel: "Rue is a uniquely poised abstract flowered feature that stands alone or in balance with a 3rd.",
  },
  OLIN: { s: "Round floral metal wall art" },
  PETUNIA: { s: "Floral metal wall art" },
  "DIAMOND BLOOM": {
    s: "Ginkgo leaf metal wall art",
    spiel: "Diamond Bloom is derived from our Shiogi screen. Ginkgo leaves.",
  },
  FUEILLES: { s: "Round leaf metal wall art" },
  FERLICE: { s: "Round floral metal wall art" },
  "PALM RAJA": { s: "Palm metal wall art" },
  DANDELIONS: { s: "Dandelion metal wall art" },

  // ── PLUMES ────────────────────────────────────────────────────────────
  "PLUME DECO": { s: "Feather metal wall art" },
  FEATHER: { s: "Feather metal wall art" },
  "FEATHER — Toivottaa": { s: "Feather metal wall art" },
  "FLOCK O FEATHERS": { s: "Feather metal wall art" },

  // ── JUNGLE ────────────────────────────────────────────────────────────
  BAMBU: { s: "Bamboo metal wall art" },
  "UBUD Round": { s: "Round tropical metal wall art" },
  "UBUD Rectangle": { s: "Tropical metal wall panel" },

  // ── B EDITIONS ────────────────────────────────────────────────────────
  "HALSTON B": { s: "Abstract metal wall art" },
  "PAVIA B": { s: "Abstract metal wall art" },
  "ZED B": { s: "Round abstract metal wall art" },

  // ── THERUS ────────────────────────────────────────────────────────────
  SEAWEED: { s: "Coastal metal wall art" },
  "ZON ZEE": { s: "Coastal metal wall art" },
  NEA: { s: "Shell metal wall art" },

  // ── IKONA ─────────────────────────────────────────────────────────────
  VASUKI: { s: "Large sculptural metal wall art" },
  MAHOLA: { s: "Tall metal wall panel" },
  "GEO LEAF": { s: "Geometric leaf metal wall art" },

  // ── PENDANTS ──────────────────────────────────────────────────────────
  LIBRATUM: { s: "Tall metal wall panel" },
  METROPOLIS: { s: "City line metal wall art" },
  BENIN: { s: "Tall metal wall panel" },
  SANUR: { s: "Tall metal wall panel" },
  SALAMANKA: { s: "Knotwork metal wall art" },

  // ── OBLIATIONES ───────────────────────────────────────────────────────
  OBLIATIONES: { s: "Round metal wall art" },
  "OBLIATIONES — Large": { s: "Round metal wall art" },
  "OBLIATIONES TIBETAN — Patha": { s: "Round metal wall art" },
  OKO: { s: "Metal wall art panel" },

  // ── BIRDS ─────────────────────────────────────────────────────────────
  "BIRDY NUM NUM": { s: "Bird metal wall art" },
  SWALLOWS: { s: "Bird metal wall art" },
  WREN: { s: "Bird metal wall art" },

  // ── RETRO ─────────────────────────────────────────────────────────────
  JEAGER: { s: "Retro metal wall art" },
  "HALSTON Tall": { s: "Retro metal wall art" },
  "ZED O": { s: "Round retro metal wall art" },
  ZED: { s: "Retro metal wall art" },

  // ── VITAE ─────────────────────────────────────────────────────────────
  "VITAE — SHIOGI": { s: "Metal wall art panel" },

  // ── CUSTOM ────────────────────────────────────────────────────────────
  "LIBRATUM — Custom": { s: "Custom metal wall panel" },
  "CREEPING FIG — Custom": { s: "Custom creeping fig metal wall art" },

  // ── SCULPTURE — The Classics ──────────────────────────────────────────
  MARAKESH: { s: "Corten steel garden sculpture" },
  PAVIA: { s: "Corten steel garden sculpture" },
  MOWHITI: { s: "Corten steel garden sculpture" },
  OMARE: { s: "Corten steel garden sculpture" },

  // ── SCULPTURE — Leaf Sculptures ───────────────────────────────────────
  "AUTUMN LEAF": { s: "Leaf garden sculpture" },
  "VILLA LEAF": { s: "Leaf garden sculpture" },

  // ── SCULPTURE — Bon Bons & Genie Bottles ──────────────────────────────
  "BON BON": { s: "Freestanding garden sculpture" },
  MEDINA: { s: "Freestanding garden sculpture" },
};

// Piece pages Google should NOT be shown — nothing here yet; kept so a piece
// can be held back without deleting its page.
export const HIDDEN_PIECES = [];
