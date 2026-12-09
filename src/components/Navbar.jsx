import { useEffect, useRef, useState, useCallback, lazy, Suspense } from "react";
import { ownerPreviewUnlocked } from "../utils/ownerPreview";
import gsap from "gsap";
import { useLenis } from "lenis/react";
import { Search, Lock } from "lucide-react";
import SearchModal from "./SearchModal";
// Catalogues — single source of truth in src/catalogues.js (shared with the
// gallery pages and the client vault so every catalogue UI stays identical).
import { CAT1, CAT2, DULUX_PAGES, INTERPON_PAGES, CATALOGUES } from "../catalogues";
import PinterestIcon, { PINTEREST_URL } from "./PinterestIcon";
const CatPageViewer = lazy(() => import("./CatPageViewer"));
const ClientPreview = lazy(() => import("./ClientPreview"));

// The Bespoke menu mirrors the portals in the Bespoke section exactly.
// Sculpture, Screens, Displays, Concepts, Reels and Concrete are open to everyone.
// Projects is not ready: the public sees it, dimmed with a padlock, and it
// opens nothing. James opens it via ?preview=roj-open.
const OWNER_ONLY_BESPOKE = ["projects"];
const bespokeOwnerOnlyOK = import.meta.env.DEV || ownerPreviewUnlocked();
const BESPOKE_MENU = [
  { label: "Sculpture", cat: "sculpture", href: "/bespoke-sculpture" },
  { label: "Screens",   cat: "screens",   href: "/screens" },
  { label: "Displays",  cat: "displays" },
  { label: "Concepts",  cat: "concepts" },
  { label: "Reels",     cat: "reels" },
  { label: "Concrete",  cat: "concrete" },
  { label: "Projects",  cat: "projects" },
];

// SVG icons for social
function InstagramIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4.5"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.54C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white"/>
    </svg>
  );
}

// Frosted dark-glass panel behind the hover dropdowns so their items stay
// legible over any hero image (matches the nav bar's own glass).
const DROPDOWN_PANEL = {
  background: "rgba(14,12,10,0.82)",
  backdropFilter: "blur(22px) saturate(1.4)",
  WebkitBackdropFilter: "blur(22px) saturate(1.4)",
  border: "1px solid rgba(237,232,223,0.08)",
  boxShadow: "0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(237,232,223,0.05)",
};

