# UI critique log

Newest entry first. Legend: ✅ done · 🟡 minor/planned · 🔴 open/blocking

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
