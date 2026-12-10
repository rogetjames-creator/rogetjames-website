// Writes a real page for every range, so each one can be found on its own.
//
// Before this, the whole Wall Art range lived at a single address — sixty-eight
// pieces, one page, one headline. Google had nothing to tell the ranges apart
// and nobody could link to one.
//
// This runs after the site is built. For each range it writes
//   dist/wall-art/<range>.html
// carrying that range's own headline, summary, share image and listing of the
// pieces in it. Every one loads the same gallery, opened at that range — so
// nothing changes for a visitor, and Google gets fifteen pages instead of one.
//
// The range addresses are also added to the list handed to Google (sitemap.xml).

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

import { RANGE_DATA } from "../src/data/rangeData.js";
import { SCULPTURE_DATA } from "../src/data/sculptureData.js";
import { RANGE_SEO, LIVE_RANGES } from "../src/data/rangeSeo.js";
import { rangeSlug } from "../src/utils/rangeSlug.js";
import { pieceSlug } from "../src/utils/pieceSlug.js";
import { PIECE_SEO } from "../src/data/pieceSeo.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const SITE = "https://rogetjames.com";

const GALLERIES = [
  { base: "/wall-art", shell: "wall-art.html", data: RANGE_DATA, parent: "Wall Art", rootId: "wall-art-root" },
  { base: "/sculpture", shell: "sculpture.html", data: SCULPTURE_DATA, parent: "Sculpture", rootId: "sculpture-root" },
];

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Swap the value of one tag in the built page, leaving everything else alone.
const setMeta = (html, attr, name, value) => {
  const re = new RegExp(`(<meta\\s+${attr}="${name}"\\s+content=")[^"]*(")`, "i");
  return re.test(html) ? html.replace(re, `$1${esc(value)}$2`) : html;
};


// The words and links Google reads for a range.
//
// Until now these pages carried the gallery's own opening blurb — the same 107
// words on all sixteen, and one link. Sixteen near-identical thin pages, which
// is why each drew a single impression a quarter while the piece pages, which
// are written out properly, draw none at all because nothing links to them.
//
// This writes the range's own headline, its own summary and a link to every
// piece in it, into the element the gallery later takes over. It is the same
// arrangement the piece pages use, and the same thing a visitor is shown once
// the gallery loads — the pieces of this range, by name.
function rangeBody({ base, parent }, range, seo, imgs) {
  const rSlug = rangeSlug(range.label);
  // noBtn pieces have no page of their own, so nothing to link to.
  const designs = (range.designs || []).filter((d) => d.n && !d.noBtn);
  const items = designs.map((d) => {
    const subject = PIECE_SEO[d.n]?.s || `${d.n} metal ${parent.toLowerCase()}`;
    const img = d.imgs?.[0] != null ? imgs[d.imgs[0]] : null;
    return `<li><a href="${base}/${rSlug}/${pieceSlug(d.n)}">` +
      (img ? `<img src="${esc(img)}" alt="${esc(d.n)} — ${esc(subject)}" loading="lazy" width="300" height="300" />` : "") +
      `<strong>${esc(d.n)}</strong><span>${esc(subject)}</span></a></li>`;
  }).join("\n      ");

  return `<nav aria-label="Breadcrumb"><a href="/">Home</a> &rsaquo; <a href="${base}">${esc(parent)}</a> &rsaquo; <span>${esc(range.label)}</span></nav>
    <h1>${esc(seo.title.split("|")[0].trim())}</h1>
    <p>${esc(seo.summary)}</p>
    <h2>${esc(range.label)} &mdash; ${designs.length} design${designs.length === 1 ? "" : "s"}</h2>
    <ul>
      ${items}
    </ul>
    <p><a href="${base}">All ${esc(parent)} ranges</a></p>
    <p><a href="/perth">Perth</a> &middot; <a href="/melbourne">Melbourne</a></p>`;
}

