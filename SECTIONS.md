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

## Crops

Home switches from the vertical sedan to the wide garage at a square viewport. Services favours the meter at 80% on wide screens. The compressor sits at 73%, dashboard at 68%, and the fuse panel and tool drawers at 62%. Contact takes the left 51% from the golden-hour original to exclude the grille emblem. The visit photographs keep a 4:5 frame. Photos are supplied generated illustrations of the trade. They do not document completed jobs.

Unused originals include step-inspect, step-test-ac, step-repair-wire and step-handover because of faces, about-workshop because it repeats the opening view, and ac-condenser and elec-battery because the isolated parts say less about a driver’s symptom.

## Sources

The Awwwards links open the original submission images. The source package lists the project pages in `tools/references.txt` on lines 14 (covers and gallery), 15 (story and contact) and 16 (technical sequences). The 21st.dev links document the structure and interactions. The footer uses the supplied MIT reference, id 46554. The remaining components use original static HTML and CSS.

[covers]: https://assets.awwwards.com/awards/submissions/2026/09/6a9dd26911421823414798.jpg
[story]: https://assets.awwwards.com/awards/submissions/2024/09/66e843f6000d8096149228.jpg
[technical]: https://assets.awwwards.com/awards/submissions/2020/02/5e41352bafb3b652510207.jpg

