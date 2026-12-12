# Project log — read this first, every conversation

James works from several conversations at once (phone, desktop, cloud). None
of them can see the others. This file is the one shared memory: every
decision, idea and open thread goes here so James never has to repeat himself.

**Rules (see CLAUDE.md):** read this at the start of every session. When James
makes a decision, gives an instruction, starts or pauses an idea — add a dated
line here and commit + push it to `main` straight away (it is a notes file; it
does not change the live site). Newest at the top. Keep each entry short and
point to the detailed notes file if there is one.

---

## Open threads

| Thread | Status | Detail |
|---|---|---|
| Roj — formerly "Collection app" (James's own private app, phone + desktop) | LIVE at roj-board.netlify.app (private, password + Touch/Face ID, data in Sydney). Book/script brief of 30 Nov + photo-on-project-cover (3 Dec) waiting — need a Mac session | `~/Projects/collection-app` (own folder, NOT this repo); Netlify project `roj-board` |
| Add favourites (website visitors save photos) | Concept — paused, nothing built | `src/_drafts/add-favourites.md` |
| SEO plan, 4 phases (James's brief, 27 Nov 2026) | Phases 1, 3, 4 + screens popup wording LIVE 27 Nov. Left: spiels for 35 designs (James's words), Phase 2 screen headings parked | report: `~/Desktop/CHAT GPT/seo-check-report.txt` |

---

## Log

### 12 Dec 2026
- **James — pricing launches Monday 14 Dec 2026.** One price for everyone: every
  price becomes the interstate price, WA buyers included. Prices have been off
  site-wide since 9 Nov; this turns them back on, behind the postcode step.
  RUE the 3rd is a set of 3 at one set price, sizes listed, no single prices
  (those are on RUE). Built on branch `one-price` (pushed to GitHub as a branch); NOT
  live, goes up only on James's go on Monday. Open: Creeping Fig Autumn small +
  medium have no price yet (show POA); wording "pricing for your area".

### 11 Dec 2026
- **James — rule:** describe what a thing will do (its abilities) and get his
  OK BEFORE building it.
- **FAQ button — live on all 7 indexable pages** (James approved): Home
  (Contact section), Wall Art, Sculpture, Screens, Bespoke Sculpture (top-bar
  pill beside Catalogue), Perth, Melbourne (pill beside "See the full
  collection"). Opens a Q&A panel. James: "All must be the same" — Perth's open
  FAQ section replaced by the button too.
- One source for every Q&A: `src/data/faq.js`. Jai (`chat.js`) reads the same
  file. Hand-written FAQPage blocks removed from `index.html` / `perth.html`;
  the page adds FAQPage from faq.js and prerender bakes it in.
- James's policies (Dec 2026): lead time 3–6 weeks (Jai's 4–6 fixed); 316
  stainless all round, brushed or mill, polished/mirror generally 304; screens
  customised on request to suit barrier requirements; no CAD files (copyright).
- Note: Google stopped showing FAQ rich results (May 2026) — the value is the
  answer text being readable by Google and AI tools, not a search-result box.
- Live 11 Dec (verified on rogetjames.com). IndexNow sent the 7 changed pages
  to Bing & co (log: "sent 7: IndexNow HTTP 200"). Still to do: Google Search
  Console "Request indexing" for the 7 pages — needs James's Chrome open.
- **Journal (blog) — idea, not decided:** a section of articles on James's line
  of work to build SEO (FAQ is short answers; articles rank for whole topics).
  Proposed first topics: Corten in Australian conditions; Corten vs powdercoat
  vs 316; sizing wall art; screens as balustrades; James's design thinking.
  One solid article ~monthly; James talks it through, Claude writes, James
  approves. James rejects daily AI-generated filler. Waiting on James's go.

### 10 Dec 2026
- **Perth follow-up (live, commit e45fb56):** /perth "Metal Wall Art",
  "Sculpture", "Architectural Screens" now link to their galleries (same words,
  same look). All 141 sitemap pages answer 200; 7-day Netlify 404s are only
  hacking bots. Google recheck requested: /perth, /screens/custom, /screens,
  /wall-art, /sculpture. Still needs James: Perth paragraph on screens/gates/
  fencing in his words; sending the Monument Australia entries.
- **Perth rankings (James: "get me Perth rankings asap").** Search Console, 3
  months to 7 Dec: Perth searches 317 impressions, 4 clicks, avg pos 18.6;
  metal wall art perth 9.4, perth metal art 8.7, metal sculptures perth 8.3,
  laser cut screens perth 17.4, sculpture perth 36.6. Only the homepage linked
  to /perth. James approved building 3 fixes, **built, NOT live**, branch
  `perth-seo-links` (commit 7e40da3): Perth + Melbourne links in the gallery
  menu and the footer of every design/piece/range page (1 → 142 pages linking
  to /perth); /perth h1 now just the sentence (the big PERTH lettering moved
  outside it, looks the same); /perth title adds "Screens". **James said push;
  published 10 Dec (commit 22ebbb8).** Recheck Search Console ~2–6 weeks later.
  Local previews with real photos: `node scripts/local-preview.mjs 4322`. Still to come from James: a Perth paragraph on screens, gates
  and fencing in his words. Also suggested: send the Monument Australia entries.

### 9 Dec 2026
- **Accessibility fixes (live, commit 220faa7), James approved after local
  check:** footer column headings now level 3 (were h4 under h2; kept as <p
  role=heading> so the site-wide h3 cream rule doesn't change their look),
  search box label, top bar wrapped in <header>, phone menu button says
  open/closed, bigger invisible tap areas on top + footer social icons. Nothing
  visible changed. Lighthouse accessibility 94 → 96. Still failing: faint text
  contrast (incl. footer headings at 60% cream, below his 75% rule) — left for
  James to decide, it changes the look. Prompted by a ChatGPT/Codex "Website
  Audit" PDF; assessed: no privacy policy page exists (needs James's own words),
  WebP + layout-shift + email-field claims in it were wrong, most "AI agent
  readiness" items don't apply. Open decision: robots.txt Content-Signal
  ai-train=no (protects designs vs AI models learning about him).
- **Phone speed fix (live, commit 8af734d):** Google speed test (Lighthouse,
  phone) was 26–47, main photo 11–14 s. Cause: the hero preload pointed at
  Banksia Oldmanis (stale — the slideshow opens on James's GREN Wide
  replacement), built-in GREN Wide + Rue were fetched then swapped for uploads,
  the 2nd slide loaded alongside the 1st, all at 1600px; reel posters loaded on
  page open in 3 sizes. Now: preload is written by prerender from the real
  opening slide, phones get 800/1200px, 2nd slide waits, reel posters wait for
  scroll. Live after: speed 61–71, main photo 4–7 s, 58 → 30 pictures on open.
  SEO 100, Best Practices 100, Accessibility 94 (faint text + heading order —
  not fixed). Remaining phone delay is the site's code loading before the photo
  fades in — not started. FeatureWall/SculptureWall are old copies, untouched.

### 8 Dec 2026
- **Search Console "Product snippets" validation failed** (BANKSIA Free Range
  and every wall art / sculpture / screen design page): marked Product with no
  price, which Google counts as an error. Fixed on branch
  `claude/nice-johnson-pmioi7`: now marked as artwork (VisualArtwork), made by
  ROGETjames, by James Roget. Still a ROGETjames design; no price anywhere.
  Not live until James says publish; then re-run validation.

### 4 Dec 2026
- **GREN Free duplicate removed (live):** small upload 1785830593393_896b06 hidden;
  the full-size gren-free-1.jpg stays in Branches.
- **Wall Art Custom Creations (live):** Swallows (swallows-install-1.jpg) added as
  the last piece, kept after uploads; it also stays in Birds. Every piece now
  carries James's location in its title + photo description: Menora WA,
  Mornington Peninsula Vic, Singleton WA (Libratum, Benin), Leederville WA
  (Outsidein), Woollahra NSW, Kings Park WA, Subiaco WA, Cottesloe WA. Spelling
  corrected: Peninsula, Kings Park. Custom Natives renamed Native Collage.

### 3 Dec 2026
- **Roj — project covers (James):** project tiles are plain black boxes with a
  title. Wanted: once a photo is put in a project, show it on that project's
  cover. Not started — Roj's files are only on the Mac and no Mac was reachable
  from the phone chat. Do this in the next Mac session, with the 30 Nov
  book/script brief.
- **Gallery arrows on phone (James: picture "reframes/staggers" before the next
  one):** cause found — the photo faded out, its frame faded back in while the
  next photo was still downloading (full-size file, nothing fetched ahead), then
  the new photo popped in at a different size. Fixed in Displays, Concrete,
  Sculpture, Screens and Projects popups: next photo fetched ahead at screen
  size, stays hidden until ready, fades in once; slide follows arrow direction.
  James said publish — LIVE 3 Dec 2026 (commit 4148956).

### 30 Nov 2026
- **Roj — book & script brief (James, from phone while travelling):** scene
  stages Idea → Draft → Rewrite → Locked with a drag-between-columns view;
  scene card fields Act, Characters, Location, POV, length + filters; story
  map (set-ups → pay-offs, characters → scenes); timeline by act/beat;
  writing timer with words-written count; project home (total words, scenes
  per stage, last edited, unattached ideas). Rules: build on what exists, no
  duplicates; never touch or move existing notes/photos/writing; back up data
  first; phone screenshots to James before anything goes live. Then put
  collection-app on GitHub as a private repo so any chat can reach it.
- **Not started:** the cloud chat could not reach the Mac (no folder shared
  through Remote Control), could not open roj-board.netlify.app (blocked by
  its network), and was not allowed to create a new GitHub repo. Nothing in
  Roj or its data was changed. The brief must run from a desktop chat on the
  Mac, which can also install gh and create + push the private repo.

### 29 Nov 2026
- **Roj bug (notes "missing" from SEO):** "SEO" is a Project, not a board. Notes
  added with + → Note on a project page were saved to no board and no project,
  so they only showed under Everything. Live data checked (read-only): one note
  from 29 Nov ("Claude instructions"), saved loose. Fix written in
  `~/Projects/collection-app` (not live, not committed yet): anything added on a
  project page now belongs to that project; notes/links/places get a Project
  picker. Previewed locally only. Waiting for James's OK to publish and to move
  his note into SEO.
- **Roj — done (James OK'd):** fix live (version 11, commit 7e9e8c3 in
  collection-app); "Claude instructions" note moved into SEO (only its project
  changed; text untouched; backup of data taken first).

### 27 Nov 2026 (evening)
- **SEO work LIVE (James's OK):** structured data (one linked graph per page;
  wall art, sculpture, screens = ROGETjames products), seo-check build guard,
  readable headings on wall art pages, preview copies noindex, old Netlify
  address 301s home. Homepage main heading (hidden, looks the same):
  "Laser Cut Metal Wall Art, Sculpture & Screens by ROGETjames" (James).
  Page title unchanged. Checked live: 200 / 404 / 301 correct.

### 27 Nov 2026 (later)
- **Screens popup wording LIVE:** James's WATTLE line + an SEO paragraph per
  design on the right of the popup (no "made to order"; stainless steel listed
  last; ends "Featured in iconic venues, commercial projects and residential
  homes throughout Australia"). WATTLE/URO Sydney photos renamed so no extra pills.
- **James:** screens don't bring orders — stop making them the focus.
- **Phase 3 + 4 built (not live):** `scripts/seo-check.mjs` stops any deploy
  with a basic SEO fault. It found the homepage had no real main heading; fixed
  with a hidden heading (looks the same). Preview copies noindex.

### 27 Nov 2026
- **SEO brief from James** (4 phases, pasted): Phase 0 check, Phase 1
  structured data, Phase 2 headings/intros (⛔ CSV for approval first),
  Phase 3 `seo-check.mjs` build guard, Phase 4 fixes. Nothing live without
  his OK at each ⛔.
- **Phase 0 found:** pages ship real wording (no empty shells); junk URLs
  already 404; www/http/old Netlify host already 301; wall art design pages'
  H1 is lettering only (no readable words); Perth H1 reads "…AustraliaPerth";
  homepage's no-JavaScript summary repeats 4 of 10 opening sentences;
  Netlify branch/preview copies have no noindex header.
- **James on screen design headings:** light features (EQUISETTI, REEDS of
  UNGARO) and mirror art (SABAH) never get "laser cut" — don't change them, or
  put the kind at the end. Confirm exact wording at the Phase 2 CSV.
- **Phase 1 built (not live):** `src/data/seoData.js` + `scripts/build-jsonld.mjs`
  — one linked @graph per page; Organization (no LocalBusiness), Person, WebSite
  on / only; screen designs = Product with no offers (James's call; no rich
  results by design). Melbourne has no FAQs on the page, so no FAQPage there.
- **James — rule:** ROGETjames is a branded design label by James Roget, a
  brand with product. Wall art, sculpture AND screens are all products; screen
  designs can be bought as standard or applied to many bespoke projects. Never
  mark screens as a service only. Areas served: keep every city, Australia first.
- **Phase 2 (not live):** city-page Screens / Bespoke Sculpture panels now link
  to /screens and /bespoke-sculpture. Headings + intros for 36 screen designs
  exported to `~/Desktop/CHAT GPT/seo-intros.csv` for approval — 34 come out
  under 40 words because the captions hold too few facts.

### 26 Nov 2026 (late)
- **Roj speed:** server moved to Sydney (next to storage); Netlify keeps ready
  copies per signed-in session; boards show small preview copies (~7x smaller),
  full photo on tap. Roj now self-updates (version check) — James's iPhone
  needed one restart to leave the old copy. His Mac's connection measured slow
  for every site, which is part of the delay.
- **Roj:** tapping any photo now opens the build-on page directly (photo +
  Add photos + Paste + Info & ideas box); it becomes a File on the first change.
- **Boards = build on each thing (James):** any photo now has "+ Add more
  photos & notes to this" → it becomes a File (keeps its boards). Picking
  several photos at once asks "Keep together as one File" or "separate".
  The + in the gold circle is now exactly centred.
- **Roj is live:** https://roj-board.netlify.app — separate Netlify project
  `roj-board` (roj.netlify.app was taken by a stranger). Data stored in Netlify's
  Sydney region. James chose his own password on a one-time setup page (code
  now used up); Touch ID / Face ID (passkeys) offered after sign-in. Hidden
  from Google. No GitHub copy yet (gh tool not installed) — history in the
  local git repo.
- **Fixes/additions (James):** photo previews were "?" (lazy-loading bug) —
  fixed; new **File** item = many photos + "Info & ideas" in one card (e.g.
  screen concepts); **Paste** (+ menu and inside a File) and **Copy text**.
- Upload cap ~4 MB per photo/clip (Netlify limit); photos are shrunk on the
  phone first so normal photos are fine.

### 26 Nov 2026 (night)
- **App named "Roj"** (James). Icon = James's own round stone "rj" mark;
  he asked for no black, so the black corners are filled with the stone rim's
  colour — artwork itself untouched. Original kept in the app folder
  (`scripts/roj-icon-original.webp`).
- **Roj icon replaced** with James's new artwork (stone tile, inner ring,
  no black) — only trimmed to square, nothing added.
- **Roj look:** James — no brown filter under photos; backgrounds now neutral
  **charcoal** (page #151618, cards #232427). Gold accents and cream text kept.
- Still to decide before going online: the address name ("____.netlify.app").

### 26 Nov 2026 (evening)
- **Collection app — James:** it is not just for book/script — it is for work
  too: ideas, contacts, info. Must stay adaptable. Done on the Mac copy:
  "Writing" renamed **Projects** (a project can be anything — Book, Script,
  a client job); new **Contact** items (name, company, phone, email, website,
  notes; tap Call / Email); **Ideas, Contacts, Info** boards added.

### 26 Nov 2026 (later)
- **Collection app — decided:** James wants it "safe and private": neutral
  address (no ROGETjames link), private only (no sharing), auto-tagging later
  (photos not sent to any AI), icon name "Collection" for now.
- **Collection app — built:** working prototype in `~/Projects/collection-app`
  (outside iCloud). Boards, Book/Script projects with their own boards, photos,
  clips, websites (preview saved privately), places (open in Maps), notes,
  speak-to-text, writing page with autosave, drag-into-order, search, backup
  download, password sign-in with lockout, hidden from Google. Runs at
  localhost:4321 only. Nothing online until James says OK.
- Remote Control is on for desktop sessions (open them from the phone app's
  Code section).

### 26 Nov 2026
- James: standing permission for log-only updates to go straight to `main`.
- James: conversations must not lose track of each other. This log created;
  CLAUDE.md now requires every session to read it first and write to it.

### 25 Nov 2026
- **Collection app — scope:** full-scope personal app for everything: studio
  references, websites, addresses, notes AND writing a book and a script
  (projects, characters, scenes, speak-to-text capture, writing page, movie
  clips/stills, scene order board). Boards and writing get equal footing.
- **Collection app — look:** dark, keep gold accents, rounded tiles with
  captions. Screenshots in `concepts/collection-app/`.
- **Collection app — form:** NOT on rogetjames.com. Installable app (Home
  Screen / Dock), own private address + password, no App Store for now.
- **Collection app — still open:** Mac or Windows; icon name; address
  (`board.rogetjames.com` or neutral); auto-tagging now or later; private only
  or shareable boards.
- **Add favourites:** idea agreed in outline (save while browsing, favourites
  page, email to come back). Paused by James; six open questions in its notes.
- Origin of both: James liked get-spark.io (creative-reference library).