export default function Navbar({ quoteCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [bespokeOpen, setBespokeOpen] = useState(false);
  const [openCat, setOpenCat] = useState(null);
  const [clientPreviewOpen, setClientPreviewOpen] = useState(false);
  const navBarRef = useRef(null);
  const menuRef = useRef(null);
  const lenis = useLenis();

  useEffect(() => {
    const handler = (e) => {
      const label = e.detail || "Wall Art & Screens";
      const pages = label.includes("Sculpture") ? CAT2 : CAT1;
      setOpenCat({ label, pages });
    };
    window.addEventListener("open-catalogue", handler);
    return () => window.removeEventListener("open-catalogue", handler);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      const key = e.detail || "dulux";
      setOpenCat(key === "interpon"
        ? { label: "Interpon Colours", pages: INTERPON_PAGES }
        : { label: "Dulux Colours",    pages: DULUX_PAGES });
    };
    window.addEventListener("open-colour-catalogue", handler);
    return () => window.removeEventListener("open-colour-catalogue", handler);
  }, []);

  // Shareable deep links for the nav-bar catalogues, e.g.
  // rogetjames.com/?catalogue=dulux . No pricing is involved, so nothing
  // sensitive travels in the link.
  useEffect(() => {
    const cat = new URLSearchParams(window.location.search).get("catalogue");
    if (!cat) return;
    window.history.replaceState(null, "", window.location.pathname + window.location.hash);
    const map = {
      wallart:   { label: "Wall Art & Screens", pages: CAT1 },
      screens:   { label: "Wall Art & Screens", pages: CAT1 },
      sculpture: { label: "Sculpture, Light Features & Mirrors", pages: CAT2 },
      dulux:     { label: "Dulux Colours", pages: DULUX_PAGES },
      interpon:  { label: "Interpon Colours", pages: INTERPON_PAGES },
    };
    const entry = map[cat.toLowerCase()];
    if (entry) setTimeout(() => setOpenCat(entry), 300);
  }, []);

  // Mobile menu open/close
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (mobileOpen) {
      lenis?.stop();
      gsap.set(menu, { visibility: "visible" });
      gsap.fromTo(menu, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
      const links = menu.querySelectorAll(".mobile-link");
      gsap.fromTo(links, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.07, ease: "power3.out", delay: 0.1 });
    } else {
      gsap.to(menu, { opacity: 0, duration: 0.25, ease: "power2.in", onComplete: () => { gsap.set(menu, { visibility: "hidden" }); lenis?.start(); } });
    }
    // Unmounting while the menu is open would otherwise leave scroll locked.
    return () => { lenis?.start(); };
  }, [mobileOpen, lenis]);

  const closeMenu = useCallback(() => { setMobileOpen(false); lenis?.start(); }, [lenis]);

  const scrollTo = useCallback((href, closeMobileMenu = false) => (e) => {
    e.preventDefault();
    const target = href === "#" ? document.body : document.querySelector(href);
    if (!target) return;
    if (closeMobileMenu) { setMobileOpen(false); lenis?.start(); }
    if (lenis) {
      // Sections above (Collection, Bespoke) load in while the page is
      // scrolling and push everything below them down, so the first scroll
      // can stop short — on Services instead of Contact. Re-aim until it lands.
      let tries = 0;
      const land = () => {
        const off = target.getBoundingClientRect().top;
        if (Math.abs(off) > 4 && tries++ < 4) {
          lenis.scrollTo(target, { duration: 0.6, easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: land });
        }
      };
      lenis.scrollTo(target, { duration: 2.8, easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: land });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, [lenis]);

  // Open a Bespoke gallery from the menu and scroll to the section behind it.
  const openBespokeCat = useCallback((cat, closeMobileMenu = false) => {
    setBespokeOpen(false);
    if (closeMobileMenu) { setMobileOpen(false); lenis?.start(); }
    window.dispatchEvent(new CustomEvent("open-bespoke-category", { detail: cat }));
    setTimeout(() => {
      const el = document.querySelector("#bespoke");
      if (el) lenis ? lenis.scrollTo(el, { duration: 2, easing: t => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }, [lenis]);

  const handleLogoClick = useCallback((e) => {
    e.preventDefault();
    if (lenis) {
      lenis.scrollTo(document.body, { duration: 2.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [lenis]);

  return (
    <>
      {/* ── Top scrim — a soft dark gradient so the nav links stay legible over
           bright hero images, on any photo. Sits behind the bar, never blocks
           clicks. ── */}
      <div
        className="fixed top-0 left-0 w-full h-36 z-[95] pointer-events-none"
        style={{ background: "linear-gradient(to bottom, rgba(6,5,4,0.6) 0%, rgba(6,5,4,0.28) 45%, transparent 100%)" }}
      />

      <header>
      {/* ── Always-visible strip: wordmark + instagram + pinterest ── */}
      <div className="fixed top-0 left-0 z-[101] flex items-center gap-3 px-5 py-3 pointer-events-none">
        {/* Wordmark */}
        <button
          onClick={handleLogoClick}
          className="pointer-events-auto font-heading font-bold text-lg tracking-tight px-1 py-1 text-cream transition-opacity duration-300 hover:opacity-70 whitespace-nowrap bg-transparent border-none cursor-pointer"
          style={{ textShadow: "0 1px 8px rgba(0,0,0,0.6)" }}
        >
          ROGET<span className="font-normal italic font-drama">james</span>
        </button>
        <a
          href="https://instagram.com/rogetjames/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="pointer-events-auto relative text-cream/70 hover:text-cream transition-colors duration-300 after:absolute after:-inset-3 after:content-['']"
          style={{ filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.5))" }}
        >
          <InstagramIcon />
        </a>
        <a
          href={PINTEREST_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pinterest"
          className="pointer-events-auto relative text-cream/70 hover:text-cream transition-colors duration-300 after:absolute after:-inset-3 after:content-['']"
          style={{ filter: "drop-shadow(0 1px 4px rgba(0,0,0,0.5))" }}
        >
          <PinterestIcon size={16} />
        </a>
      </div>

      <style>{`
        .nav-quote-pending{background:#9E7134;border:1px solid #c08c46;animation:navQuotePulse 2.2s ease-in-out infinite}
        .nav-quote-pending:hover{background:#b5843f;border-color:#d6a45a;animation:none}
        @keyframes navQuotePulse{0%,100%{box-shadow:0 0 0 0 rgba(192,140,70,.5)}50%{box-shadow:0 0 0 7px rgba(192,140,70,0)}}
        @media (prefers-reduced-motion:reduce){.nav-quote-pending{animation:none}}
      `}</style>

      {/* ── Glass fog nav bar — slides in/out ── */}
      <nav
        ref={navBarRef}
        className="fixed top-0 left-0 z-[100] w-full"
        style={{
          transform: "translateY(0)",
          opacity: 1,
          background: "rgba(14, 12, 10, 0.58)",
          backdropFilter: "blur(22px) saturate(1.4)",
          WebkitBackdropFilter: "blur(22px) saturate(1.4)",
          borderBottom: "1px solid rgba(237, 232, 223, 0.07)",
          boxShadow: "0 2px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(237,232,223,0.05)",
        }}
      >
        <div className="flex items-center justify-between gap-1 px-6 py-3">
          {/* Spacer where wordmark lives (it's in the layer above) */}
          <div className="w-[160px]" />

          {/* Centre nav links */}
          <div className="hidden md:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
            {/* Collection dropdown */}
            <div className="relative" onMouseEnter={() => setCollectionOpen(true)} onMouseLeave={() => setCollectionOpen(false)}>
              <button className="lift-hover text-sm font-medium px-3 py-1.5 flex items-center gap-1 nav-link-glow text-cream/70">
                Collection
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className={`transition-transform duration-200 ${collectionOpen ? "rotate-180" : ""}`}><path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              {collectionOpen && (
                <div className="absolute top-full left-0 pt-2 min-w-[150px]">
                  <div className="py-1.5 rounded-xl overflow-hidden" style={DROPDOWN_PANEL}>
                  {[{ label: "Wall Art", tab: "wall-art", href: "/wall-art" }, { label: "Sculpture", tab: "sculpture", href: "/sculpture" }, { label: "Screens", tab: "screens", href: "/screens" }].map(({ label, tab, href }) => (
                    href ? (
                      <a key={tab} href={href}
                        className="block w-full text-left px-4 py-1.5 text-sm font-medium text-cream hover:text-white transition-colors duration-200">
                        {label}
                      </a>
                    ) : (
                      <button key={tab} onClick={() => { setCollectionOpen(false); window.dispatchEvent(new CustomEvent("open-collection-category", { detail: tab })); setTimeout(() => { const el = document.querySelector("#collection"); if (el) lenis ? lenis.scrollTo(el, { duration: 2, easing: t => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView({ behavior: "smooth" }); }, 50); }}
                        className="block w-full text-left px-4 py-1.5 text-sm font-medium text-cream hover:text-white transition-colors duration-200">
                        {label}
                      </button>
                    )
                  ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bespoke dropdown */}
            <div className="relative" onMouseEnter={() => setBespokeOpen(true)} onMouseLeave={() => setBespokeOpen(false)}>
              <button onClick={scrollTo("#bespoke")} className="lift-hover text-sm font-medium px-3 py-1.5 flex items-center gap-1 nav-link-glow text-cream/70">
                Bespoke
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className={`transition-transform duration-200 ${bespokeOpen ? "rotate-180" : ""}`}><path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </button>
              {bespokeOpen && (
                <div className="absolute top-full left-0 pt-2 min-w-[150px]">
                  <div className="py-1.5 rounded-xl overflow-hidden" style={DROPDOWN_PANEL}>
                  {BESPOKE_MENU.map(({ label, cat, href }) => {
                    const locked = !bespokeOwnerOnlyOK && OWNER_ONLY_BESPOKE.includes(cat);
                    if (href) {
                      return (
                        <a key={cat} href={href}
                          className="w-full text-left px-4 py-1.5 text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 text-cream hover:text-white">
                          {label}
                        </a>
                      );
                    }
                    return (
                      <button key={cat} onClick={() => { if (!locked) openBespokeCat(cat); }}
                        title={locked ? "Under Construction" : undefined}
                        className={`w-full text-left px-4 py-1.5 text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 ${locked ? "text-cream/40 cursor-default" : "text-cream hover:text-white"}`}>
                        {label}
                        {locked && <Lock size={9} className="text-cream/35" />}
                      </button>
                    );
                  })}
                  </div>
                </div>
              )}
            </div>

            {/* Process */}
            <a href="#process" onClick={scrollTo("#process")} className="lift-hover text-sm font-medium px-3 py-1.5 nav-link-glow text-cream/70">Process</a>

            {/* Catalogues dropdown */}
            <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
              <button className="lift-hover text-sm font-medium px-3 py-1.5 flex items-center gap-1 nav-link-glow text-cream/70">
                Catalogues
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" className={`transition-transform duration-200 ${catOpen ? "rotate-180" : ""}`}>
                  <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              {catOpen && (
                <div className="absolute top-full left-0 pt-2 min-w-[200px]">
                  <div className="py-1.5 rounded-xl overflow-hidden" style={DROPDOWN_PANEL}>
                  {CATALOGUES.map((cat) => (
                    <button key={cat.label} onClick={() => { setOpenCat(cat); setCatOpen(false); }}
                      className="block w-full text-left px-4 py-1.5 text-sm font-medium text-cream hover:text-white transition-colors duration-200">
                      {cat.label}
                    </button>
                  ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contact */}
            <a href="#contact" onClick={scrollTo("#contact")} className="lift-hover text-sm font-medium px-3 py-1.5 nav-link-glow text-cream/70">Contact</a>
          </div>

          {/* Right side: search + lock + quote */}
          <div className="hidden md:flex items-center gap-1">
            <button onClick={() => setSearchOpen(true)} className="lift-hover p-2 rounded-full transition-colors duration-300 nav-link-glow text-cream/70 hover:text-cream" aria-label="Search">
              <Search size={17} />
            </button>
            <button onClick={() => setClientPreviewOpen(true)} className="lift-hover p-2 rounded-full transition-colors duration-300 nav-link-glow text-cream/70 hover:text-cream" aria-label="Client Preview" title="Client Preview">
              <Lock size={15} />
            </button>
            <div className="relative ml-1">
              {quoteCount > 0 ? (
                <a href="#contact" onClick={scrollTo("#contact")} className="btn-quote nav-quote-pending px-5 py-2 text-cream text-sm font-semibold whitespace-nowrap select-none inline-flex items-center gap-2">
                  Pending Quotes
                  <span className="min-w-[18px] h-[18px] rounded-full bg-black/35 text-cream text-[10px] font-bold flex items-center justify-center px-1.5 leading-none tabular-nums">{quoteCount}</span>
                </a>
              ) : (
                <a href="#contact" onClick={scrollTo("#contact")} className="btn-quote px-5 py-2 text-cream/80 text-sm font-semibold whitespace-nowrap select-none">
                  Request a Quote
                </a>
              )}
            </div>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden ml-auto p-2 rounded-full text-cream/80 hover:text-cream transition-colors duration-300"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              {mobileOpen
                ? <><line x1="4" y1="4" x2="18" y2="18"/><line x1="18" y1="4" x2="4" y2="18"/></>
                : <><line x1="3" y1="7" x2="19" y2="7"/><line x1="3" y1="11" x2="19" y2="11"/><line x1="3" y1="15" x2="19" y2="15"/></>
              }
            </svg>
          </button>
        </div>
      </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        className="fixed inset-0 z-[99] overflow-y-auto"
        style={{ visibility: "hidden", opacity: 0, background: "rgba(6,5,4,0.96)", backdropFilter: "blur(24px)", WebkitBackdropFilter: "blur(24px)" }}
      >
        <div className="flex flex-col items-center justify-center gap-6 min-h-full py-20">
          <div className="mobile-link flex flex-col items-center gap-2">
            <span className="text-cream/40 text-xs uppercase tracking-[0.2em] font-detail">Collection</span>
            <div className="flex gap-5">
              {[{ label: "Wall Art", tab: "wall-art", href: "/wall-art" }, { label: "Sculpture", tab: "sculpture", href: "/sculpture" }, { label: "Screens", tab: "screens", href: "/screens" }].map(({ label, tab, href }) => (
                href ? (
                  <a key={tab} href={href} className="text-cream text-lg font-heading font-medium lift-hover">
                    {label}
                  </a>
                ) : (
                  <button key={tab} onClick={() => { closeMenu(); window.dispatchEvent(new CustomEvent("open-collection-category", { detail: tab })); setTimeout(() => { const el = document.querySelector("#collection"); if (el) lenis ? lenis.scrollTo(el, { duration: 2, easing: t => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView({ behavior: "smooth" }); }, 50); }}
                    className="text-cream text-lg font-heading font-medium lift-hover">
                    {label}
                  </button>
                )
              ))}
            </div>
          </div>

          <div className="mobile-link flex flex-col items-center gap-2">
            <span className="text-cream/40 text-xs uppercase tracking-[0.2em] font-detail">Bespoke</span>
            <div className="flex flex-wrap justify-center gap-5">
              {BESPOKE_MENU.map(({ label, cat, href }) => {
                    const locked = !bespokeOwnerOnlyOK && OWNER_ONLY_BESPOKE.includes(cat);
                if (href) {
                  return (
                    <a key={cat} href={href} className="text-lg font-heading font-medium lift-hover flex items-center gap-1.5 text-cream">
                      {label}
                    </a>
                  );
                }
                return (
                  <button key={cat} onClick={() => { closeMenu(); if (!locked) window.dispatchEvent(new CustomEvent("open-bespoke-category", { detail: cat })); setTimeout(() => { const el = document.querySelector("#bespoke"); if (el) lenis ? lenis.scrollTo(el, { duration: 2, easing: t => 1 - Math.pow(1 - t, 4) }) : el.scrollIntoView({ behavior: "smooth" }); }, 50); }}
                    className={`text-lg font-heading font-medium lift-hover flex items-center gap-1.5 ${locked ? "text-cream/40" : "text-cream"}`}>
                    {label}
                    {locked && <Lock size={11} className="text-cream/35" />}
                  </button>
                );
              })}
            </div>
          </div>

          <a href="#process" onClick={scrollTo("#process", true)} className="mobile-link text-cream text-lg font-heading font-medium lift-hover">Process</a>

          <div className="mobile-link flex flex-col items-center gap-2">
            <span className="text-cream/40 text-xs uppercase tracking-[0.2em] font-detail">Catalogues</span>
            <div className="flex flex-col items-center gap-3">
              {CATALOGUES.map((cat) => (
                <button key={cat.label} onClick={() => { closeMenu(); setOpenCat(cat); }}
                  className="text-cream/70 text-lg font-heading font-medium lift-hover">
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <a href="#contact" onClick={scrollTo("#contact", true)} className="mobile-link text-cream text-lg font-heading font-medium lift-hover">Contact</a>

          <button onClick={() => { closeMenu(); setClientPreviewOpen(true); }}
            className="mobile-link flex items-center gap-2 text-cream/50 text-sm font-detail uppercase tracking-[0.2em] lift-hover mt-2">
            <Lock size={13} />
            Client Preview
          </button>

          <div className="mobile-link relative mt-4 inline-block">
            {quoteCount > 0 ? (
              <a href="#contact" onClick={scrollTo("#contact", true)} className="btn-quote nav-quote-pending px-8 py-3 text-cream font-semibold whitespace-nowrap select-none inline-flex items-center gap-2">
                Pending Quotes
                <span className="min-w-[20px] h-[20px] rounded-full bg-black/35 text-cream text-[11px] font-bold flex items-center justify-center px-1.5 leading-none tabular-nums">{quoteCount}</span>
              </a>
            ) : (
              <a href="#contact" onClick={scrollTo("#contact", true)} className="btn-quote px-8 py-3 text-cream/80 font-semibold whitespace-nowrap select-none">
                Request a Quote
              </a>
            )}
          </div>
        </div>
      </div>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      {openCat && (
        <Suspense fallback={null}>
          <CatPageViewer pages={openCat.pages} label={openCat.label} onClose={() => setOpenCat(null)} />
        </Suspense>
      )}
      {clientPreviewOpen && (
        <Suspense fallback={null}>
          <ClientPreview onClose={() => setClientPreviewOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
