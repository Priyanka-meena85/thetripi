# UI critique log

Newest entry first. Legend: ✅ done · 🟡 minor/planned · 🔴 open/blocking

## 2027-01-01 (production check after PR #4, 0e89926)

Headless Chrome against https://thetripi.vercel.app at 1920, 1440 and 390 px on 8 pages
(home, packages, package detail, destinations, upcoming trips, blogs, customise trip, admin login).

- ✅ All 200; no horizontal overflow; 0 broken images, 0 rate-limited images, 0 missing alt text,
  0 console errors.
- ✅ Trip cards aligned (same title offset on every card); rail edge fade on lg+; reels arrows
  scroll; rating shows 4.9★; mountain footer renders.
- ✅ Security headers present (CSP, X-Frame-Options, nosniff, HSTS, Referrer-Policy);
  /admin redirects to login.
- ✅ Fixed here: /customize-trip used the site's default title (client page, so metadata moved
  to a layout). /admin/login had no h1.
- ℹ️ Remaining contrast "fails" are all text over photos (none remain after excluding them).
- 🟡 Tripsy floating button overlaps the first reel caption on phones (Priyanka's widget).

## 2027-01-01 (later): rails on wide screens, after merge to main (2860af3)

Checked production at 1920×1080, as in the owner's screenshots, then the fix branch at 1440, 1920 and 390.

**Fixed**
- ✅ Upcoming Group Trips cards had dates and titles on different lines from card to card,
  because one- and two-line titles and a wrapping "+N more" chip shifted them. Now there is one
  date row (two dates plus "+N more") and a fixed two-line title box anchored at the bottom.
  Measured: all 5 cards have the same title and chip offsets.
- ✅ On wide screens, both rails ran into the scrollbar with the last card hard-cut, which read as
  a layout bug. Rails now fade over their last 96px on lg+ and leave room to scroll the last card
  fully into view.
- ✅ Vibe with Us had no prev/next buttons, so mouse-only desktop users couldn't browse it.
  It now has the same arrow buttons as the trips rail (shared `RailButton`), and they honour
  reduced motion. Verified: "Next reels" scrolls the rail.

**Not a bug**
- A suspected light strip at the left edge: sampled pixels are identical (#f8fafc) across the edge.
- Horizontal trackpad swipes on both rails work with smooth scrolling on (tested).
- A "0★" reading at 390px: the measurement ran before the stat scrolled into view. A real
  visitor sees 4.9★ once it does.

**Open**
- 🔴 Placeholder photos are hotlinked from Wikimedia, which rate-limits the image optimiser
  (HTTP 429), so a cold server shows the odd broken card. Production caches images, but the real
  fix is self-hosted client photos.
- 🟡 Nav, footer and card-title links are still 20–22px tall (spacing exception applies).

## 2027-01-01: ui-enhance after rebase on main (7b8a403)

Measured on local dev (the Vercel preview is behind login) at 1440×900 and 390×844 on
`/`, `/packages`, `/packages/spiti-valley-circuit`, `/destinations` and `/upcoming-trips`.
The sweep checked WCAG contrast per text node, targets under 24px, images (count, alt,
broken), `<h1>` count and horizontal overflow. Every public page was then checked for
exactly one `<h1>`.

Design quality is good. The site is not finished: all content is placeholder (see Open).

**Fixed in this pass**
- ✅ The hero "rated by travellers" stat animated 4.9★ up to **5★** (decimals were
  rounded away), and server HTML said "0★ / 0K+". It now keeps decimals, the server
  renders the real figure, and it counts up from zero only on the client.
- ✅ Mobile bottom bar labels failed contrast: WhatsApp 2.90 → 5.02, Enquire 2.86 → 4.90.
- ✅ `/upcoming-trips` and `/customize-trip` had no `<h1>`. `SectionHeading` now takes
  `as="h1"`. Every public page has exactly one.
- ✅ Every page title repeated the brand ("Destinations | TheTripi | TheTripi"). Pages
  now give only their own title and the root template adds the brand.
- ✅ Offer-bar dismiss button was 22×22 and is now 30×30.
- ✅ No horizontal overflow, no images without alt, and no broken images on local data.

**Measured but not real**
- The remaining contrast "fails" are white text over photos. The script resolves the
  page background, not the `<img>` behind the text, so it reports ratios near 1.05.

**Open**
- 🟡 Nav, footer and card-title links are 20–22px tall: under 24px, but widely spaced
  (WCAG 2.5.8 spacing exception). Pad them out when the header is next touched.
- 🔴 Content, owned by the client: every photo is a Wikimedia placeholder (these also
  rate-limit with HTTP 429), reels are not supplied, trips and prices are demo data,
  and there is no Rajasthan destination although launch trips include it.
- 🟡 Vercel runs on a read-only SQLite snapshot, so forms don't save there. A hosted
  database is needed before launch.
