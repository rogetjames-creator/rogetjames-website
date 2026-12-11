import { createRoot } from "react-dom/client";
import MelbourneCityPage from "./components/MelbourneCityPage";
import { MELBOURNE } from "./data/melbourneCity";
import "./index.css";
import "./utils/countVisit";
import { mountFaq } from "./utils/faqBlock";

createRoot(document.getElementById("melbourne-root")).render(<MelbourneCityPage city={MELBOURNE} />);

// FAQ panel, opened by the FAQ button — words live in src/data/faq.js (shared with Jai).
mountFaq("melbourne");
