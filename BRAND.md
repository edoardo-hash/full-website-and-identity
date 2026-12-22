# Invenio Homes brand guide (lightweight)

Written 22 Dec 2026 for Edo, after the client offer pages were found to have drifted from the website.
It records what the website already does. It is not a redesign.

**The source of truth is `public/assets/css/site.css`.** If this guide and the stylesheet disagree, the stylesheet
is right and this guide must be corrected. Whoever changes a value below changes it in `site.css` first, then here,
then in every place listed under "Where the system is copied".

## 1. Colour

| Token | Value | Use |
| --- | --- | --- |
| `--bone` | `#f6f1e7` | Page background |
| `--bone-2` | `#efece6` | Second surface: sand sections, the villa page's side panel |
| `--white` | `#fffdf8` | Cards on bone, button hover text |
| `--sand` | `#ddd1bd` | Photo placeholders |
| `--ink` | `#16140f` | Text, solid buttons |
| `--ink-2` | `#2b2720` | Secondary text, ledes |
| `--muted` | `#625c4e` | Labels, small print (5.7 : 1 on bone) |
| `--clay` | `#8a512f` | The one accent: section labels, link and button hover |
| `--clay-soft` | `#c08a63` | Accent on dark |
| `--sea` | `#1d2a26` | Dark sections and the footer |
| `--line` | `rgba(22, 20, 15, 0.14)` | Hairlines |
| `--line-strong` | `rgba(22, 20, 15, 0.32)` | Link underlines, ghost button borders |

Rules:
- One accent. No gold, no blue, no gradients on surfaces.
- `--clay` and `--muted` are the darker values set at the end of `site.css` (the readability pass). Do not use the
  lighter first values (`#a2623c`, `#6f6859`) for text.
- Italic words in a headline over a photo use `#f0d9c6`.

**Lila Villas** (Non Touristic offers, in the portal only) is a separate dark palette and is not part of the Invenio
website: background `#0e1a2b`, second surface `#15243a`, card `#1c2e49`, text `#eee8db`, accent `#c9a55c`.

## 2. Type

Two families, self-hosted from `public/assets/fonts` (variable files). No other typeface on any client-facing page.

| Family | Weights loaded | Use |
| --- | --- | --- |
| Cormorant Garamond | 300 to 600, roman and italic | Headlines, villa names, prices, figures |
| Jost | 300 to 500 | Everything else |

| Element | Size | Weight | Other |
| --- | --- | --- | --- |
| Body | 17 px (16 px up to 760 px wide) | 400 | line-height 1.7 |
| `h1` | `clamp(2.9rem, 5.4vw, 5.4rem)` | 300 | line-height 1.02, letter-spacing -0.012em, balanced wrap |
| `h2` | `clamp(2.2rem, 4vw, 4rem)` | 300 | same |
| `h3` | `clamp(1.5rem, 2.2vw, 2rem)` | 300 | same |
| Cover headline | `clamp(3.1rem, 8.4vw, 8.4rem)` | 300 | line-height 0.92 |
| Villa page section title | `clamp(1.9rem, 3vw, 2.8rem)` | 300 | |
| Lede | `clamp(1.06rem, 1.35vw, 1.3rem)` | 300 | line-height 1.66, `--ink-2`, at most 62 characters wide |
| Section label ("eyebrow") | 12 px | 500 | uppercase, letter-spacing 0.24em, `--clay`, 26 px line before it |
| Villa card name | `clamp(1.35rem, 1.65vw, 1.7rem)` | 400 | serif |
| Small labels | 12 px | 500 | uppercase, letter-spacing 0.14em to 0.2em, `--muted` |

Rules:
- **No text under 12 px.** (The 9 px "HOMES" inside the logo is part of the mark.)
- Body copy is Jost 400, not 300.
- Italic is for one or two words of emphasis in a headline, never for whole paragraphs.

## 3. Layout

- Page width: `min(1560px, 100% - 2 × gutter)`, gutter `clamp(20px, 4.4vw, 76px)`.
- Section spacing: `clamp(84px, 10.5vw, 168px)` top and bottom; tight sections `clamp(64px, 7vw, 110px)`.
- Breakpoints: 1240 px, 1080 px (one column), 760 px (phone).
- Header height 84 px.
- Movement: one easing, `cubic-bezier(0.22, 0.68, 0.24, 1)`. Photos zoom at most 4.5 % on hover.