function buildPage(shellHtml, gallery, range, seo, imgs) {
  const { base, parent } = gallery;
  const slug = rangeSlug(range.label);
  const url = `${SITE}${base}/${slug}`;
  const hero = range.designs?.[0]?.imgs?.[0];
  const image = hero != null && imgs?.[hero] ? `${SITE}${imgs[hero]}` : null;

  let html = shellHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${esc(seo.title)}</title>`);
  html = setMeta(html, "name", "description", seo.summary);
  html = setMeta(html, "property", "og:title", seo.title);
  html = setMeta(html, "property", "og:description", seo.summary);
  html = setMeta(html, "property", "og:url", url);
  html = setMeta(html, "name", "twitter:title", seo.title);
  html = setMeta(html, "name", "twitter:description", seo.summary);
  if (image) {
    html = setMeta(html, "property", "og:image", image);
    html = setMeta(html, "name", "twitter:image", image);
  }
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${url}" />`
  );

  // What this range holds, in a form Google reads: where the page sits in the
  // site, and the pieces on it by name.
  const pieces = (range.designs || []).map((d) => d.n).filter(Boolean);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: parent, item: `${SITE}${base}` },
          { "@type": "ListItem", position: 3, name: range.label, item: url },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": url,
        name: seo.title,
        description: seo.summary,
        url,
        isPartOf: { "@id": `${SITE}/#website` },
        about: { "@id": `${SITE}/#james-roget` },
        mainEntity: {
          "@type": "ItemList",
          name: range.label,
          numberOfItems: pieces.length,
          itemListElement: pieces.map((n, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: n,
          })),
        },
      },
    ],
  };

  const block = `\n    <script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n    </script>\n  `;
  html = html.replace("</head>", `${block}</head>`);

  // The gallery replaces this element's contents the moment it loads
  // (rangeGalleryApp.js). Until then it is what a crawler reads.
  const rootRe = new RegExp(`(<div id="${gallery.rootId}"[^>]*>)[\\s\\S]*?(</div>)`, "i");
  if (rootRe.test(html)) {
    html = html.replace(rootRe, `$1${rangeBody(gallery, range, seo, imgs)}$2`);
  } else {
    console.warn(`  ! could not find #${gallery.rootId} in ${gallery.shell} — ${range.label} left without page words`);
  }
  return html;
}

let written = 0;
const urls = [];

for (const gallery of GALLERIES) {
  const shellPath = join(DIST, gallery.shell);
  if (!existsSync(shellPath)) {
    console.warn(`  ! ${gallery.shell} not in dist — skipping ${gallery.base} ranges`);
    continue;
  }
  const shellHtml = readFileSync(shellPath, "utf-8");

  for (const range of gallery.data.ranges) {
    if (LIVE_RANGES.includes(range.label)) continue;
    const seo = RANGE_SEO[range.label];
    if (!seo) {
      console.warn(`  ! no page words for "${range.label}" — skipped (add it to src/data/rangeSeo.js)`);
      continue;
    }
    const slug = rangeSlug(range.label);
    // Written as <range>.html, the same shape as wall-art.html itself — the host
    // already serves that as /wall-art, so /wall-art/birds works the same way.
    const dir = join(DIST, gallery.base.replace(/^\//, ""));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, `${slug}.html`), buildPage(shellHtml, gallery, range, seo, gallery.data.imgs), "utf-8");
    urls.push({ loc: `${SITE}${gallery.base}/${slug}`, label: range.label });
    written++;
  }
}

// Add the new addresses to the list handed to Google.
const sitemapPath = join(DIST, "sitemap.xml");
if (existsSync(sitemapPath) && urls.length) {
  const today = new Date().toISOString().slice(0, 10);
  const xml = readFileSync(sitemapPath, "utf-8");
  const additions = urls
    .filter(({ loc }) => !xml.includes(`<loc>${loc}</loc>`))
    .map(
      ({ loc }) =>
        `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`
    )
    .join("\n");
  if (additions) {
    writeFileSync(sitemapPath, xml.replace("</urlset>", `${additions}\n</urlset>`), "utf-8");
    console.log(`  + ${urls.length} range addresses added to sitemap.xml`);
  }
}

const waiting = Object.entries(RANGE_SEO).filter(([, v]) => v.needsWords).map(([k]) => k);
console.log(`✓ ${written} range pages written`);
if (waiting.length) console.log(`  (${waiting.length} still using their range name as the headline: ${waiting.join(", ")})`);
