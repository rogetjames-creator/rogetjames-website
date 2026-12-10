// Shared engine for the full-screen "The Range" overview galleries (Wall Art + Sculpture).
// Both pages call mountRangeGallery(opts) so they behave identically — only the data,
// label, current nav item and catalogue differ.
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { pieceSlug } from "./utils/pieceSlug.js";
import { netlifyImg } from "./utils/img";
import CatPageViewer from "./components/CatPageViewer";
import { RANGE_CSS } from "./components/rangeGalleryStyles";
import { PIECE_SIZES, SIZE_TIERS, MATERIAL_OPTIONS, priceFor, checkWA, getState, STATE_NAMES } from "./data/pricing";
import { loadBasket, saveBasket } from "./utils/quoteBasket";
import { loadPostcode, savePostcode } from "./utils/postcode";
import { PRICING_ON } from "./utils/pricingMode";
import { MEDIA_SUPPRESS } from "./utils/mediaUploads";
import { askedPosition } from "./utils/uploadPosition";
import { rangeSlug } from "./utils/rangeSlug";
import { altForPiece, altForSrc } from "./utils/imgAlt";

// The site's catalogues — single source of truth in src/catalogues.js, shared
// with the nav bar and the client vault so every catalogue UI stays identical.
import { CATALOGUES } from "./catalogues";

let _stylesInjected = false;

