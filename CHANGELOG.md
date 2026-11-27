# Changelog

All notable changes to the website and its project files. Newest on top.
Each entry: date, what changed, and why when it isn't obvious.

---

## 2026-11-27 – Gallery: real event names

### Changed
- `galerie.html` groups now have real names, dates and places (from the user):
  - **Střelnice na halloweenské akci** · 27. 10. 2026 · SSPŠ. At the school Halloween event the club ran a shooting range where visitors could try gear and replicas in a controlled space. (Was „Trénink v tělocvičně“.)
  - **První uzavřená schůzka klubu v našem areálu** · 23. 10. 2026 · Klubový areál v suterénu SSPŠ. (Was „Nácvik v CQB prostoru“.)
- Dates use `<time datetime>`.
- Alt texts corrected to match the facts:
  - `trenink-mireni` („na klubové střelnici“ instead of „při tréninku“) on Home, O nás and Galerie
  - `briefing` („během akce“)
  - `breach` now says it's „náš areál ve školním suterénu“ (Galerie, Pro partnery). This confirms the photo in the partners page arena section really shows the arena.
- `ABOUT.md` §6: which photos come from which event; §3 Halloween range as an example of school events.

### Note
- `trenink-mireni` (T_Aim) still illustrates „Pravidelné tréninky“ on O nás, though it comes from the Halloween range. Its alt text is now accurate. Swap the photo if a real training photo turns up.

---

## 2026-11-27 – Step 4: Galerie page + lightbox

### Added
- `galerie.html`: the full page, replacing the stub. Sections:
  - page header, with the note that everyone pictured agreed to be published
  - year section `2026/27` with two groups:
    - **Trénink v tělocvičně** (7 photos)
    - **Nácvik v CQB prostoru** (3 photos)
  - each group shows a title, `[datum] · [místo]` and one line describing what the photos show
- Lightbox in `js/main.js` on native `<dialog>`:
  - Esc, ← →, close button, previous/next buttons, swipe on touch screens
  - click outside the photo closes it; focus returns to the clicked photo
  - caption = alt text + „3 / 10“ counter
  - without JS each photo link just opens the full-size JPG
- 3 new photos converted (WebP + JPG):
  - `briefing` (P_Paper), 640/1280/1920
  - `clen-v-telocvicne` (M_Like), 640/1280/1920
  - `mireni-u-stolu` (M_Aim), 640/1134 only: the original is just 1134px wide
- CSS: `.gallery`, `.gallery-group*`, `.lightbox*`; token `--lightbox-bg`.

### Decisions
- No EXIF data in the photos, so groups are by visible setting (gym / tiled CQB room). Event names, dates and places are placeholders.
- Grid: 2 columns below 1024px, 4 on desktop. The landscape `breach` spans 2 columns: 3:2 on mobile, and on desktop it fills its row's height. The other tiles stay 4:5 (portrait photos, same as the homepage).
- No filter chips (see DESIGN §7).
- Lightbox navigation runs through all photos on the page, across groups.

### Placeholders left
`[datum]` and `[místo]` for both groups (4×). The group titles describe the setting only, so you may want real event names.

---

## 2026-11-27 – Partner links: one purpose each

Reworks the entry below. The homepage greeted visitors with three partner links at once (nav, header button, hero), and two more sat at the bottom.

### Removed
- The „Staňte se partnerem“ button in the header and in the mobile menu, on all pages. It sat right next to the „Pro partnery“ nav link and went to the same place.
- The header CTA muting logic in `js/main.js` and its CSS (`.site-header__cta`, `.is-cta-muted`, `.mobile-menu__cta`). With no header button, the hero and the CTA boxes are naturally the only primary button on screen.
- The „Co nabízíme partnerům →“ link under the homepage partner box. It duplicated the box button.

### Changed
- The content buttons „Staňte se partnerem“ (homepage hero, homepage Partneři box, O nás box) go to `partneri.html` again, not `#kontakt`. A visitor should see the offer before being asked to get in touch.
- The jump to `#kontakt` now exists only on the partners page itself (the „Kontakt“ button in its page header).
- `DESIGN.md` §5: the header no longer has a CTA button.

### Result
Partner links per page:
- Home: nav, hero button, partner box.
- O nás: nav, closing box.
- Galerie: nav only.
- Pro partnery: Kontakt jump, contact buttons.

---

## 2026-11-27 – Partner CTA + partners page cleanup