## 4. Components

**Buttons** (`.btn`): pill (`border-radius: 999px`), padding 16 × 30 px, 12 px uppercase Jost 500, letter-spacing
0.19em. Solid ink on bone; hover turns clay. Variants: light (bone on dark), ghost (outline), ghost-light (over
photos). One solid button per section; everything else is a text link.

**Text links** (`.link`): 12 px uppercase Jost 500, letter-spacing 0.2em, a 1 px underline 6 px below, an arrow
after the words. Hover turns clay. On a phone every link has a 44 px touch area.

**Villa cards** (`.villa-card`): no frame and no background. Photo 4 : 5, area tag top left on bone. Under it the
name in serif, the area in small caps on the right, then bedrooms / bathrooms / guests at 12 px, then a hairline and
the price.

**Section heads**: label, then the headline at most 18 characters wide, with a short paragraph and one link beside it.

**Corners**: square everywhere except buttons and round icon buttons.

## 5. Photography

Photos come from the owners, for about a thousand houses. They are not regraded or retouched: that would
misrepresent the house. The direction is in what is chosen and in what order.

- **One cover per villa, the same everywhere** it appears (card, selection page, villa page, brochure cover). The
  cover is the villa's first photo in the back office, or the first of the order its house manager saved in the portal.
- **The first five photos show five different rooms** where the villa has them: the cover, then views, living area,
  a bedroom, outdoor living. Never five photos of the same room.
- **An order saved by the house manager is shown exactly as saved.**
- After the first five, photos run room by room: pool and exterior, views, outdoor living, garden, living areas,
  kitchen and dining, bedrooms, bathrooms, extras, surroundings.
- A cover should be an outside photo in daylight that shows the house. If the automatic choice is wrong, the fix is
  the house manager's saved order, not an edit to the image.
- Text over a photo always sits on the dark gradient used by the cover (`.hero__media::after`), never on the bare photo.

## 6. The two signatures

Chosen by Edo on 22 Dec 2026. These are what make a page recognisably Invenio even with no logo on it, which
matters because most client offers are white label.

1. **The area ring.** A villa is shown on a map as a ring of about 1 km around an approximate point, never as a pin.
2. **"Known from the inside."** Facts instead of adjectives: the licence number printed as a fact, distances in
   kilometres by road (never minutes), named beaches and villages, what the house actually has.

Lines to keep: "One standard." · "Known from the inside." · "For the people who book them."

## 7. Voice

- Specific and local. Name the place, the number, the distance.
- No superlatives ("finest", "ultimate", "stops conversations"). Quiet confidence does not announce itself.
- Short sentences. The audience is agents and owners, who read for facts.

## 8. Client offers and white label

- Offers are white label unless the agent chooses "Branded" on a licensed offer. A white-label page never shows the
  Invenio name, logo or contact details, on the page or in the link preview.
- Non Touristic offers are always white label and always in the Lila Villas dark palette.
- So the brand reaches an offer through sections 1 to 6 (colour, type, layout, photo order, the two signatures), not
  through a logo.

## 9. Where the system is copied

The website and the agent portal are two separate codebases. These copies must be kept in step by hand.

| Place | What it copies | Files |
| --- | --- | --- |
| Portal, client offer pages (`invenio-portal`) | Colours, type scale, labels, the whole villa page, the font files | `src/app/o2/[code]/v2.css`, `src/app/o2/fonts/` |
| Portal, sign-in page | Type and palette | `src/app/(auth)/auth-v2.css` |
| Sales site (this repo) | The same stylesheet rules | `sales/` |
| Brochure PDFs (portal) | Palette only (bone, ink, clay) | `src/lib/brochure/theme.ts` |

The portal's working screens (search, bookings, finance) use their own typeface, Hanken Grotesk, on purpose: they
are dense tools for staff and agents, not client-facing pages.

Known difference, on purpose: the offer selection page keeps a boxed card with a larger price, because a client is
comparing prices there.
