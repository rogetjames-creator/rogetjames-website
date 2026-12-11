// Public Bespoke Sculpture gallery at /bespoke-sculpture — the "range" gallery,
// same layout as /screens, with James's four galleries (Public Art, Commercial,
// Planters, Residential). Config lives in src/bespokeSculptureRange.js.
//
// ROLLBACK to the old flat gallery: replace the lines below with —
//   import { createRoot } from "react-dom/client";
//   import { SculptureGalleryModal } from "./components/BespokeCommissions";
//   createRoot(document.getElementById("bespoke-sculpture-root")).render(
//     <SculptureGalleryModal onClose={() => window.location.assign("/")} mediaKey="bespoke-sculpture" />
//   );
import "./index.css";
import "./utils/countVisit";
import { mountFaq } from "./utils/faqBlock";
import { mountBespokeSculptureRange } from "./bespokeSculptureRange";
import { trackGalleryOpen } from "./utils/trackGallery";

trackGalleryOpen("Bespoke Sculpture");
mountBespokeSculptureRange("bespoke-sculpture-root");

// FAQ button in the top bar opens the Q&A — words live in src/data/faq.js (shared with Jai).
mountFaq("bespoke-sculpture", "bespoke-sculpture-root");