### Changed
- Every „Staňte se partnerem“ button now goes to `partneri.html#kontakt`. This covers the header, the mobile menu, the homepage hero, the homepage partner box and the O nás CTA. Before, it did exactly what the „Pro partnery“ nav link does. Now the nav link is the pitch page and the button is the action.
- `partneri.html`: removed the „Naši partneři“ placeholder tiles. They stay on the homepage only. Kontakt is now the raised (`--bg-raised`) section, so the light/dark rhythm still alternates.
- Homepage Partneři section: added the text link „Co nabízíme partnerům →“ (`partneri.html`), since the buttons now skip the pitch page.
- Removed the unused `.partner-grid--last`.

---

## 2026-11-27 – Step 3: Pro partnery page + facts from the Canva decks

### Source
Read the Canva decks „Airsoftový klub SSPŠ – partnerská prezentace“ (team airsoft and Bohemia airsoft versions) and the founding deck „Airsoft_Klub_SSPS“. New facts went into `ABOUT.md`.

### Added
- `partneri.html`: the full page, replacing the stub. Sections:
  - page header
  - Ve zkratce (46 členů · 6 + 1 organizátorů a zletilý garant · SSPŠ)
  - Proč spolupracovat (01/02/03)
  - Naše CQB aréna (facts + `4_Breach` photo) with 4 planned event types
  - Co nabízíme (4 cards)
  - S čím nám můžete pomoct (3 cards, gear list)
  - Naši partneři (placeholder tiles)
  - Kontakt (`#kontakt`)
- On this page the header/mobile „Staňte se partnerem“ button jumps to `#kontakt` instead of reloading the page.
- `.photo picture` now fills the frame (`height: 100%`). Landscape images left an empty strip below them in the 4:3 mobile crop.
- New CSS: `.card-grid--3`, `.card__list`, `.photo--landscape` (3:2 at every width), `.subheading`, `.contact`, `.partner-grid--last`, footer contact links. `h4` now shares the `h3` style.
- `ABOUT.md` §3a: the CQB arena.

### Changed
- Members 20+ → **46** (ABOUT, homepage stat).
- Footer on all pages: real e-mail and phone (links) instead of `[kontaktní e-mail]`.
- `o-nas.html`:
  - story now says why the club started (from the founding deck)
  - mentions the adult guarantor
  - the age/consent rule now reads: minors only with a legal guardian's consent
- `ABOUT.md`: guarantor, contacts, why the club exists, parental consent, Discord, partner offer/needs in detail.
- `DESIGN.md` §7 (partner page now has the arena section) and §10 placeholders.

### Decisions
- **Guarantor:** reverses the 2026-11-13 decision. The adult guarantor is now mentioned as a trust point, never by name, and never as „pedagogický garant“.
- **Contacts:** `airsoft.klub.ssps@gmail.com` and `+420 776 267 210` approved for the public site.
- **Arena:** shown without the cost estimates (keep those for meetings).
- The gear list says „repliky“, not „zbraně“ as in the deck (DESIGN §3 vocabulary).
- `4_Breach` illustrates the arena section, but its alt text doesn't claim it is the school basement (not confirmed).
- `M_Aim`, `M_Like`, `P_Paper` were looked at and not used here (no visible eye protection / posed shots). They're left for the gallery.

### Placeholders left
`[kontaktní osoba – přezdívka a role]`, `[partnerská prezentace PDF ke stažení]` (partneri), `[sociální sítě]` (all footers), plus the unchanged O nás/homepage ones: `[frekvence a místo tréninků]`, `[typická místa akcí]`, `[stav turnajů]`, 6× `[přezdívka]` / `[role]`, `[URL / doména webu]`.

---

## 2026-11-14 – Step 2: O nás page

### Added
- `o-nas.html`: the full page, replacing the stub. Sections:
  - page header
  - Náš příběh (with `Team_All`)
  - Naše hodnoty (01/02/03)
  - Bezpečnost na prvním místě (ABOUT §5 rules + `T_Explain1`)
  - Co děláme (tréninky + `T_Aim`, hry a akce + `2v2`, turnaje without a photo)
  - Vedení klubu (6 placeholder cards)
  - partner CTA box
- New components in `css/components.css`: `.page-header`, `.split` / `.split--reverse`, `.numbered`, `.rule-list`, `.facts`, `.person-card`.

### Changed
- `ABOUT.md` §1: the club leadership is a team of 6 people (names and roles still TODO).
- `galerie.html`, `partneri.html`: stub markup now uses the shared `.page-header page-header--stub` (the old `.stub` styles were removed).
- Header CTA logic (`js/main.js` + CSS): the header „Staňte se partnerem“ now turns ghost whenever any other primary button in `<main>` is visible. This replaces the hero-only rule and keeps one primary button per screen on every page.
- `--lh-h2` 1.05 → 1.15 (DESIGN says 1.05): Czech diacritics on line 2 of two-line section titles cut into line 1.
- Split photos use a 4:3 crop below 1024px and 4:5 on desktop, so the mobile page isn't dominated by tall photos.