export function mountRangeGallery({ rootId, data, label, noun = "art", section, upClose = null, rangeWord = "Range", pricing = true, designPills = false, viewLabel = null, catalogue = null, aboutHtml = null, applications = null, designApplications = null, designText = null, descriptions = null, story = null, noPriceRanges = null, noButtonRanges = null, cortenOnly = false, basePath = null, bandTitle = null, catPill = true }) {
  // Ranges (by label) that show no prices/quote even in a priced gallery.
  const isNoPriceRange = (label) => !!(noPriceRanges && noPriceRanges.includes(label));
  // A piece with no details to show: untitled (Displays), marked noBtn, or in
  // a range listed in noButtonRanges (Custom Creations, uploads included).
  const noButton = (des, r) => !des.n || !!des.noBtn || !!(noButtonRanges && r && noButtonRanges.includes(r.label));
  const IMGS   = data.imgs.map((p) => netlifyImg(p, { w: 1200, q: 74 }));
  const THUMBS = data.imgs.map((p) => netlifyImg(p, { w: 220, q: 62 }));
  const RANGES = data.ranges;
  // Photo descriptions for Google — see src/utils/imgAlt.js. Nothing visible.
  const ALT_KIND = noun === "sculpture" ? "sculpture" : noun === "screen" ? "screen" : "wall";
  const altOf = (des, r, gi) => altForPiece(des.n, r && r.label, ALT_KIND, data.imgs[gi]);
  // Reserve one extra slot for the standalone "UP CLOSE" range (Wall Art only).
  // An "application" section (Gates, Fencing, …) is not a range of its own — it
  // is the same designs shown by what they are used for. It is never counted as
  // a range and never gets a range pill; it belongs under Applications only.
  const REAL_RANGES = RANGES.filter((r) => !r._app);
  const TOTAL = REAL_RANGES.length + (upClose ? 1 : 0);
  const DESIGN_TOTAL = REAL_RANGES.reduce((s, r) => s + ((r.designs ? r.designs.length : 0) || r.count || 0), 0);

  if (!_stylesInjected) {
    _stylesInjected = true;
    const s1 = document.createElement("style"); s1.textContent = RANGE_CSS; document.head.appendChild(s1);
    // Expand-only mode: hide every pricing/quote element so the detail sheet is
    // just the enlarged image + its name.
    const sNoPrice = document.createElement("style");
    // A price-free gallery hides sizes, pricing and the quote — but NOT the
    // "Used for" pills: they are the whole point of a screen's detail sheet.
    sNoPrice.textContent = ".no-price #qpill,.no-price .sh-sub,.no-price .sh-block,.no-price .gate,.no-price .sh-actions{display:none!important}"
      // …and only when there are uses to show. Wall Art has none, and the
      // empty "Used for" heading was showing on its price-free pieces.
      + ".no-price .sh-block.sh-apps:has(.sh-chip){display:block!important}"
      + ".sh-apps .sh-opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}"
      + ".sh-apps a.sh-chip{text-decoration:none}"
      + ".sh-apps a.sh-chip.sel{color:#f0d9b6;border-color:rgba(212,167,92,.85);background:rgba(158,113,52,.16)}"
      + ".sh-lab-alt{opacity:.55}"
      // A design's words, under its pills (Screens): readable, never dark or small.
      + ".sh-text{margin-top:26px;max-width:46ch}"
      + ".sh-text p{margin:0 0 14px;font-size:15px;line-height:1.65;color:rgba(242,240,233,.82)}"
      + ".sh-text p.spiel{font-size:16px;color:rgba(242,240,233,.92)}";
    document.head.appendChild(sNoPrice);
    const s2 = document.createElement("style");
    s2.textContent = `
.pill-cat{background:none;cursor:pointer;font-family:inherit}
.thumbs{padding:11px 2px}
.thumb{margin-top:0}
.mpanel::before{content:"";position:absolute;top:-14px;left:0;right:0;height:14px}
.mlabel{padding:8px 14px 4px;font-family:var(--font-detail,inherit);font-size:8.5px;letter-spacing:.24em;text-transform:uppercase;color:rgba(242,240,233,.4)}
.capline{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;align-self:center;max-width:100%}
.capline .dname{grid-column:2;text-align:center}
.capline .detail-btn{grid-column:3;justify-self:end}
@media(max-width:560px){.capline{grid-template-columns:1fr auto 1fr}.capline .detail-btn{padding:7px 12px}}
.rangepills{display:flex;flex-wrap:wrap;justify-content:center;gap:7px;max-width:880px;margin:0 auto 18px;padding:0 12px}
/* Screens: keep all category pills on one line on desktop (Wall Art's many ranges still wrap). */
@media(min-width:900px){.no-price .rangepills{max-width:1200px;flex-wrap:nowrap;gap:6px}}
/* Screens: the intro has a lot of content (7 categories + About/Applications/Designs),
   so reserve clearance below the fixed top bar and let it grow instead of pushing
   the logo mark up under the bar. */
.no-price .intro{height:auto;min-height:100vh;box-sizing:border-box;padding-top:74px;padding-bottom:34px}
.rpill{font-family:var(--font-detail,inherit);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:rgba(237,232,223,.72);background:rgba(237,232,223,.05);border:1px solid rgba(237,232,223,.2);border-radius:999px;padding:5px 12px;cursor:pointer;transition:color .18s,border-color .18s,background .18s;white-space:nowrap;line-height:1}
.rpill:hover{color:#fff;border-color:rgba(237,232,223,.55);background:rgba(237,232,223,.1)}
.rpill.upclose{border-color:rgba(158,113,52,.6);color:#d6b483}
.rpill.upclose:hover{border-color:rgba(158,113,52,.9);color:#f0d9b6}
.dpill.appx.empty{opacity:.45;cursor:default}
.rpill.rp-open{color:#f0d9b6;border-color:rgba(158,113,52,.7);background:rgba(158,113,52,.12)}
.designpills{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:840px;margin:-4px auto 16px;padding:0 12px}
.designpills:empty{display:none}
.dpill{font-family:var(--font-detail,inherit);font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:rgba(237,232,223,.62);background:rgba(237,232,223,.03);border:1px solid rgba(237,232,223,.14);border-radius:999px;padding:4px 11px;cursor:pointer;transition:color .18s,border-color .18s,background .18s;white-space:nowrap;line-height:1}
.dpill:hover{color:#fff;border-color:rgba(237,232,223,.5);background:rgba(237,232,223,.1)}
a.dpill{display:inline-block;text-decoration:none}
.dpill.active{color:#f0d9b6;border-color:rgba(158,113,52,.7);background:rgba(158,113,52,.1)}
.dtoggle-wrap{display:flex;justify-content:center;margin:-2px 0 12px}
.dtoggle-wrap:empty{display:none}
.dtoggle{cursor:pointer;letter-spacing:.16em}
.dtoggle:hover{background:transparent;border-color:rgba(158,113,52,1);color:#f0d9b6}
.designpills.collapsed{display:none}
.about-wrap,.app-wrap{display:flex;justify-content:center;margin:0 0 12px}
.about-wrap:empty,.app-wrap:empty{display:none}
.about-panel{max-width:660px;margin:0 auto 16px;padding:0 18px;font-family:var(--font-detail,inherit);font-size:14.5px;line-height:1.8;color:rgba(237,232,223,.78);text-align:center}
.about-panel .about-title{font-family:var(--font-heading,inherit);font-size:13px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#9e7134;margin:0 0 10px}
.apppills{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:720px;margin:-2px auto 14px;padding:0 12px}
.apppills.collapsed{display:none}
.appx{cursor:default}
.story-wrap{display:flex;justify-content:center;margin:0 0 14px}
.story-wrap:empty{display:none}
.story-btn{cursor:pointer;letter-spacing:.18em}
.story-btn:hover{background:transparent;border-color:rgba(158,113,52,1);color:#f0d9b6}
.storyov{position:fixed;inset:0;z-index:9000;background:rgba(0,0,0,.88);display:none;align-items:center;justify-content:center;padding:24px}
.storyov.open{display:flex}
.storysheet{background:#111;width:min(500px,92vw);max-height:90vh;overflow-y:auto;scrollbar-width:none;position:relative;border:1px solid rgba(242,240,233,.07);display:flex;flex-direction:column}
.storysheet::-webkit-scrollbar{display:none}
.storyclose{position:absolute;top:16px;right:16px;background:none;border:none;color:rgba(242,240,233,.35);cursor:pointer;font-size:18px;line-height:1;z-index:2}
.storyhero{position:relative;width:100%;height:200px;overflow:hidden;flex-shrink:0}
.storyhero img{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
.storyhero-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:rgba(0,0,0,.35)}
.storyhead{display:flex;align-items:center;gap:14px}
.storyhead .ln{display:block;width:60px;height:1.5px;background:rgba(242,240,233,.35)}
.storyhead .art,.storyhead2{font-family:var(--font-syne,inherit);font-weight:700;font-size:clamp(18px,3.5vw,26px);letter-spacing:.06em}
.storyhead .art{color:rgba(242,240,233,.85);white-space:nowrap}
.storyhead2{margin:0;line-height:1.05;text-align:center}
.storyhead2 .s1{color:rgba(242,240,233,.32)}.storyhead2 .s2{color:rgba(242,240,233,.55)}.storyhead2 .s3{color:rgba(242,240,233,.9)}
.storybody{padding:34px 40px 42px;display:flex;flex-direction:column;gap:18px}
.storybody p{font-family:var(--font-detail,inherit);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:rgba(242,240,233,.65);line-height:1.9;margin:0;text-align:center}
/* Screens (expand-only): fixed image box so it never resizes while browsing. */
.no-price .stage{flex:none;height:62vh}
.no-price .stage img{width:100%;height:100%;object-fit:contain}
.no-price .capline{display:flex;justify-content:center;align-items:center;gap:18px}
.p-desc{margin:8px 0 0;max-width:680px;font-family:var(--font-detail,inherit);font-size:12.5px;line-height:1.6;letter-spacing:.01em;color:rgba(237,232,223,.6)}
.no-price .sh-stage{flex:none;height:60vh}
.no-price .sh-stage img{width:100%;height:100%;max-height:none;object-fit:contain}`;
    document.head.appendChild(s2);
  }

  const cur = (s) => section === s ? " current" : "";
  document.getElementById(rootId).innerHTML = `<div class="top">
  <div class="nav-l">
    <div class="menu-wrap">
      <button class="burger" id="menuBtn" aria-label="Menu" aria-haspopup="true"><span></span><span></span><span></span></button>
      <div class="mpanel" id="menu" role="menu">
        <a class="mitem${cur("wall-art")}" href="/wall-art">Wall Art</a>
        <a class="mitem${cur("sculpture")}" href="/sculpture">Sculpture</a>
        <a class="mitem${cur("screens")}" href="/screens">Screens</a>
        <div class="mdiv"></div>
        <a class="mitem" href="/#bespoke">Bespoke</a>
        <a class="mitem" href="/#process">Process</a>
        <a class="mitem" href="/#contact">Contact</a>
        <div class="mdiv"></div>
        <a class="mitem" href="/perth">Perth</a>
        <a class="mitem" href="/melbourne">Melbourne</a>
        <div class="mdiv"></div>
        <div class="mlabel">Catalogues</div>
        <button class="mitem mcat" data-cat="0" type="button">Wall Art &amp; Screens</button>
        <button class="mitem mcat" data-cat="1" type="button">Sculpture, Light Features &amp; Mirrors</button>
        <button class="mitem mcat" data-cat="2" type="button">Dulux Colours</button>
        <button class="mitem mcat" data-cat="3" type="button">Interpon Colours</button>
      </div>
    </div>
    <a class="logo" href="/" aria-label="ROGETjames — home">ROGET<i>james</i></a>
  </div>
  <span class="now" id="now">${label} &middot; The ${rangeWord}</span>
  <div class="nav-r">
    <button class="qpill" id="qpill" aria-label="View your quote">Quote <span class="qnum" id="qnum">0</span></button>
    ${catPill ? `<button class="pill-cat" id="catBtn" type="button">${label} Catalogue</button>` : ""}
    <a class="x-esc" href="/" aria-label="Close — back to site">&#10005;</a>
  </div>
</div>

<section class="intro">
  <div class="intro-top">
    <div class="mark"><span class="fl l"></span><span class="fl r"></span><img src="${netlifyImg('/images/roj-logo.png',{w:240,q:90})}" alt="ROGETjames"></div>
    <span class="walllabel">${label}</span>
  </div>
  <div class="band">
    <div class="rule" aria-hidden="true"></div>
    <div class="win" aria-hidden="true"><div class="strip" id="introStrip"></div></div>
    <div class="rule" aria-hidden="true"></div>
    <div class="band-title"><p class="band-h">${bandTitle || `The <span class="w2">${rangeWord}</span>`}</p>${(typeof document !== "undefined" && document.querySelector("h1:not(.vh)")) ? "" : `<h1 class="vh">${String((typeof document !== "undefined" && document.title.split("|")[0].trim()) || label || "ROGETjames").replace(/&/g,"&amp;").replace(/</g,"&lt;")}</h1>`}</div>
  </div>
  <div class="intro-bot">
    <div class="about-wrap" id="aboutWrap"></div>
    <div class="about-panel" id="aboutPanel"></div>
    <div class="story-wrap" id="storyWrap"></div>
    <div class="rangepills" id="rangePills"></div>
    <div class="app-wrap" id="appWrap"></div>
    <div class="apppills" id="appPills"></div>
    <div class="dtoggle-wrap" id="dtoggleWrap"></div>
    <div class="designpills collapsed" id="designPills"></div>
    <p class="rangecount">${TOTAL} ranges${!pricing ? ` &middot; ${DESIGN_TOTAL} designs` : ""} &middot; scroll to browse &middot; hover to preview &middot; tap ${pricing ? (PRICING_ON ? "for details &amp; prices" : "for details") : "to view"}</p>
    <div class="chev">&#8964;</div>
  </div>
</section>

<main id="app"></main>

<button class="toTop" id="toTop">&#8593;&nbsp; Top</button>

<div class="ov" id="ov" role="dialog" aria-modal="true">
  <div class="sheet">
    <button class="close" id="ovClose" aria-label="Close">&#10005;</button>
    <div class="sh-media">
      <div class="sh-stage"><img id="ovImg" alt=""></div>
      <div class="sh-thumbs" id="ovThumbs"></div>
    </div>
    <div class="sh-info">
      <div class="sh-eyebrow" id="ovRange"></div>
      <h2 class="sh-name" id="ovName"></h2>
      <p class="sh-sub" id="ovSub"></p>
      <div class="sh-block sh-apps" id="ovApps" style="display:none">
        <div class="sh-lab" id="ovAppsLab">Used for</div>
        <div class="sh-opts" id="ovAppPills"></div>
      </div>
      <div class="sh-text" id="ovText" style="display:none"></div>
      <div class="sh-block">
        <div class="sh-lab">Sizes — made to order &middot; select one</div>
        <div class="sh-sizes" id="ovSizes"></div>
      </div>
      <div class="gate">
        <p class="glab">${PRICING_ON ? 'Pricing' : 'Finish'}</p>
        <p class="ghint" id="ghint">${PRICING_ON ? 'Choose a finish and enter your postcode to see pricing for your location.' : 'Choose a finish for your quote.'}</p>
        <div class="sh-opts gfin" id="ovFinish">
          ${cortenOnly ? '' : '<button class="sh-chip" data-fin="Aluminium — Powder Coated">Aluminium — Powder Coated</button>'}
          <button class="sh-chip" data-fin="Natural Corten Steel">Natural Corten Steel</button>
        </div>
        ${!PRICING_ON ? '' : `<form id="gateForm">
          <input id="pc" inputmode="numeric" maxlength="4" placeholder="Postcode" aria-label="Postcode" autocomplete="off">
          <button class="go" type="submit">Show pricing</button>
        </form>
        <p class="gerr" id="gerr"></p>
        <div class="pout" id="pout">
          <p class="pregion" id="pregion"></p>
          <div id="prows"></div>
          <p class="pnote">Prices for your area. Fixings &amp; freight to be confirmed.</p>
        </div>`}
      </div>
      <div class="sh-block sh-actions">
        <button class="addq" id="addQ" disabled>Add to quote</button>
        <p class="addq-hint" id="addqHint">Select a finish and a size to add to your quote.</p>
      </div>
    </div>
  </div>
</div>

<div class="qov" id="qov" role="dialog" aria-modal="true">
  <div class="qsheet">
    <div class="qhead"><h3>Your quote</h3><button class="close" id="qClose" aria-label="Close">&#10005;</button></div>
    <div class="qlist" id="qlist"></div>
    <div class="qfoot">
      <button class="qreq" id="qReq">Request quote &rarr;</button>
      <p class="qfnote">We'll prepare a quote for these pieces for your location.</p>
    </div>
  </div>
</div>

<div id="catRoot"></div>`;

  // Expand-only mode (pricing:false) — no sizes / postcode / prices / quote.
  // Tapping a design just opens the image large with its name.
  if (!pricing) document.getElementById(rootId).classList.add('no-price');

  try{history.scrollRestoration='manual';}catch{/* ignore */}

  // ---- One address per range ------------------------------------------------
  // Each range has its own address (/wall-art/birds). Arriving on one opens the
  // gallery at that range; scrolling from range to range keeps the address in
  // step, so the address bar always matches what's on screen and any range can
  // be linked to or shared. `basePath` off = old behaviour, nothing changes.
  const wantedSlug = (() => {
    if(!basePath) return null;
    const p = location.pathname.replace(/\/+$/,'');
    return p.startsWith(basePath + '/') ? p.slice(basePath.length + 1) : null;
  })();
  // True while a visitor who arrived on a range's own address is being settled
  // onto it — the address must not flick back to the gallery's own meanwhile.
  let landing = false;
  const pieceHref = (rangeLabel, name) => `${basePath}/${rangeSlug(rangeLabel)}/${pieceSlug(name)}`;
  // Which designs actually have a page. Ranges built from uploads (Fire
  // Sculptures, Displays) have none, so those get Enquire instead — sending
  // anyone to a page that was never written is a 404.
  let PAGES = null;
  fetch('/piece-pages.json', { cache: 'force-cache' })
    .then(r => (r.ok ? r.json() : null))
    .then(list => { if (Array.isArray(list)) { PAGES = new Set(list); relabel(); } })
    .catch(() => {});
  const hasPage = (rangeLabel, name) => !!(basePath && name && PAGES && PAGES.has(pieceHref(rangeLabel, name)));
  const relabelers = [];
  const crawlLinked = new Set();
  const relabel = () => relabelers.forEach(fn => fn());
  const setAddress = (slug) => {
    if(!basePath || landing) return;
    const next = slug ? `${basePath}/${slug}` : basePath;
    if(location.pathname.replace(/\/+$/,'') !== next){
      try{ history.replaceState(null,'',next + location.search + location.hash); }catch{/* ignore */}
    }
  };

  // Landing straight on a range means no jump to the top — that would throw the
  // visitor back to the intro before they've seen anything.
  if(!wantedSlug){
    // Open at the top — but only until the visitor does something. The page
    // finishes loading its photographs long after it is usable, and the old
    // "scroll to top on load" then yanked anyone who had already clicked a pill
    // and landed on a range back to the intro, untouched.
    try{ history.scrollRestoration='manual'; }catch{/* not supported */}
    window.scrollTo(0,0);
    let moved=false;
    const mark=()=>{ moved=true; };
    window.addEventListener('wheel',mark,{passive:true,once:true});
    window.addEventListener('touchstart',mark,{passive:true,once:true});
    window.addEventListener('keydown',mark,{once:true});
    document.addEventListener('click',mark,{capture:true,once:true});
    window.addEventListener('load',()=>{ if(!moved) window.scrollTo(0,0); });
  }
  const app=document.getElementById('app'), now=document.getElementById('now');
  const nowDefault = `${label} · The ${rangeWord}`;
  const twoTone = txt => txt.split(' ').map((w,i)=>`<span class="${i===0?'w1':'w2'}">${w}</span>`).join(' ');
  function ensureVisible(box, el){
    if(!box.classList.contains('of')) return;
    box.style.scrollBehavior = 'smooth';
    const l=box.scrollLeft, rr=l+box.clientWidth, a=el.offsetLeft, b=a+el.offsetWidth;
    if(b>rr) box.scrollTo({left:b-box.clientWidth+18});
    else if(a<l) box.scrollTo({left:a-18});
  }
  function fitThumbs(box){ const of=box.scrollWidth>box.clientWidth+2; box.classList.toggle('of',of); box.parentElement.classList.toggle('of',of); }
  const thumbBoxes=[], posterEls=[], capAligners=[], rangeHandles=[];
  function buildRange(r,ri){
    const sec=document.createElement('section');
    sec.className='poster'; sec.dataset.label=r.label; sec.dataset.idx=(ri+1);
    const idx=String(ri+1).padStart(2,'0'), tot=String(TOTAL).padStart(2,'0');
    const head=r._app?`<span class="p-idx">Used for</span>`:`<span class="p-idx">${idx}<span class="of"> / ${tot}</span></span>`;
    sec.innerHTML=`
      <div class="p-head">
        ${head}
        <h2 class="p-name">${twoTone(r.label)}</h2>
        <span class="p-count">${r.count} design${r.count!==1?'s':''}</span>
      </div>
      ${descriptions && descriptions[r.label] ? `<p class="p-desc">${descriptions[r.label]}</p>` : ''}
      <div class="stage"><img alt=""></div>
      <div class="capline"><span class="dname"></span>${basePath
        ? `<a class="detail-btn" href="${basePath}">${(pricing && !isNoPriceRange(r.label)) ? (PRICING_ON ? "Details &amp; prices" : "Details") : (viewLabel || "View")} &rarr;</a>`
        : `<button class="detail-btn" type="button">${viewLabel || "View"} &rarr;</button>`}</div>
      <div class="thumbs-wrap"><div class="thumbs"></div></div>`;
    const stImg=sec.querySelector('.stage img'), dn=sec.querySelector('.dname'), tw=sec.querySelector('.thumbs');
    const capline=sec.querySelector('.capline');
    const detailBtn=sec.querySelector('.detail-btn');
    // Displays have no button — the photograph itself opens larger. So does a
    // piece marked noBtn (Custom Creations): titled, but no details to show.
    stImg.addEventListener('click',()=>{
      const d=r.designs[curP.d];
      if(d && noButton(d,r)) openDetail(ri,curP.d,curP.v);
    });
    function alignCap(){ const w=stImg.getBoundingClientRect().width; if(w>4) capline.style.width=Math.round(w)+'px'; }
    capAligners.push(alignCap);
    let curP={d:0,v:0};
    // Once the list of real pages has arrived, the button's wording is settled.
    relabelers.push(()=>show(curP.d,curP.v));
    // Search engines follow links, not clicks: the gallery only ever linked to
    // the ONE piece on show in each range, so most piece pages and every range
    // page could not be reached from /wall-art or /sculpture. A list of real
    // links to the range page and each of its piece pages, read by crawlers and
    // screen readers, invisible on screen (nothing about the design changes).
    if(basePath){
      relabelers.push(()=>{
        if(sec.querySelector('nav.crawl')) return;
        // A design shown in two ranges (e.g. VITAE GREN) is linked once, at its
        // first range — the address its page names as the real one (canonical).
        const links=r.designs.filter(d=>d.n && hasPage(r.label,d.n) && !crawlLinked.has(d.n))
          .map(d=>{ crawlLinked.add(d.n); return `<a href="${pieceHref(r.label,d.n)}">${d.n} — ${r.label}</a>`; });
        const nav=document.createElement('nav');
        nav.className='crawl'; nav.setAttribute('aria-label',`${r.label} pieces`);
        nav.style.cssText='position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
        if(!links.length) return; // no pages written for this range (e.g. upload-only ranges)
        nav.innerHTML=`<a href="${basePath}/${rangeSlug(r.label)}">${r.label}</a>${links.join('')}`;
        sec.appendChild(nav);
      });
    }
    function show(dd,vv){
      curP={d:dd,v:vv};
      const des=r.designs[dd];
      const gi=des.imgs[vv];
      if(!pricing){
        // Screens: crisp images only — no blurry thumbnail placeholder. Full-res
        // images are preloaded per range, so this is normally cached and shows
        // instantly; otherwise the current sharp image stays up until the next has
        // fully loaded (never blurry, never blank mid-browse).
        const full=new Image();
        full.onload=()=>{ if(curP.d===dd && curP.v===vv){ stImg.src=IMGS[gi]; stImg.style.opacity=1; alignCap(); } };
        full.src=IMGS[gi];
        if(full.complete && full.naturalWidth){ stImg.src=IMGS[gi]; stImg.style.opacity=1; alignCap(); }
      } else {
        stImg.style.opacity=0;
        requestAnimationFrame(()=>{ stImg.src=IMGS[gi]; stImg.alt=altOf(des,r,gi); stImg.onload=()=>{ stImg.style.opacity=1; alignCap(); }; });
      }
      const extra=des.imgs.length>1?` &middot; ${vv+1}/${des.imgs.length}`:'';
      dn.innerHTML=`<b>${des.n}</b>${extra}`;
      // A design flagged no-price (e.g. a view-only uploaded photo) shows "View"
      // instead of "Details & prices", even inside a priced range.
      if(detailBtn){
        // Displays are photographs with no title, no size and no price — no
        // button, the photograph itself opens larger.
        detailBtn.style.display = noButton(des,r) ? 'none' : '';
        stImg.style.cursor = noButton(des,r) ? 'zoom-in' : '';
        const viewOnly=isNoPriceRange(r.label)||des.noPrice;
        // No page written for this one — there is nothing to show but a
        // conversation, so say so rather than "View".
        const noPage=basePath && des.n && PAGES && !hasPage(r.label,des.n);
        detailBtn.innerHTML=(noPage?'Enquire':(pricing?(viewOnly?(viewLabel||'View'):(PRICING_ON?'Details &amp; prices':'Details')):(viewLabel||'View')))+' &rarr;';
        // A real address, not a click handler — a search engine follows links,
        // it cannot press buttons. Every design page was invisible to Google
        // because this was a <button>.
        if(basePath && detailBtn.tagName === 'A'){
          detailBtn.href = (des.n && hasPage(r.label,des.n)) ? pieceHref(r.label,des.n) : '/#contact';
        }
      }
      let act=null;
      tw.querySelectorAll('.thumb').forEach(t=>{const on=(+t.dataset.d===dd&&+t.dataset.v===vv);t.classList.toggle('active',on);if(on)act=t;});
      if(act) ensureVisible(tw,act);
    }
    function addThumb(dd,vv,extraCls){
      const t=document.createElement('div');
      t.className='thumb'+(vv>0?' var':'')+(extraCls?(' '+extraCls):''); t.dataset.d=dd; t.dataset.v=vv; t.title=r.designs[dd].n;
      const im=document.createElement('img'); im.loading='lazy'; im.decoding='async'; im.src=THUMBS[r.designs[dd].imgs[vv]]; im.alt=altOf(r.designs[dd],r,r.designs[dd].imgs[vv]); t.appendChild(im);
      // Hover only swaps the big picture once the pointer SETTLES on a thumb.
      // Sweeping across the strip on the way to "Details & prices" used to swap
      // the design out from under the click; a short dwell stops that, and the
      // swap is still instant on a click or a tap.
      let dwell = null;
      const clearDwell = () => { if (dwell) { clearTimeout(dwell); dwell = null; } };
      t.addEventListener('mouseenter', () => { clearDwell(); dwell = setTimeout(() => show(dd, vv), 130); });
      t.addEventListener('mouseleave', clearDwell);
      t.addEventListener('click', () => { clearDwell(); show(dd, vv); });
      tw.appendChild(t);
      return t;
    }
    r.flat.forEach(([dd,vv])=>addThumb(dd,vv));
    // Desktop: the strip has a hidden scrollbar and the page is vertical
    // scroll-snap, so a plain mouse wheel can't reach the overflow thumbs.
    // Translate vertical wheel into horizontal strip scroll when it overflows.
    // The strip is set to scroll smoothly, which makes a wheel feel sluggish —
    // every notch animates. Wheel steps go straight to the scroll position, and
    // travel further per notch, so a long strip crosses quickly.
    const WHEEL_STEP = 2.6;
    tw.addEventListener('wheel', e => {
      if(!tw.classList.contains('of')) return;
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if(!d) return;
      tw.style.scrollBehavior = 'auto';
      tw.scrollLeft += d * WHEEL_STEP; e.preventDefault();
    }, { passive:false });
    // Screens: hover near either end of the thumb strip and it glides that way,
    // faster the closer to the edge — no need to fight the wheel near the ends.
    if(!pricing){
      let raf=null, dir=0;
      // Calm glide: barely moves as the pointer enters the edge zone and
      // builds gently to ~5px a frame at the very edge. Timed by the clock,
      // not the screen refresh, so 120Hz displays don't run double speed.
      // The strip's own smooth-scroll is turned off while it glides.
      const EDGE=150, MAX=5;
      const speed=(t)=>0.4 + t*t*MAX;                  // t: 0 at the inner limit, 1 at the edge
      let pos=0, last=0;
      const loop=(now)=>{
        if(!dir){ raf=null; last=0; return; }
        const f = last ? Math.min((now-last)/16.67, 3) : 1; last=now;
        if(Math.abs(tw.scrollLeft-pos) > 2) pos=tw.scrollLeft;   // picked up after a wheel/drag
        pos=Math.max(0, Math.min(tw.scrollWidth-tw.clientWidth, pos + dir*f));
        tw.scrollLeft=pos; raf=requestAnimationFrame(loop);
      };
      tw.addEventListener('mousemove', e => {
        if(!tw.classList.contains('of')){ dir=0; return; }
        const r2=tw.getBoundingClientRect(), x=e.clientX-r2.left;
        if(x < EDGE)              dir = -speed((EDGE-x)/EDGE);
        else if(x > r2.width-EDGE) dir =  speed((x-(r2.width-EDGE))/EDGE);
        else                       dir = 0;
        if(dir){ tw.style.scrollBehavior='auto'; if(!raf) raf=requestAnimationFrame(loop); }
      });
      tw.addEventListener('mouseleave', ()=>{ dir=0; pos=0; tw.style.scrollBehavior=''; });
    }
    function step(dir){
      const i=r.flat.findIndex(([d,v])=>d===curP.d&&v===curP.v);
      const n=(i+dir+r.flat.length)%r.flat.length;
      const [nd,nv]=r.flat[n]; show(nd,nv);
    }
    // Mobile: finger-swipe the big image left/right to browse; tap = next.
    let _sx=0,_sy=0,_swiped=false;
    const stage=sec.querySelector('.stage');
    stage.addEventListener('touchstart',e=>{ const t=e.changedTouches[0]; _sx=t.clientX; _sy=t.clientY; _swiped=false; },{passive:true});
    stage.addEventListener('touchend',e=>{ const t=e.changedTouches[0], dx=t.clientX-_sx, dy=t.clientY-_sy;
      if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(dy)*1.4){ _swiped=true; step(dx<0?1:-1); } },{passive:true});
    stImg.addEventListener('click',()=>{ if(_swiped){ _swiped=false; return; } step(1); });
    sec.querySelector('.detail-btn').addEventListener('click',(e)=>{
      // With a basePath the button IS a link — let the browser follow it.
      // Galleries without pages of their own (Screens) keep the popup.
      if(basePath) return;
      e.preventDefault();
      openDetail(ri,curP.d,curP.v);
    });
    app.appendChild(sec); posterEls.push(sec); thumbBoxes.push(tw);
    const [d0,v0]=r.flat[0];
    // Eagerly load the first couple of ranges' hero images; defer the rest until
    // they near the viewport so the page isn't fetching everything at once on load.
    // (No bulk full-res preload — the stage keeps the previous sharp image until the
    // next has loaded, so browsing stays crisp without flooding the network.)
    if(ri<2) show(d0,v0); else sec._initStage=()=>show(d0,v0);
    fitThumbs(tw);
    return { r, ri, sec, tw, show, addThumb, fit:()=>fitThumbs(tw) };
  }
  RANGES.forEach((r,ri)=>{ rangeHandles.push(buildRange(r,ri)); });

  // Range-title pills under the intro — click one to jump to that range.
  const pillWrap=document.getElementById('rangePills');
  function addPill(text,targetEl,cls){
    if(!pillWrap) return null;
    const b=document.createElement('button'); b.type='button'; b.className='rpill'+(cls?(' '+cls):''); b.textContent=text;
    b.addEventListener('click',()=>{
      // Moving to a category or an application leaves no design selected — the
      // design pill used to stay lit, so the page read as stuck on it.
      if(window.__clearDesignPill) window.__clearDesignPill();
      targetEl.scrollIntoView({behavior:'smooth',block:'start'});
    });
    pillWrap.appendChild(b); return b;
  }
  rangeHandles.forEach(h=>{ if(!h.r._app) addPill(h.r.label,h.sec); });

  // Screens: the About spiel sits open above the categories — no button.
  if(aboutHtml){
    const panel=document.getElementById('aboutPanel');
    if(panel) panel.innerHTML=aboutHtml;
  }
  // Screens: "Applications" pill row below the categories — opens the ways a design is used.
  if(applications && applications.length){
    const pills=document.getElementById('appPills'), wrap=document.getElementById('appWrap');
    if(pills&&wrap){
      applications.forEach(a=>{
        const text=typeof a==='string'?a:a.label, href=typeof a==='string'?null:a.href;
        // A real link when the application has a page of its own — Google follows
        // links, not buttons. Clicking still scrolls to that application's range
        // in the gallery when it has photos here; an application with no photos
        // in the gallery yet opens its page instead of sitting dead.
        const b=document.createElement(href?'a':'button');
        if(href) b.href=href; else b.type='button';
        b.className='dpill appx'; b.textContent=text;
        // Look the range up at CLICK time, not now — a range that arrives late
        // (uploads still loading) must still be jumped to, not navigated past.
        const findTarget=()=>rangeHandles.find(h=>String(h.r.label).toLowerCase()===String(text).toLowerCase());
        b.addEventListener('click',(e)=>{
          if(e.metaKey||e.ctrlKey||e.shiftKey) return;
          // A plain click NEVER leaves the gallery — the link is there for
          // Google and for opening the page deliberately in a new tab.
          e.preventDefault();
          // Choosing an application means no single design is selected any
          // more; the design pill used to stay lit and the page read as stuck.
          if(window.__clearDesignPill) window.__clearDesignPill();
          pills.querySelectorAll('.appx.active').forEach(x=>x.classList.remove('active'));
          b.classList.add('active');
          const target=findTarget();
          if(target) landOn(target.sec);
        });
        if(!href && !findTarget()){ b.classList.add('empty'); b.disabled=true; }
        pills.appendChild(b);
      });
    }
  }
  // Screens: "The Art of Shadows & Light" story — a pill that lives inside the About
  // panel and opens a popup, same story as the live /screens gallery.
  if(story){
    const wrap=document.getElementById('aboutPanel') || document.getElementById('storyWrap');
    if(wrap){
      const trigger=document.createElement('button'); trigger.type='button'; trigger.className='rpill dtoggle story-btn';
      trigger.textContent=story.label||'The Art of Shadows & Light';
      trigger.style.marginTop='18px';
      wrap.appendChild(trigger);
      const ov=document.createElement('div'); ov.className='storyov';
      ov.innerHTML=`<div class="storysheet">
        <button class="storyclose" aria-label="Close">&#10005;</button>
        <div class="storyhero">${story.posterImg?`<img src="${netlifyImg(story.posterImg,{w:900,q:80})}" alt="ROGETjames architectural screens">`:''}
          <div class="storyhero-ov">
            <div class="storyhead"><span class="ln"></span><span class="art">The Art Form</span><span class="ln"></span></div>
            <p class="storyhead2"><b class="s1">Shadows </b><b class="s2">&amp; </b><b class="s3">Light</b></p>
          </div>
        </div>
        <div class="storybody">${story.lead?`<p>${story.lead}</p>`:''}${(story.paras||[]).map(p=>`<p>${p}</p>`).join('')}</div>
      </div>`;
      document.body.appendChild(ov);
      const openStory=()=>{ ov.classList.add('open'); document.body.classList.add('locked'); };
      const closeStory=()=>{ ov.classList.remove('open'); document.body.classList.remove('locked'); };
      trigger.addEventListener('click',openStory);
      ov.addEventListener('click',e=>{ if(e.target===ov) closeStory(); });
      ov.querySelector('.storyclose').addEventListener('click',closeStory);
      document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeStory(); });
    }
  }

  // A second pill row lists EVERY design title, sitting directly under the range
  // pills. Click a design pill and that design opens in the popup on its own —
  // its photos, its name and the range it belongs to — so you always know where
  // you are, and closing puts you back exactly where you were.
  if(designPills){
    const dpWrap=document.getElementById('designPills');
    if(dpWrap){
      // One pill per design, A–Z. A design that sits in several sections was
      // getting a pill for each — VIASI three times, WATTLE three times — and
      // in whatever order the sections happened to fall.
      // Anything that moves you away from a single design calls this.
      window.__clearDesignPill=()=>dpWrap.querySelectorAll('.dpill.active').forEach(x=>x.classList.remove('active'));
      const byName=new Map();
      rangeHandles.forEach((handle)=>{
        handle.r.designs.forEach((des,di)=>{
          if(des._upclose) return;
          if(!des.n) return;   // untitled pieces (Displays) get no pill
          const key=String(des.n).trim().toLowerCase();
          // A design in several sections had its pill bound to whichever section
          // happened to come first. AUDA sits in The Indies with two photographs
          // and under Dividers with one, so the pill could open the single-photo
          // copy and look like the other had vanished. Bind to the copy that
          // carries the most.
          const prev=byName.get(key);
          if(!prev || (des.imgs?des.imgs.length:0) > (prev.des.imgs?prev.des.imgs.length:0)){
            byName.set(key,{name:String(des.n).trim(),handle,di,des});
          }
        });
      });
      [...byName.values()]
        .sort((a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base'}))
        .forEach(({name,handle,di,des})=>{
          const b=document.createElement('button'); b.type='button'; b.className='dpill'; b.textContent=name;
          b.addEventListener('click',()=>{
            dpWrap.querySelectorAll('.dpill').forEach(x=>x.classList.toggle('active',x===b));
            // Keep the range behind the popup in step, so closing lands on it.
            handle.show(di,0);
            if(des.n && hasPage(handle.r.label,des.n)){ window.location.assign(pieceHref(handle.r.label,des.n)); return; }
            if(basePath){ window.location.assign('/#contact'); return; }
            openDetail(handle.ri,di,0);
          });
          dpWrap.appendChild(b);
        });
      // "Designs" toggle — the pill list is collapsed by default (saves space) and
      // expands under the category pills when clicked.
      const tog=document.createElement('button'); tog.type='button'; tog.className='rpill dtoggle';
      const syncTog=()=>{ tog.textContent='Designs '+(dpWrap.classList.contains('collapsed')?'▾':'▴'); };
      syncTog();
      tog.addEventListener('click',()=>{ dpWrap.classList.toggle('collapsed'); syncTog(); });
      const togWrap=document.getElementById('dtoggleWrap'); if(togWrap) togWrap.appendChild(tog);
    }
  }

  // Preload each deferred range's hero image just before it scrolls into view.
  const preloadIO = new IntersectionObserver((es)=>{
    es.forEach((e)=>{ if(e.isIntersecting && e.target._initStage){ e.target._initStage(); e.target._initStage=null; } });
  }, { rootMargin: '900px 0px' });
  posterEls.forEach((s)=>{ if(s._initStage) preloadIO.observe(s); });
  window.addEventListener('resize',()=>{ thumbBoxes.forEach(fitThumbs); capAligners.forEach(f=>f()); });
  requestAnimationFrame(()=>thumbBoxes.forEach(fitThumbs));

  const strip=document.getElementById('introStrip');
  if(strip){
    const TILE=220; // 208px tile + 12px gap
    // Wall Art (many ranges) keeps its range-cover strip; small collections (Sculpture) use
    // every image so the row is just as full — same tiles, gaps and speed as Wall Art.
    const shuffle=(a)=>{ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
    const paths = RANGES.length>=8
      ? RANGES.map(r=>{const [d,v]=r.flat[0];return data.imgs[r.designs[d].imgs[v]];})
      : shuffle(data.imgs.slice()).slice(0,20);   // small collections: capped random mix (don't load the whole set on top of the page)
    const covers = paths.map(p=>netlifyImg(p,{w:640,q:82}));
    // Pad one "half" so it's wider than the screen — the -50% loop then runs seamlessly (circular),
    // never showing an empty gap when there are only a few images.
    const minHalf=Math.max(covers.length, Math.ceil((window.innerWidth*1.4)/TILE)+1);
    let half=[]; while(half.length<minHalf) half=half.concat(covers);
    // Strip photos take this gallery's own descriptions (screen, sculpture or wall art),
    // so a Screens photo is never described with the shared wall-art fallback.
    const altByCover=new Map(); RANGES.forEach(r=>(r.designs||[]).forEach(d=>(d.imgs||[]).forEach(gi=>{const k=netlifyImg(data.imgs[gi],{w:640,q:82}); if(!altByCover.has(k)) altByCover.set(k, altOf(d,r,gi));})));
    half.concat(half).forEach(src=>{const el=document.createElement('div');el.className='tile';const im=document.createElement('img');im.loading='lazy';im.src=src;im.alt=altByCover.get(src)||altForSrc(src);el.appendChild(im);strip.appendChild(el);});
    // Constant scroll speed (~80px/s) regardless of tile count — so it never crawls.
    strip.style.animationDuration=Math.max(24,Math.round((half.length*TILE)/80))+'s';
  }

  const menu=document.getElementById('menu'), menuBtn=document.getElementById('menuBtn'), menuWrap=menuBtn.parentElement;
  const openMenu=()=>{ menu.classList.add('open'); menuBtn.classList.add('open'); };
  const closeMenu=()=>{ menu.classList.remove('open'); menuBtn.classList.remove('open'); };
  let menuTimer;
  const scheduleClose=()=>{ clearTimeout(menuTimer); menuTimer=setTimeout(closeMenu,520); };
  const cancelClose=()=>clearTimeout(menuTimer);
  menuBtn.addEventListener('click',e=>{ e.stopPropagation(); menu.classList.contains('open')?closeMenu():openMenu(); });
  // open on hover (desktop); a transparent CSS bridge + close-delay keep it open across the gap
  menuWrap.addEventListener('mouseenter',()=>{ cancelClose(); openMenu(); });
  menuWrap.addEventListener('mouseleave',scheduleClose);
  menu.addEventListener('mouseenter',cancelClose);
  menu.addEventListener('mouseleave',scheduleClose);
  document.addEventListener('click',e=>{ if(!menu.contains(e.target)&&!menuBtn.contains(e.target)) closeMenu(); });
  menu.querySelectorAll('.mcat').forEach(btn=>btn.addEventListener('click',()=>openCat(+btn.dataset.cat)));

  const ov=document.getElementById('ov'), ovImg=document.getElementById('ovImg'),
        ovThumbs=document.getElementById('ovThumbs'), ovName=document.getElementById('ovName'),
        ovRange=document.getElementById('ovRange'), ovSub=document.getElementById('ovSub'),
        ovFinish=document.getElementById('ovFinish'), ovSizes=document.getElementById('ovSizes'),
        addQ=document.getElementById('addQ'), addqHint=document.getElementById('addqHint'),
        gateForm=document.getElementById('gateForm'), pc=document.getElementById('pc'),
        gerr=document.getElementById('gerr'), pout=document.getElementById('pout'), ghint=document.getElementById('ghint'),
        pregion=document.getElementById('pregion'), prows=document.getElementById('prows');
  const qpill=document.getElementById('qpill'), qnum=document.getElementById('qnum'),
        qov=document.getElementById('qov'), qlist=document.getElementById('qlist');
  let selFinish=null, selSize=null, curDes=null, curRange='', curImg='', quote=loadBasket(), curTiers=[], postcodeInfo=loadPostcode();
  const pcLocked = ()=> !!(postcodeInfo && postcodeInfo.postcode);
  const matId = ()=> /corten/i.test(selFinish||'') ? 'corten' : 'aluminium';
  const regionOf = (info)=> STATE_NAMES[info.state] || info.state || 'Australia';
  function setOvImg(des,vv,r){ ovImg.src=IMGS[des.imgs[vv]]; ovImg.alt=altForPiece(des.n, (r&&r.label)||curRange, ALT_KIND, data.imgs[des.imgs[vv]]); curImg=THUMBS[des.imgs[vv]]; ovThumbs.querySelectorAll('.sh-th').forEach((t,j)=>t.classList.toggle('active',j===vv)); markApps(des, data.imgs[des.imgs[vv]]); }
  // Light up the use that the photograph on screen actually shows — look at the
  // gate photo and Gates lifts; step to the fence shot and Fencing lifts.
  function markApps(des,src){
    if(!designApplications) return;
    const row=document.getElementById('ovAppPills'); if(!row) return;
    const apps=designApplications(des.n,src)||[];
    const on=new Set(apps.filter(a=>a.on).map(a=>a.label));
    row.querySelectorAll('.sh-chip').forEach(el=>el.classList.toggle('sel',on.has(el.dataset.app)));
  }
  function renderPrices(){
    if(!PRICING_ON || !pout) return;
    if(!pcLocked() || !selFinish){ pout.style.display='none'; return; }
    const isWA=postcodeInfo.isWA, mid=matId();
    pregion.textContent = regionOf(postcodeInfo) + ' — ' + selFinish;
    prows.innerHTML = curTiers.map(t=>{
      const p=priceFor(t,mid,isWA);
      return `<div class="prow"><span>${t.label}${t.label!==t.dims?' &middot; '+t.dims:''}</span><b>${p?('A$'+p.toLocaleString()):'POA'}</b></div>`;
    }).join('');
    pout.style.display='block';
  }
  function updateAddState(){
    const ok=selFinish&&selSize!=null;
    addQ.disabled=!ok;
    addqHint.textContent = ok ? 'Add this design, finish and size to quote.'
      : !selFinish ? 'Select a finish to add to your quote.' : 'Select a size to add to your quote.';
  }
  ovFinish.querySelectorAll('.sh-chip').forEach(c=>c.addEventListener('click',()=>{
    selFinish=c.dataset.fin;
    ovFinish.querySelectorAll('.sh-chip').forEach(x=>x.classList.toggle('sel',x===c));
    if(gerr) gerr.textContent=''; updateAddState();
    renderPrices();
  }));
  ovSizes.addEventListener('click',(e)=>{
    const b=e.target.closest('.sh-size'); if(!b) return;
    selSize=+b.dataset.i;
    ovSizes.querySelectorAll('.sh-size').forEach(x=>x.classList.toggle('sel',x===b));
    updateAddState();
  });
  function gateSetup(){
    if(!PRICING_ON || !pout) return;
    pout.style.display='none'; gerr.textContent='';
    if(pcLocked()){
      gateForm.style.display='none';
      ghint.textContent = `Prices for ${regionOf(postcodeInfo)}. Choose a finish.`;
    } else {
      gateForm.style.display='flex'; pc.value='';
      ghint.textContent = 'Choose a finish, then enter your postcode to see pricing for your area.';
    }
  }
  // Jumping to a section can drift as photographs above it finish loading and
  // change the page height. Land, then correct twice while the veil is up.
  function landOn(sec){
    const go=()=>sec.scrollIntoView({block:'start'});
    go(); requestAnimationFrame(go);
    setTimeout(go,120); setTimeout(go,260);
  }
  function openDetail(ri,dd,vv){
    const des=RANGES[ri].designs[dd];
    ovRange.textContent=RANGES[ri].label; ovName.textContent=des.n;
    ovSub.textContent=des.imgs.length>1?`${des.imgs.length} images`:`Laser-cut ${noun}`;
    ovThumbs.innerHTML='';
    des.imgs.forEach((gi,j)=>{const t=document.createElement('div');t.className='sh-th';const im=document.createElement('img');im.loading='lazy';im.decoding='async';im.src=THUMBS[gi];im.alt=altOf(des,RANGES[ri],gi);t.appendChild(im);
      t.addEventListener('click',()=>setOvImg(des,j));
      // Run the cursor across the thumbs and the main image follows — a short
      // dwell first, so passing over them on the way somewhere else does nothing.
      let dwell=null;
      t.addEventListener('mouseenter',()=>{ dwell=setTimeout(()=>setOvImg(des,j),110); });
      t.addEventListener('mouseleave',()=>{ clearTimeout(dwell); });
      ovThumbs.appendChild(t);});
    setOvImg(des,vv||0,RANGES[ri]);
    curDes=des; curRange=RANGES[ri].label;
    // Screens: the ways THIS design is used — click one to see every design
    // used that way. Real links, so each application page is reachable.
    // Screens: James's words for the design, then the facts from its captions.
    { const box=document.getElementById('ovText');
      if(box){ const t=designText?designText(des.n):null;
        const esc=(x)=>String(x).replace(/&/g,'&amp;').replace(/</g,'&lt;');
        box.innerHTML=t?((t.spiel?`<p class="spiel">${esc(t.spiel)}</p>`:'')+(t.intro?`<p>${esc(t.intro)}</p>`:'')):'';
        box.style.display=box.innerHTML?'block':'none'; } }
    if(designApplications){
      const apps=designApplications(des.n)||[];
      const box=document.getElementById('ovApps'), row=document.getElementById('ovAppPills');
      if(box&&row){
        row.innerHTML='';
        apps.forEach(a=>{
          const el=document.createElement('a'); el.className='sh-chip'; el.dataset.app=a.label; el.textContent=a.label;
          // The link points at this design ON that application's page, so a
          // shared link (and Google) lands on Vuelta's pergola, not the top.
          el.href=a.href+'#'+String(des.n||'').trim().toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
          const target=rangeHandles.find(h=>String(h.r.label).toLowerCase()===String(a.label).toLowerCase());
          // The pill takes you to THIS design used that way — Vuelta's pergola,
          // not the top of the pergolas section.
          const dIn=target?target.r.designs.findIndex(x=>String(x.n||'').trim().toLowerCase()===String(des.n||'').trim().toLowerCase()):-1;
          el.addEventListener('click',(e)=>{
            if(e.metaKey||e.ctrlKey||e.shiftKey) return;
            e.preventDefault();                      // never jump off the gallery
            if(!target||dIn<0) return;
            // Move behind the popup — solid black, no scrolling to watch — then
            // lift it: you are in that application's full range, standing on the
            // photograph that took you there.
            ov.classList.add('switching');
            target.show(dIn,0);
            landOn(target.sec);
            setTimeout(()=>{ closeDetail(); ov.classList.remove('switching'); },320);
          });
          row.appendChild(el);
        });
        // "view as" only when there is somewhere else to go — a design used
        // one way says what it is used for and leaves it there.
        const lab=document.getElementById('ovAppsLab');
        if(lab) lab.textContent='View';
        box.style.display=apps.length?'':'none';
        markApps(des, data.imgs[des.imgs[vv||0]]);
      }
    }
    // NEVER invent a size. A design with no measurements on record shows no
    // sizes at all — the old fallback filled in a generic 600x400/900x600/
    // 1200x800 and presented it as that piece's real dimensions.
    curTiers = PIECE_SIZES[des.pk||des.n] || [];
    ovSizes.innerHTML = curTiers.map((t,i)=>`<button class="sh-size${i===0?' sel':''}" data-i="${i}"><span><b>${t.label}</b></span><span>${t.dims}</span></button>`).join('');
    // No measurements on record → hide the size block entirely rather than guess.
    const sizeBlock = ovSizes.closest('.sh-block');
    if (sizeBlock) sizeBlock.style.display = curTiers.length ? '' : 'none';
    selFinish=null; ovFinish.querySelectorAll('.sh-chip').forEach(x=>x.classList.remove('sel'));
    selSize = curTiers.length ? 0 : null;
    addQ.classList.remove('added'); addQ.textContent='Add to quote';
    gateSetup(); updateAddState();
    // Price-free range: hide the sizes/gate/quote in the detail sheet — just image + name.
    ov.classList.toggle('no-price', isNoPriceRange(RANGES[ri].label) || !!des.noPrice);
    ov.classList.add('open'); document.body.classList.add('locked');
  }
  function closeDetail(){ ov.classList.remove('open'); document.body.classList.remove('locked'); }
  document.getElementById('ovClose').addEventListener('click',closeDetail);
  ov.addEventListener('click',e=>{ if(e.target===ov) closeDetail(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeDetail(); closeQuote(); closeCat(); menu.classList.remove('open'); menuBtn.classList.remove('open'); } });
  if(gateForm) gateForm.addEventListener('submit',e=>{
    e.preventDefault();
    if(!selFinish){ gerr.textContent='Select a finish first.'; return; }
    const v=(pc.value||'').trim();
    if(!/^\d{4}$/.test(v)){ gerr.textContent='Enter a 4-digit Australian postcode.'; return; }
    postcodeInfo = { postcode:v, isWA:checkWA(v), state:getState(v), isAdmin:false };
    savePostcode(postcodeInfo);
    gerr.textContent=''; gateForm.style.display='none';
    ghint.textContent = `Prices for ${regionOf(postcodeInfo)}. Choose a finish.`;
    renderPrices();
  });

  function updateQpill(){ qnum.textContent=quote.length; qpill.classList.toggle('show',quote.length>0); }
  addQ.addEventListener('click',()=>{
    if(!selFinish||selSize==null) return;
    const t=curTiers[selSize];
    const material=MATERIAL_OPTIONS.find(m=>m.id===matId());
    const dup=quote.some(q=>q.name===curDes.n && q.size?.id===t.id && q.material?.id===material?.id);
    if(!dup){
      quote.push({ id:`${curDes.n}-${Date.now()}`, name:curDes.n, series:curRange, size:t, material, img:curImg });
      saveBasket(quote); updateQpill();
    }
    addQ.classList.add('added'); addQ.textContent='Added to quote ✓';
    setTimeout(closeDetail,900);
  });
  function renderQuote(){
    if(!quote.length){ qlist.innerHTML='<div class="qempty">Your quote is empty. Open a design, choose a finish + size, then Add to quote.</div>'; return; }
    qlist.innerHTML='';
    quote.forEach((it,i)=>{
      const row=document.createElement('div'); row.className='qrow';
      const meta=[it.series, it.material?.label, it.size?`${it.size.label} — ${it.size.dims}`:''].filter(Boolean).join(' &middot; ');
      row.innerHTML=`<img src="${it.img}" alt="${it.name}"><div class="qmeta"><div class="qn">${it.name}</div><div class="qd">${meta}</div></div><button class="qx" aria-label="Remove">&#10005;</button>`;
      row.querySelector('.qx').addEventListener('click',()=>{ quote.splice(i,1); saveBasket(quote); updateQpill(); renderQuote(); });
      qlist.appendChild(row);
    });
  }
  function openQuote(){ renderQuote(); qov.classList.add('open'); document.body.classList.add('locked'); }
  function closeQuote(){ qov.classList.remove('open'); document.body.classList.remove('locked'); }
  qpill.addEventListener('click',openQuote);
  document.getElementById('qClose').addEventListener('click',closeQuote);
  qov.addEventListener('click',e=>{ if(e.target===qov) closeQuote(); });
  document.getElementById('qReq').addEventListener('click',()=>{ window.location.href='/#contact'; });
  updateQpill();

  // Catalogues — the site's shared CatPageViewer; same set as the main nav bar.
  const catRootEl=document.getElementById('catRoot');
  let catReactRoot=null;
  function openCatObj(c){
    if(!c || !c.pages) return;
    closeMenu();
    document.body.classList.add('locked');
    if(catReactRoot) catReactRoot.unmount();
    catReactRoot=createRoot(catRootEl);
    catReactRoot.render(createElement(CatPageViewer,{ pages:c.pages, label:c.label, onClose:closeCat, onCloseAll:()=>{ closeCat(); window.location.href='/'; } }));
  }
  function openCat(idx){ openCatObj(CATALOGUES[idx]); }
  function closeCat(){ if(catReactRoot){ catReactRoot.unmount(); catReactRoot=null; } document.body.classList.remove('locked'); }
  // "View catalogue" pill opens this page's catalogue — the isolated one when supplied
  // (Screens has its own), otherwise this gallery's shared primary catalogue.
  if(catPill) document.getElementById('catBtn').addEventListener('click',()=> catalogue ? openCatObj(catalogue) : openCat((section==='sculpture'||section==='bespoke-sculpture')?1:0));
  // Screens: replace the shared catalogue list in the menu with just its own catalogue.
  if(catalogue){
    const menuEl=document.getElementById('menu');
    menuEl.querySelectorAll('.mcat').forEach(b=>b.remove());
    const lbl=[...menuEl.querySelectorAll('.mlabel')].find(e=>/catalogue/i.test(e.textContent));
    const b=document.createElement('button'); b.type='button'; b.className='mitem mcat'; b.textContent=catalogue.label||'Catalogue';
    b.addEventListener('click',()=>openCatObj(catalogue));
    if(lbl&&lbl.parentNode) lbl.parentNode.insertBefore(b,lbl.nextSibling); else menuEl.appendChild(b);
  }

  const toTop=document.getElementById('toTop');
  toTop.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
  function updTop(){ toTop.classList.toggle('show', window.innerHeight+window.scrollY >= document.documentElement.scrollHeight-60); }
  window.addEventListener('scroll',updTop,{passive:true}); updTop();

  const io=new IntersectionObserver(es=>{es.forEach(e=>{ if(e.isIntersecting){
    const l=e.target.dataset.label, i=e.target.dataset.idx;
    if(l) now.innerHTML=`<b>${String(i).padStart(2,'0')}</b> &nbsp; ${l}`; else now.textContent=nowDefault;
    setAddress(l ? rangeSlug(l) : null);
  }});},{threshold:.55});
  posterEls.forEach(s=>io.observe(s));
  const introEl=document.querySelector('.intro'); introEl.dataset.label=''; io.observe(introEl);

  // Arriving on a range's own address — open straight on it, no animation.
  //
  // The photos land after the page does, so the page keeps growing taller
  // underneath for a second or two. A single jump would be left behind by that
  // and the visitor would end up back at the intro, so hold the range in place
  // until the page stops moving.
  // "See pricing" on a design's own page comes back here as ?piece=<name>.
  // Land on that design's range and open its postcode gate — the one place a
  // price is ever shown.
  (() => {
    const wanted=(new URLSearchParams(location.search).get('piece')||'').trim();
    if(!wanted) return;
    let found=null;
    rangeHandles.forEach((h)=>{
      if(found) return;
      const di=h.r.designs.findIndex(d=>d.n && d.n.toLowerCase()===wanted.toLowerCase());
      if(di>=0) found={h,di};
    });
    if(!found) return;
    // Drop the parameter so a refresh or a share doesn't re-open the gate.
    try{ history.replaceState(null,'',location.pathname+location.hash); }catch{/* ignore */}
    if(found.h.sec._initStage){ found.h.sec._initStage(); found.h.sec._initStage=null; }
    found.h.show(found.di,0);
    window.scrollTo(0,found.h.sec.offsetTop);
    setTimeout(()=>openDetail(found.h.ri,found.di,0),400);
  })();

  if(wantedSlug){
    const target=rangeHandles.find(h=>rangeSlug(h.r.label)===wantedSlug);
    if(target){
      if(target.sec._initStage){ target.sec._initStage(); target.sec._initStage=null; }
      landing=true;
      // The page scrolls smoothly by default, which would turn this into a
      // visible several-thousand-pixel glide past every other range. Off while
      // landing, back on the moment it's done.
      const rootStyle=document.documentElement.style, prevBehavior=rootStyle.scrollBehavior;
      rootStyle.scrollBehavior='auto';
      const land=()=>window.scrollTo(0,target.sec.offsetTop);
      land();
      // Re-land whenever the page's height actually changes — that's the only
      // thing that can leave the visitor stranded, and watching for it directly
      // is steadier than checking on a timer.
      const ro=new ResizeObserver(land);
      const tick=setInterval(land,150);
      const onVisible=()=>{ if(!document.hidden){ land(); armFinish(); } };
      const done=()=>{
        if(!landing) return;
        landing=false;
        ro.disconnect();
        clearInterval(tick);
        rootStyle.scrollBehavior=prevBehavior;
        window.removeEventListener('load',land);
        document.removeEventListener('visibilitychange',onVisible);
        ['wheel','touchstart','keydown'].forEach(e=>window.removeEventListener(e,done));
      };
      // Stop holding five seconds after the page is actually being looked at.
      // A link opened in a background tab lays itself out only once it's brought
      // forward, so counting down before then would give up too early.
      let finishTimer=null;
      const armFinish=()=>{ if(finishTimer) return; finishTimer=setTimeout(done,5000); };
      ro.observe(app);
      window.addEventListener('load',land);
      document.addEventListener('visibilitychange',onVisible);
      if(!document.hidden) armFinish();
      // The visitor's own scroll always wins.
      ['wheel','touchstart','keydown'].forEach(e=>window.addEventListener(e,done,{passive:true}));
    }
  }

  // ---- Up Close (Wall Art) --------------------------------------------------
  // Fetch the close-up detail shots (same live sources as the main gallery),
  // pin each series' shots at the END of its range, and add a standalone
  // "UP CLOSE" range. Additive only — a failure here never breaks the gallery.
  if(upClose){(async()=>{
    try{
      let uploadedUpClose=[], mediaImages=[];
      try{ const d=await fetch('/api/up-close-list').then(r=>r.json());
        if(d&&Array.isArray(d.images)) uploadedUpClose=d.images.map(i=>({src:i.src,name:i.name,destinations:i.destinations||[],createdTime:i.createdTime||''})); }catch{/* offline */}
      try{
        const [manifest,legacy]=await Promise.all([
          fetch(`/media-manifest.json?v=${Date.now()}`,{cache:'no-store'}).then(r=>r.ok?r.json():[]).catch(()=>[]),
          fetch('/api/media-list').then(r=>r.json()).catch(()=>({images:[]})),
        ]);
        const fromManifest=Array.isArray(manifest)?manifest.map(e=>({src:`/${e.path}`,name:e.name||'',note:e.note||'',destinations:e.destinations||[],createdTime:e.createdTime||''})):[];
        const fromLegacy=(legacy&&Array.isArray(legacy.images))?legacy.images.map(i=>({src:i.src,name:i.name||'',note:i.note||'',destinations:i.destinations||[],createdTime:i.createdTime||''})):[];
        // Uploads James has taken off the site — hidden here as well, or the
        // range galleries would still show what the other galleries drop.
        const dropped=(src)=>MEDIA_SUPPRESS.some(id=>String(src||'').includes(id));
        mediaImages=[...fromManifest,...fromLegacy].filter(m=>!dropped(m.src));
        uploadedUpClose=uploadedUpClose.filter(u=>!dropped(u.src));
      }catch{/* offline */}

      const byUploadTime=(a,b)=>new Date(a.createdTime||0)-new Date(b.createdTime||0);
      const idxByPath=new Map(data.imgs.map((p,i)=>[p,i]));
      const giFor=(raw)=>{ if(idxByPath.has(raw)) return idxByPath.get(raw);
        const gi=IMGS.length; IMGS.push(netlifyImg(raw,{w:1200,q:74})); THUMBS.push(netlifyImg(raw,{w:220,q:62})); idxByPath.set(raw,gi); return gi; };
      const upCloseForSeries=(id)=>{
        const idWord=id.split('-')[0];
        const seed=(upClose.seed&&upClose.seed[id])||[];
        const uploads=[
          // media/manifest close-ups: must carry the series tag AND 'up-close'
          ...mediaImages.filter(m=>{const d=m.destinations||[];return d.includes(id)&&d.includes('up-close');}).map(m=>({src:m.src,createdTime:m.createdTime||''})),
          // dedicated Up Close store: tagged with the series, or (store items are often untagged) named after it
          ...uploadedUpClose.filter(u=>{const d=u.destinations||[];return d.includes(id)||(u.name||'').toLowerCase().includes(idWord);}).map(u=>({src:u.src,createdTime:u.createdTime||''})),
        ].sort(byUploadTime);
        const out=[...seed]; for(const u of uploads) if(!out.includes(u.src)) out.push(u.src); return out;
      };

      // Per range: append this series' own /media uploads as pieces at the END
      // of the range (newest last), BEFORE the close-ups. A general upload
      // carries the series tag WITHOUT 'up-close' — those are gallery pieces,
      // not detail shots, and had no way of appearing here before.
      const tidyName=(n)=>(n||'').replace(/\.(jpe?g|png|webp|heic|heif)$/i,'').replace(/\s*\d+\s*px\b/i,'').trim();
      // "place 3rd", "place in 8th position", "put this 2nd" — the position
      // James asks for in the uploader note. Counting from one; null if he
      // did not ask, in which case the piece goes last as before.
      const basePaths=new Set(data.imgs);
      const uploadsForSeries=(id)=>{
        const seen=new Set();
        return mediaImages
          .filter(m=>{const d=m.destinations||[];return d.includes(id)&&!d.includes('up-close');})
          .filter(m=>{ if(seen.has(m.src)||basePaths.has(m.src)) return false; seen.add(m.src); return true; })
          .sort(byUploadTime);
      };
      // Placed 1st: the range opens on that photograph, not just lists it first.
      const openOn=(h,dd,vv)=>{ if(h.sec._initStage) h.sec._initStage=()=>h.show(dd,vv); else h.show(dd,vv); };
      rangeHandles.forEach(h=>{
        const id=upClose.seriesId&&upClose.seriesId[h.r.label]; if(!id) return;
        const ups=uploadsForSeries(id); if(!ups.length) return;
        const sameName=(a,b)=>String(a||'').toUpperCase().replace(/[^A-Z0-9]/g,'')===String(b||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
        for(const u of ups){
          const gi=giFor(u.src);
          if(h.r.designs.some(d=>d.imgs.includes(gi))) continue;
          const nm=tidyName(u.name);
          // A photograph of a design already in this range joins THAT design —
          // another Spring belongs beside Spring, not on the end next to the
          // close-ups. Only a new title starts a new piece, and that goes last.
          const at=nm?h.r.designs.findIndex(d=>!d._upclose&&sameName(d.n,nm)):-1;
          if(at>=0){
            const vi=h.r.designs[at].imgs.length;
            h.r.designs[at].imgs.push(gi);
            // If James asked for a place in the note ("place 1st"), that wins.
            const wantAt=askedPosition(u.note);
            if(wantAt && wantAt-1 < h.r.flat.length){
              h.r.flat.splice(wantAt-1,0,[at,vi]);
              const el=h.addThumb(at,vi);
              if(el && wantAt-1 < h.tw.children.length) h.tw.insertBefore(el,h.tw.children[wantAt-1]);
              if(wantAt===1) openOn(h,at,vi);
              continue;
            }
            // Sit it beside that design's own photographs in the strip, not on
            // the end of the range.
            let last=-1; h.r.flat.forEach(([dd],k)=>{ if(dd===at) last=k; });
            if(last>=0) h.r.flat.splice(last+1,0,[at,vi]); else h.r.flat.push([at,vi]);
            const el=h.addThumb(at,vi);
            const sibs=[...h.tw.querySelectorAll('.thumb')].filter(x=>+x.dataset.d===at&&x!==el);
            if(sibs.length&&el) h.tw.insertBefore(el,sibs[sibs.length-1].nextSibling);
            continue;
          }
          // A new piece goes last unless James asked for a place. "place 3rd",
          // "place in 8th position", "2nd" in the uploader note all mean the
          // same thing: sit it there in the range, counting from one.
          const di=h.r.designs.length;
          h.r.designs.push({ n: nm||h.r.label, imgs:[gi] });
          const want=askedPosition(u.note);
          if(want && want-1 < h.r.flat.length){
            h.r.flat.splice(want-1, 0, [di,0]);
          } else {
            h.r.flat.push([di,0]);
          }
          h.addThumb(di,0);
          if(want && want-1 < h.tw.children.length){
            const el=h.tw.lastElementChild;
            if(el) h.tw.insertBefore(el, h.tw.children[want-1]);
          }
          if(want===1) openOn(h,di,0);
        }
        // A hand-placed piece marked "last" stays at the very end, after uploads.
        const tailFlat=h.r.flat.filter(([dd])=>h.r.designs[dd]&&h.r.designs[dd].last);
        if(tailFlat.length){
          const rest=h.r.flat.filter(([dd])=>!(h.r.designs[dd]&&h.r.designs[dd].last));
          h.r.flat.splice(0,h.r.flat.length,...rest,...tailFlat);
          [...h.tw.querySelectorAll('.thumb')].forEach(el=>{ const dz=h.r.designs[+el.dataset.d]; if(dz&&dz.last) h.tw.appendChild(el); });
        }
        h.r.count=h.r.designs.length;
        // The heading's "N designs" was written before the uploads arrived.
        const pc=h.sec.querySelector('.p-count');
        if(pc) pc.textContent=`${h.r.count} design${h.r.count!==1?'s':''}`;
        h.fit();
      });

      // Per range: append this series' close-ups as individual thumbs, pinned last.
      rangeHandles.forEach(h=>{
        const id=upClose.seriesId&&upClose.seriesId[h.r.label]; if(!id) return;
        const imgs=upCloseForSeries(id); if(!imgs.length) return;
        const gis=imgs.map(giFor);
        const di=h.r.designs.length;
        h.r.designs.push({ n:`${h.r.label} — Up Close`, imgs:gis, _upclose:true });
        gis.forEach((_,vi)=>{ h.r.flat.push([di,vi]); h.addThumb(di,vi,'upclose'); });
        h.fit();
      });

      // Standalone UP CLOSE range — genuine close-ups only (seeds + the Up Close
      // store + anything tagged 'up-close'); never the general gallery uploads.
      const seedSrcs=new Set((upClose.globalSeed||[]).map(u=>u.src));
      const mediaUp=mediaImages.filter(m=>(m.destinations||[]).includes('up-close'));
      const extra=[
        ...uploadedUpClose.map(u=>({src:u.src,name:u.name||'',createdTime:u.createdTime||''})),
        ...mediaUp.map(m=>({src:m.src,name:'',createdTime:m.createdTime||''})),
      ].filter(u=>!seedSrcs.has(u.src)).sort(byUploadTime);
      const seen=new Set(); const ordered=extra.filter(u=>{ if(seen.has(u.src)) return false; seen.add(u.src); return true; });
      const allUp=[...(upClose.globalSeed||[]), ...ordered];
      if(allUp.length){
        const upRange={ label:'UP CLOSE', count:allUp.length,
          designs:allUp.map(u=>({ n:u.name||'Up Close', imgs:[giFor(u.src)], _upclose:true })),
          flat:allUp.map((_,i)=>[i,0]) };
        const ri=RANGES.length; RANGES.push(upRange);
        const h=buildRange(upRange,ri);
        rangeHandles.push(h); io.observe(h.sec);
        if(h.sec._initStage) preloadIO.observe(h.sec);
        addPill('UP CLOSE',h.sec,'upclose');
      }
    }catch{/* Up Close is additive — never break the gallery */}
  })();}
}