## Home (index.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| Al Saf Auto Electrical & A/C Repair | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | hero-wide, hero-mobile |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| It starts at the vent. | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | gallery-2 |
| Workshop services | [Covers and gallery][covers] | [@cnippet-dev / services-with-animated-hover-modal](https://21st.dev/@cnippet-dev/components/services-with-animated-hover-modal) | Design followed, coded fresh | svc-ac, svc-electrical |
| What did the car do? | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| An A/C visit | [Technical sequences][technical] | [@ln-dev7 / how-it-works-02](https://21st.dev/@ln-dev7/components/how-it-works-02) | Design followed, coded fresh | step-message, step-refill-ac, step-check-vents |
| Planning a visit | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## Services (services.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| Services | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | tools-meter |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Workshop services | [Covers and gallery][covers] | [@cnippet-dev / services-with-animated-hover-modal](https://21st.dev/@cnippet-dev/components/services-with-animated-hover-modal) | Design followed, coded fresh | svc-ac, svc-electrical |
| Which control? | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | ac-vents |
| Before you visit | [Technical sequences][technical] | [@crafterui / spine-accordion](https://21st.dev/@crafterui/components/spine-accordion) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## Car A/C (services/car-ac.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| Car A/C | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | svc-ac |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Airflow or temperature? | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | gallery-2 |
| What’s included | [Technical sequences][technical] | [@mokshithgujjeti / featuresgrid](https://21st.dev/@mokshithgujjeti/components/featuresgrid) | Design followed, coded fresh |  |
| In the bay | [Technical sequences][technical] | [@ln-dev7 / how-it-works-02](https://21st.dev/@ln-dev7/components/how-it-works-02) | Design followed, coded fresh | step-refill-ac, detail-2, step-check-vents |
| Cooling details | [Covers and gallery][covers] | [@kokonutd / carousel-cards](https://21st.dev/@kokonutd/components/carousel-cards) | Design followed, coded fresh | ac-compressor, ac-vents |
| Who it’s for | [Technical sequences][technical] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Before you visit | [Technical sequences][technical] | [@crafterui / spine-accordion](https://21st.dev/@crafterui/components/spine-accordion) | Design followed, coded fresh |  |
| Ask about Car A/C | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## Auto electrical (services/auto-electrical.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| Auto electrical | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | svc-electrical |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| A fault that comes and goes | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | tools-meter |
| What’s included | [Technical sequences][technical] | [@mokshithgujjeti / featuresgrid](https://21st.dev/@mokshithgujjeti/components/featuresgrid) | Design followed, coded fresh |  |
| In the bay | [Technical sequences][technical] | [@ln-dev7 / how-it-works-02](https://21st.dev/@ln-dev7/components/how-it-works-02) | Design followed, coded fresh | step-trace-fault, gallery-3, elec-fusebox |
| Electrical details | [Covers and gallery][covers] | [@kokonutd / carousel-cards](https://21st.dev/@kokonutd/components/carousel-cards) | Design followed, coded fresh | elec-wiring, elec-alternator |
| Who it’s for | [Technical sequences][technical] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Before you visit | [Technical sequences][technical] | [@crafterui / spine-accordion](https://21st.dev/@crafterui/components/spine-accordion) | Design followed, coded fresh |  |
| Ask about Auto electrical | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## How a visit works (how-a-visit-works.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| How a visit works | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | gallery-5 |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Show us the symptom. | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | ac-vents |
| In the bay | [Technical sequences][technical] | [@ln-dev7 / how-it-works-02](https://21st.dev/@ln-dev7/components/how-it-works-02) | Design followed, coded fresh | step-message, step-refill-ac, step-trace-fault, gallery-3, step-check-vents |
| Back at the controls | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## What to tell us (what-to-tell-us.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| What to tell us | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | guide-dashboard |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Start with one moment. | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | step-message |
| Air conditioning | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Details to mention | [Covers and gallery][covers] | [@kedhareswer / hover-expand-gallery](https://21st.dev/@kedhareswer/components/hover-expand-gallery) | Design followed, coded fresh | gallery-2, svc-electrical |
| Electrical faults | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## The workshop (the-workshop.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| The workshop | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | workshop-bay |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Style inspiration | [Covers and gallery][covers] | [@kedhareswer / hover-expand-gallery](https://21st.dev/@kedhareswer/components/hover-expand-gallery) | Design followed, coded fresh | gallery-4, gallery-2, gallery-3, gallery-5 |
| From cabin to bench | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## About (about.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| About | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | gallery-1 |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Al Saf Auto in Kalba | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | guide-dashboard |
| Your side of the story | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Style inspiration | [Covers and gallery][covers] | [@kedhareswer / hover-expand-gallery](https://21st.dev/@kedhareswer/components/hover-expand-gallery) | Design followed, coded fresh | tools-bench, elec-fusebox |
| Our side of the job | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## FAQ & booking (faq.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| FAQ & booking | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | detail-1 |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| Before you visit | [Technical sequences][technical] | [@crafterui / spine-accordion](https://21st.dev/@crafterui/components/spine-accordion) | Design followed, coded fresh |  |
| Ready to message? | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | step-message |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |

## Contact (contact.html)

| Section | Awwwards | 21st.dev | Code fetched | Photo slots |
|---|---|---|---|---|
| Masthead and contents menu | [Covers and gallery][covers] | [@hyperiux / directional-menu](https://21st.dev/@hyperiux/components/directional-menu) | Design followed, coded fresh |  |
| Contact | [Covers and gallery][covers] | [@ravikatiyar162 / hero-4](https://21st.dev/@ravikatiyar162/components/hero-4) | Design followed, coded fresh | closing |
| Cover separator | [Technical sequences][technical] | [@shadcnspace / separator-07](https://21st.dev/@shadcnspace/components/separator-07) | Design followed, coded fresh |  |
| 33 Abu Bakr Al Razi Street | [Story and contact][story] | [@uniquesonu / about-us-section](https://21st.dev/@uniquesonu/components/about-us-section) | Design followed, coded fresh | workshop-bay |
| Before you call | [Story and contact][story] | [@hero_ui / heroui-list-box](https://21st.dev/@hero_ui/components/heroui-list-box) | Design followed, coded fresh |  |
| Talk to Al Saf Auto | [Story and contact][story] | [@brijr / call-to-action-1](https://21st.dev/@brijr/components/call-to-action-1) | Design followed, coded fresh |  |
| Floating WhatsApp | [Technical sequences][technical] | [@bundui / floating-button](https://21st.dev/@bundui/components/floating-button) | Design followed, coded fresh |  |
| Footer and wordmark | [Covers and gallery][covers] | [@vilqor / wordmark-footer](https://21st.dev/@vilqor/components/wordmark-footer) | Code fetched: Yes |  |
