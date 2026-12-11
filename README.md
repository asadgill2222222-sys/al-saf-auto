# Al Saf Auto Electrical & A/C Repair

Static website for the car A/C and auto electrical repair workshop at 33 Abu Bakr Al Razi Street, Al Musalla, Kalba, Sharjah.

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

Import the repository using the Other framework preset. Use the repository root as the project directory, leave the install and build commands empty, and serve the output from `.`. Vercel uses `404.html` for missing pages.

The site origin is `https://al-saf-auto.vercel.app`. When the domain changes, run the command below before deployment. It updates the page metadata, crawler files and origin in this document.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile performance

Each photo uses responsive WebP candidates with `srcset`, `sizes`, alt text and explicit width and height. Each photo hero has a matching responsive preload. The preload and image both use `fetchpriority="high"`. Images below the hero use `loading="lazy"` and `decoding="async"`.

Each page preloads the two above-the-fold self-hosted WOFF2 fonts. Both faces use `font-display: swap`. The pages share one stylesheet and defer the site script.

Run `node qa/check.mjs`, `node qa/sloplint.mjs` and `node qa/lh.mjs` with the shared QA dependencies and Chrome available. Mobile Lighthouse reports in `lighthouse/` record performance and cumulative layout shift for each content page.

## Workshop details

The owner still needs to confirm the WhatsApp number **055 856 7839**. The Google rating could not be read live. The closing section links to “Read our reviews on Google” and displays no star rating. Images labelled “Style inspiration” illustrate the services and do not depict the client’s work.
