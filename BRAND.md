# Al Saf Auto Electrical & A/C Repair

## Airflow

The site follows a driver’s view of the workshop in Kalba. Three swept vanes echo the shape of a dashboard vent. Alternating photographs show the checks in the bay. Teko 570 sets the titles and Onest 450 carries the explanations. Both are local Latin WOFF2 subsets.

## Palette refinement, 12 Dec 2026

The visit notes, final workshop step and contents drawer use soft steel. Contact actions sit on midnight navy above a graphite footer. The three footer columns, mobile folds and large fading wordmark retain the original [21st.dev Big Wordmark](https://21st.dev/@vilqor/components/wordmark-footer) structure. The only HTML addition is the midnight browser theme colour.

| Token | sRGB | Use |
|---|---|---|
| Paper | #F8FAFC | Page background, text and header mark on dark surfaces |
| Steel | #EDF1F7 | Visit notes, final step, audience, drawer and primary WhatsApp button |
| Ink | #0F172A | Headings, links, closing section, gallery, browser chrome, preview and scrims |
| Graphite | #1E293B | Secondary text, service directory, included work and footer |
| Steel blue | #2B5B84 | Link underlines on light surfaces and floating WhatsApp button |
| Light steel | #9DB7CF | Small labels, arrows, dark-surface underlines, wordmark and preview location |
| Rule | #CBD5E1 | Dividers and device rim |

The full-height covers retain the 80px navigation fade and the lower gradient confined to the heading. Both use midnight RGB channels at the original opacity stops. The middle stays unfiltered. Site typography, copy, pictures, crops, spacing, page order and the 1376px content grid are unchanged. The 4:5 steps alternate on desktop and stack image-first on phones.

## WCAG contrast

Palette refinement, 12 Dec 2026. Ratios use linearised sRGB relative luminance and unrounded values for pass decisions.

| Element | Foreground | Background | Ratio | AA minimum | Pass |
|---|---|---|---:|---:|---|
| Headings, links, FAQ and slide titles | ink #0F172A | paper #F8FAFC | 17.06:1 | 4.5:1 | Yes |
| Drawer, visit bands, primary WhatsApp and slide titles | ink #0F172A | steel #EDF1F7 | 15.75:1 | 4.5:1 | Yes |
| Body copy, answers, numbering and slide titles | graphite #1E293B | paper #F8FAFC | 13.98:1 | 4.5:1 | Yes |
| Secondary copy, step numbers and drawer hover or focus | graphite #1E293B | steel #EDF1F7 | 12.91:1 | 4.5:1 | Yes |
| Link underlines | accent #2B5B84 | paper #F8FAFC | 6.84:1 | 4.5:1 | Yes |
| Link underlines | accent #2B5B84 | steel #EDF1F7 | 6.32:1 | 4.5:1 | Yes |
| Gallery, closing text and links, preview and slides | paper #F8FAFC | ink #0F172A | 17.06:1 | 4.5:1 | Yes |
| Services, included work, footer text and links, slides | paper #F8FAFC | graphite #1E293B | 13.98:1 | 4.5:1 | Yes |
| Preview location, contact underlines, sheet location | light-steel #9DB7CF | ink #0F172A | 8.59:1 | 4.5:1 | Yes |
| Footer labels, hover links, arrows and underlines | light-steel #9DB7CF | graphite #1E293B | 7.04:1 | 4.5:1 | Yes |
| Primary WhatsApp hover | ink #0F172A | light-steel #9DB7CF | 8.59:1 | 4.5:1 | Yes |
| Floating WhatsApp glyph | paper #F8FAFC | accent #2B5B84 | 6.84:1 | 4.5:1 | Yes |
| Large footer wordmark, top | light-steel #9DB7CF at 75% | graphite #1E293B | 4.66:1 | 3:1 | Yes |
| Large footer wordmark, base | light-steel #9DB7CF at 56% | graphite #1E293B | 3.26:1 | 3:1 | Yes |

The lowest standard pair is accent on steel at 6.32:1.

The large wordmark repeats the full business name above it and is hidden from assistive technology. Both ends of its continuous opacity mask pass the large-text threshold after compositing against graphite. The header name and all photo-backed text are measured separately in hero-contrast.md. Neutral #CBD5E1 rules separate sections and carry no text.

## Brand story (verified facts only)
Al Saf Auto Electrical & A/C Repair is a car workshop in Kalba, Sharjah, on Abu Bakr Al Razi Street. Its name and public directory entries describe auto electrical work and the repair, refilling and installation of car air conditioning. The site presents it as a tidy, plainspoken workshop: tell us what the car is doing, we look, we test, we explain, we fix, we check the result, with every detail confirmed by message. Visitors can message on WhatsApp, call 055 856 7839 or find the workshop on Google Maps.

Verified: checked-leads.csv (lead S-MAN-22-2, Maps read in the box browser 8 Dec 2026) and rollout/batch11-facts.md (11 Dec 2026): name Al Saf Auto Electrical & A/C Repair (Maps name "Al Saf Auto Elect. & A/C Repair" spelled out), address ground floor, 33 Abu Bakr Al Razi Street, Al Musalla, Kalba, Sharjah (2GIS; use "33 Abu Bakr Al Razi Street, Al Musalla, Kalba" on Contact and "Kalba, Sharjah" elsewhere), phone +971 55 856 7839 (tel:+971558567839; WhatsApp https://wa.me/971558567839 built from it, NOT yet confirmed by the owner), Maps link https://www.google.com/maps/search/?api=1&query=Al%20Saf%20Auto%20Elect.%20%26%20A%2FC%20Repair&query_place_id=ChIJbcofgCD79D4RNo0TRjbn5xs, categories: auto air conditioning service (Google via maptons), repair, refilling and installation of car air conditioners (2GIS), auto repair (ledger). The Maps listing is unclaimed with no hours or description. No Arabic. No website, Instagram or Facebook.
**Rating: NOT read live today, so RATING = "" and the closing shows only "Read our reviews on Google".**
Do NOT use: no founder or staff names, years, prices, hours, durations, awards, client numbers, quotes, specialities, guarantees, licence/permit/approval/certification, "official"/"authorised"/"dealer"/"partner", brand names of any product, material or equipment, "our work", ratings or review counts.

## Pages
Home, Services index, Car A/C, Auto electrical, How a visit works, What to tell us, The workshop, About, FAQ & booking, Contact (10).

## Services to feature (2 pages)
Source: the 2GIS category (repair, refilling and installation of car air conditioners), the Google/maptons category (auto air conditioning service) and the business name (auto electrical). Only two service pages: no third service is invented. Asad should confirm both with the owner.
| # | Page label | File | Image slot | Source |
|---|---|---|---|---|
| 1 | Car A/C | services/car-ac.html | svc-ac | 2GIS: repair, refilling and installation of car air conditioners; maptons: auto air conditioning service |
| 2 | Auto electrical | services/auto-electrical.html | svc-electrical | business name: Auto Elect. |

Left out on purpose: prices and offers, opening hours ("Visiting times are confirmed on WhatsApp."), durations, years, staff names, team size, brand names of any product, material system or hardware, free or same-day anything, guarantees/warranties, testimonials, review counts, licence. Also: car makes and brands, engine/gearbox/brake/tyre/service-interval/MOT/inspection work (not listed), roadside, mobile or towing service, refrigerant brand or type names, gas quantities, 'diagnostic computer' or equipment brand names, 'specialist', 'expert', 'genuine parts', 'same-day', the 2GIS opening slot, the maptons review quote.

