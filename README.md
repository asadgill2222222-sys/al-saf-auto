# Al Saf Auto Electrical & A/C Repair

Static website for the workshop at 33 Abu Bakr Al Razi Street, Al Musalla, Kalba, Sharjah. The production origin is `https://al-saf-auto.vercel.app`.

The **Airflow** redesign pairs full-screen workshop photographs with a calm palette of off-white, cool steel and midnight navy. Three off-white vanes mark the header. Steel blue accents the links and floating WhatsApp button. Teko 570 sets the headings and Onest 450 sets the body text. On phones, the graphite Big Wordmark footer groups the links into three expandable sections above the fading light steel name.

**The owner has not confirmed WhatsApp on 055 856 7839.** The call and WhatsApp links both use the verified workshop phone number. Each WhatsApp link opens a message about the current page or service.

## Site pages

| Page | File |
|---|---|
| Home | `index.html` |
| Services | `services.html` |
| Car A/C | `services/car-ac.html` |
| Auto electrical | `services/auto-electrical.html` |
| How a visit works | `how-a-visit-works.html` |
| What to tell us | `what-to-tell-us.html` |
| The workshop | `the-workshop.html` |
| About | `about.html` |
| FAQ & booking | `faq.html` |
| Contact | `contact.html` |

## Vercel deployment

Choose the **Other** preset for a static site. Set the project root and output directory to `.`. Leave the install and build commands empty. The HTML, CSS, JavaScript, fonts and pictures are ready to serve. The QA tools run separately.

Home uses the canonical path `/`. All other pages keep the `.html` extension. The sitemap lists those ten URLs. Vercel serves `404.html` with root-relative assets and links at any missing path. The error page uses `noindex`.

To switch domains, substitute the new origin in the command below. The script reads the home canonical and updates the HTML, social preview URLs, sitemap, robots file and this README.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile performance

Each photo uses responsive WebP candidates with `srcset`, `sizes`, alt text and explicit width and height. Each photo hero has a matching responsive preload. The preload and image both use `fetchpriority="high"`. Images below the hero use `loading="lazy"` and `decoding="async"`.

Each page preloads both local WOFF2 fonts with `crossorigin` and uses `font-display: swap`. The pages share one stylesheet, `site.css`, and defer `site.js`.

Vercel caches images, fonts and the favicon for one year. When an asset changes, use the first eight characters of its SHA-256 hash as the `?v=` value in all matching URLs, including preloads and CSS. The 1200 × 630 WhatsApp preview keeps the same absolute URL without a query in Open Graph and Twitter tags. Cached previews may take time to refresh.

## Local checks

Run from the repository root with Chrome, Hallmark and the QA dependencies in `qa/node_modules` (`playwright-core`, `puppeteer-core`, `lighthouse` and `chrome-launcher`). Set `CHROME_PATH` if needed. The brightness check also uses Pillow and NumPy.

```sh
node qa/sloplint.mjs
node qa/check.mjs
python3 qa/contrast.py
node qa/hero-contrast.mjs
node qa/hero-brightness.mjs
node qa/lh.mjs
node qa/shots.mjs
```

The layout and lint checks include `404.html`. The layout check tests widths of 360, 390 and 430 px and a missing URL several directories deep. Mobile Lighthouse reports cover the ten content pages. Reports and screenshots go to `qa/reports/` and Hallmark captures go to `.hallmark/shots/`. Both directories are ignored by Git.

## Workshop details

The site links to reviews without displaying a star rating. Photos labelled “Style inspiration” illustrate the services.