### Placeholders left (O nás)
`[proč klub vznikl – 1–3 věty]`, `[minimální věk / souhlas rodičů]`, `[frekvence tréninků]`, `[místo tréninků]`, `[typická místa akcí]`, `[stav turnajů]`, 6× `[přezdívka]` / `[role]`, footer `[kontaktní e-mail]`, `[sociální sítě]`.

---

## 2026-11-13 – Step 1: foundation + homepage

### Added
- Project structure per DESIGN §8: `index.html`, `css/` (tokens, base, components), `js/main.js`, `assets/` (logo, photos, icons).
- `css/tokens.css`: all colours, type scale, spacing, layout, radii and motion tokens.
- `css/base.css`: reset, typography, focus styles, skip link, scroll reveal, reduced-motion overrides.
- `css/components.css`: header/nav with mobile overlay, section header with battlement, buttons, cards, stat block, statement band, photo grid, partner tiles, CTA box, footer, stub page.
- `js/main.js`: header scroll state, mobile menu (Esc, focus trap, scroll lock), scroll reveal.
- `index.html`: hero, Ve zkratce, Co děláme, statement band, Z akcí, Partneři, footer.
- `o-nas.html`, `galerie.html`, `partneri.html`: „Připravujeme“ stub pages with the shared header and footer.
- `assets/photos/`: 7 photos as WebP + JPG at 640/1280/1920 widths.
- `assets/icons/`: favicon.svg (battlement), favicon-32, apple-touch-icon, icon-512 (from the square logo).
- `assets/og-cover.jpg`: 1200×630 social share image.

### Decisions / deviations from DESIGN.md
- Hero H1 line-height is 1.1 instead of 1.0. At 1.0 the Ý/Š diacritics collide between lines.
- Mobile hero is 92svh instead of 75svh. The team photo shows at the top and the text sits on a dark gradient below.
- Homepage gallery tiles are 4:5 instead of 3:2, because almost all photos are portrait.
- The header button „Staňte se partnerem“ is ghost over the hero and turns primary after scrolling past it, so there's one primary button per screen.
- Hero photos: `4_Breach` on ≥ 640px, `Team_All` on mobile (art direction).
- The hero lead says „chceme reprezentovat naši školu“ (ABOUT: tournament status unknown).

### Placeholders left
`[frekvence a místo tréninků]`, `[typická místa akcí]`, `[stav turnajů]`, `[kontaktní e-mail]`, `[sociální sítě]`, `[URL / doména webu]` (og:url/canonical left out).

---

## 2026-11-13 – Project setup

### Added
- `CHANGELOG.md` (this file) to record every change.
- `photoMaterial/Airsoft_klub_SSPS_logo.jpg`: a square logo version on a dark background.

### Decisions
- `ABOUT.md` is the source of truth for club facts and wins over `DESIGN.md`.
- The teacher guarantor (pedagogický garant) won't be mentioned on the website for now. That drops the stat block from DESIGN §5/§7 and the `[Jméno pedagoga]` placeholder. The site doesn't mainly target teachers.
- Photos:
  - `P_Aim.JPG` is excluded.
  - `M_Aim.JPG` stays.
  - People in the `T_` photos wear protective safety glasses.
  - Faces may be shown, since everyone pictured agreed to be on the website. Full names still never go next to faces.
- All photos will be converted to WebP (640/1280/1920) before use. The originals are 10–13 MB each.
- Logo use:
  - `logo-transparent.png` for the header, hero and footer.
  - `Airsoft_klub_SSPS_logo.jpg` for the favicon, the Open Graph image and other square uses.

### Changed
- `CLAUDE.md`: added the ABOUT-over-DESIGN rule, the changelog step and the decisions above.
- `DESIGN.md`: brought in line with ABOUT.md and the decisions above.
  - Removed every teacher guarantor mention: status line, story, partner points, Do list, placeholders.
  - The third stat block is now `SSPŠ` / `oficiální školní klub`.
  - The safety section now lists the ABOUT §5 rules. "Adult supervision" was dropped because it isn't in ABOUT.
  - The logo section now describes both files and their uses.
  - The privacy rule now allows faces, keeps the no-full-names rule and excludes `P_Aim.JPG`.

### Not started
- No website code yet.
