// A page's questions and answers (from src/data/faq.js), opened by an FAQ
// button. The panel's text sits in the page HTML even while closed, so the
// prerender step bakes it in for Google and AI search tools; the matching
// FAQPage structured data is added once.
//
// Gallery pages: mountFaq(key, rootId) puts an FAQ pill in the gallery's top
// bar, styled like its Catalogue pill (but still shown on phones).
// Other pages: mountFaq(key) and any element with data-faq-open opens it.
import { FAQ } from "../data/faq.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

const PILL_CSS = `
.pill-faq{font-family:inherit;background:none;cursor:pointer;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:var(--cream,#EDE8DF);border:1px solid rgba(237,232,223,.32);border-radius:30px;padding:8px 16px;transition:.25s;white-space:nowrap;line-height:1.2}
.pill-faq:hover{background:var(--clay,#9E7134);border-color:var(--clay,#9E7134)}
@media(max-width:760px){.pill-faq{padding:7px 13px}}
.faq-panel[hidden]{display:none}
.faq-panel{position:fixed;inset:0;z-index:9999;background:rgba(2,2,2,.82);display:flex;align-items:flex-start;justify-content:center;overflow-y:auto;overscroll-behavior:contain;padding:72px 16px 40px}
.faq-panel .faq-x{position:fixed;top:18px;right:18px;color:#EDE8DF;font-size:19px;width:42px;height:42px;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid rgba(237,232,223,.18);background:rgba(255,255,255,.10);cursor:pointer}
.faq-panel .faq-x:hover{border-color:#C8A46A;color:#C8A46A;background:rgba(255,255,255,.18)}
`;

function addStyles() {
  if (document.getElementById("faq-css")) return;
  const s = document.createElement("style");
  s.id = "faq-css";
  s.textContent = PILL_CSS;
  document.head.appendChild(s);
}

function buildPanel(pageKey, page) {
  const panel = document.createElement("div");
  panel.id = `faq-${pageKey}`;
  panel.className = "faq-panel";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "Frequently asked questions");
  panel.setAttribute("data-lenis-prevent", "");
  panel.innerHTML = `
    <button class="faq-x" type="button" aria-label="Close">&#10005;</button>
    <section class="bg-studio-grey w-full max-w-3xl rounded-2xl px-6 md:px-12 py-12 md:py-16">
      <div class="flex flex-col items-center text-center">
        <span class="font-detail text-xs text-warm-gray uppercase tracking-[0.2em]">${esc(page.eyebrow)}</span>
        <h2 class="font-syne font-bold text-xl md:text-2xl text-cream/60 tracking-tight mt-3">Frequently asked</h2>
      </div>
      <div class="mt-10 divide-y divide-cream/[0.08] border-y border-cream/[0.08]">
        ${page.items.map((f, i) => `
        <details class="group py-5"${i === 0 ? " open" : ""}>
          <summary class="flex cursor-pointer list-none items-center justify-between gap-6 text-cream/90">
            <h3 class="font-heading font-medium text-base md:text-lg">${esc(f.q)}</h3>
            <span class="text-clay text-xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p class="font-body text-[15px] md:text-base text-cream/80 leading-relaxed mt-3">${esc(f.a)}</p>
        </details>`).join("")}
      </div>
    </section>`;
  return panel;
}

function addLd(page) {
  // The prerendered HTML already carries the FAQPage (merged into one graph
  // by build-jsonld) — never add a second copy.
  const has = [...document.querySelectorAll('script[type="application/ld+json"]')].some((s) => s.textContent.includes('"FAQPage"'));
  if (has) return;
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  });
  document.head.appendChild(ld);
}

export function mountFaq(pageKey, galleryRootId = null) {
  const page = FAQ[pageKey];
  if (!page) return;
  addStyles();

  let panel = document.getElementById(`faq-${pageKey}`);
  if (!panel) {
    panel = buildPanel(pageKey, page);
    document.body.appendChild(panel);
  }
  addLd(page);

  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    panel.hidden = false;
    document.documentElement.style.overflow = "hidden";
    panel.querySelector(".faq-x").focus();
  };
  const close = () => {
    panel.hidden = true;
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };

  // One listener for every FAQ button, so buttons a gallery redraws keep working.
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-faq-open]")) { e.preventDefault(); open(); return; }
    if (!panel.hidden && (e.target.closest(".faq-x") || e.target === panel)) close();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });

  // Gallery pages: keep an FAQ pill in the top bar, just before the close ✕.
  if (galleryRootId) {
    const place = () => {
      const root = document.getElementById(galleryRootId);
      const bar = root && root.querySelector(".nav-r");
      if (!bar || bar.querySelector("[data-faq-open]")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "pill-faq";
      btn.setAttribute("data-faq-open", pageKey);
      btn.textContent = "FAQ";
      bar.insertBefore(btn, bar.querySelector(".x-esc"));
    };
    place();
    const root = document.getElementById(galleryRootId);
    if (root) new MutationObserver(place).observe(root, { childList: true, subtree: true });
  }
}
