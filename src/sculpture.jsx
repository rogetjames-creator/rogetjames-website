// The live public Sculpture gallery at /sculpture — the "The Range" overview,
// same engine as Wall Art, plus live /media upload merging (uploads tagged a
// sculpture category appear as pieces in that category). ROLLBACK: revert this
// file to `createRoot(...).render(<SculptureWall />)` (SculptureWall.jsx is untouched).
import "./index.css";
import "./utils/countVisit";
import { mountFaq } from "./utils/faqBlock";
import { mountSculptureRange } from "./sculptureRange";
import { trackGalleryOpen } from "./utils/trackGallery";

trackGalleryOpen("Sculpture");
mountSculptureRange();

// FAQ button in the top bar opens the Q&A — words live in src/data/faq.js (shared with Jai).
mountFaq("sculpture", "sculpture-root");
