import { readFile } from 'node:fs/promises';
import { dependency } from './dependencies.mjs';
import { inspectContrast } from './contrast-render.mjs';
const { chromium } = (await dependency('playwright-core')).default;
import { pages, serve, mobile, executablePath } from './server.mjs';

const widths = [360,390,430];
const files = [...pages, '404.html'];
const home = await readFile(new URL('../index.html', import.meta.url), 'utf8');
const siteOrigin = new URL(home.match(/<link rel="canonical" href="([^"]+)"/)[1]).origin;
const {server, origin} = await serve();
const issues = [];
let browser;

function inspectLayout() {
  const errors = [];
  if (document.documentElement.scrollWidth > document.documentElement.clientWidth) errors.push('Horizontal overflow');
  const scope = document.querySelector('dialog[open]') || document.body;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  for (let node; (node = walker.nextNode());) {
    if (!node.textContent.trim() || node.parentElement.closest('script,style,svg')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    if (range.getBoundingClientRect().height && node.parentElement.checkVisibility() &&
        parseFloat(getComputedStyle(node.parentElement).fontSize) < 16) {
      errors.push('Small text: ' + node.textContent.trim());
    }
  }
  for (const el of scope.querySelectorAll('a,button,summary,input,select,textarea')) {
    if (!el.checkVisibility({visibilityProperty:true})) continue;
    const rect = el.getBoundingClientRect();
    if (rect.width < 44 || rect.height < 44) errors.push('Small target: ' + el.outerHTML.slice(0,120));
  }
  return errors;
}

function inspectLoading(file) {
  const errors = [];
  const resources = performance.getEntriesByType('resource');
  const fonts = [...document.querySelectorAll('link[rel="preload"][as="font"]')];
  if (fonts.length !== 2 || fonts.some(font => !font.hasAttribute('crossorigin') ||
      font.type !== 'font/woff2' || resources.filter(r => r.name === font.href).length !== 1) ||
      [...document.fonts].some(face => face.display !== 'swap' || face.status !== 'loaded')) {
    errors.push('Check local font preloads and font-display');
  }
  if (!document.querySelector('script[defer][src$="site.js"]')) errors.push('Site script is not deferred');
  if (file === '404.html') return errors;

  const hero = document.querySelector('.hero picture img');
  if (!hero?.naturalWidth) return [...errors, 'Hero did not load'];
  const sources = [...hero.parentElement.querySelectorAll('source')];
  if (!sources.length) sources.push(hero);
  const preloads = [...document.querySelectorAll('link[rel="preload"][as="image"]')];
  if (preloads.length !== sources.length ||
      preloads.filter(link => matchMedia(link.media || 'all').matches).length !== 1 ||
      sources.some(source => !preloads.some(link => (link.media || 'all') === (source.media || 'all') &&
        link.imageSrcset === source.srcset && link.imageSizes === source.sizes && link.fetchPriority === 'high'))) {
    errors.push('Hero preload does not match picture');
  }
  const candidates = new Set(sources.flatMap(source => source.srcset.split(',').map(item =>
    new URL(item.trim().split(/\s+/)[0], document.baseURI).href)));
  const fetched = resources.filter(r => candidates.has(r.name));
  if (fetched.length !== 1 || fetched[0].name !== hero.currentSrc) errors.push('Expected one hero request');
  return errors;
}

async function inspectReferences({file, pages, siteOrigin}) {
  const errors = [];
  const urls = new Set();
  const servicePage = file.startsWith('services/');
  const canonical = siteOrigin + '/' + (file === 'index.html' ? '' : file);
  const preview = siteOrigin + '/images/whatsapp-preview.jpg';
  function checkTag(selector, key, value) {
    const matches = document.querySelectorAll(selector);
    const actual = matches[0]?.getAttribute(key);
    if (matches.length !== 1 || !actual || (value !== undefined && actual !== value)) {
      errors.push('Missing, duplicate or incorrect ' + selector);
    }
  }
  checkTag('link[rel="canonical"]', 'href', canonical);
  const description = document.querySelector('meta[name="description"]')?.content;
  const meta = {
    'description':description, 'theme-color':'#0F172A', 'og:type':'website', 'og:locale':'en_AE',
    'og:site_name':'Al Saf Auto Electrical & A/C Repair', 'og:title':document.title,
    'og:description':description, 'og:url':canonical, 'og:image':preview,
    'og:image:width':'1200', 'og:image:height':'630', 'og:image:alt':undefined,
    'twitter:card':'summary_large_image', 'twitter:title':document.title,
    'twitter:description':description, 'twitter:image':preview,
  };
  if (file === '404.html') meta.robots = 'noindex';
  for (const [name, content] of Object.entries(meta)) {
    const attr = name.startsWith('og:') ? 'property' : 'name';
    checkTag('meta[' + attr + '="' + name + '"]', 'content', content);
  }
  const expected = new URL('https://wa.me/971558567839');
  function checkReference(value, base, isLink = false) {
    let url;
    try {
      url = new URL(value, base);
      // Test published metadata against the local files before deployment.
      if (url.origin === siteOrigin) url = new URL(url.pathname + url.search + url.hash, location.origin);
    } catch {
      errors.push('Invalid URL ' + value);
      return;
    }
    if (isLink && /wa\.me/i.test(value)) {
      if (url.origin !== expected.origin || url.pathname !== expected.pathname ||
          url.username || url.password || url.hash || /%(?![0-9a-f]{2})/i.test(value) ||
          [...url.searchParams.keys()].some(key => key !== 'text') ||
          (url.search && (url.searchParams.getAll('text').length !== 1 || !url.searchParams.get('text')?.trim()))) {
        errors.push('Invalid WhatsApp link ' + value);
      }
    }
    if (isLink && url.hostname === 'wa.me' && !url.searchParams.get('text')?.startsWith("Hello Al Saf Auto, I'd like to")) errors.push('Incorrect prefill');
    if (url.protocol === 'tel:' && url.href !== 'tel:+971558567839') errors.push('Incorrect phone');
    if (url.hostname.endsWith('google.com') && url.href !== 'https://www.google.com/maps/search/?api=1&query=Al%20Saf%20Auto%20Elect.%20%26%20A%2FC%20Repair&query_place_id=ChIJbcofgCD79D4RNo0TRjbn5xs') errors.push('Incorrect Maps link');
    if (url.origin === location.origin) urls.add(url.href);
    else if (!isLink && !['data:', 'blob:'].includes(url.protocol)) errors.push('Remote asset ' + value);
  }
  for (const el of document.querySelectorAll('[src],[href],[srcset],[imagesrcset],meta[property="og:image"],meta[property="og:url"],meta[name="twitter:image"]')) {
    for (const key of ['src','href','srcset','imagesrcset','content']) {
      const value = el.getAttribute(key);
      if (!value) continue;
      const items = key.endsWith('srcset') ? value.split(',').map(item => item.trim().split(/\s+/)[0]) : [value];
      for (const item of items) {
        if (file === '404.html' && !/^(?:\/(?!\/)|https:\/\/|tel:)/.test(item)) errors.push('Relative 404 URL ' + item);
        checkReference(item, document.baseURI, el.tagName === 'A');
      }
    }
  }
  const visitedSheets = new Set();
  function inspectSheet(sheet) {
    if (visitedSheets.has(sheet)) return;
    visitedSheets.add(sheet);
    const base = sheet.href || document.baseURI;
    for (const rule of sheet.cssRules) {
      for (const match of rule.cssText.matchAll(/url\(\s*["']?([^"')]+?)["']?\s*\)/gi)) checkReference(match[1], base);
      if (rule.styleSheet) inspectSheet(rule.styleSheet);
    }
  }
  for (const sheet of document.styleSheets) inspectSheet(sheet);
  const homeTitle = document.querySelector(".hero.home h1"); if(homeTitle && homeTitle.innerText.split("\n").length>2)errors.push("Home title wrap");
  const floating = document.querySelector('a.float');
  if (!floating || floating.href !== document.querySelector('.closing .primary').href ||
      floating.getAttribute('aria-label') !== 'Chat with Al Saf Auto Electrical & A/C Repair on WhatsApp') errors.push('Incorrect floating WhatsApp link');
  const pageName = document.querySelector('.hero').classList.contains('home') ? 'home' : document.querySelector('h1').textContent.trim().toLowerCase();
  const enquirySubject = document.querySelector('.hero.home') ? 'Home' : document.querySelector('h1').textContent.trim();
  if (!floating || !new URL(floating.href).searchParams.get("text").includes(enquirySubject)) errors.push("Incorrect floating enquiry");
  for(const a of document.querySelectorAll('a[href*="wa.me"]')) {
    if (!new URL(a.href).searchParams.get('text')?.toLowerCase().includes(pageName)) errors.push('Missing page in prefill');
  }
  if ([...document.links].some(a => a.origin !== location.origin && a.protocol !== 'tel:' && !['wa.me', 'www.google.com'].includes(a.hostname))) errors.push('Unexpected external destination');
  const ratings = [...document.body.innerText.matchAll(/\d\.\d on Google/g)];
  if (ratings.length > 1 || ratings.length && !document.querySelector('.closing').innerText.includes(ratings[0][0])) errors.push('Misplaced rating');
  const tel = document.querySelector('.closing a[href="tel:+971558567839"]');
  const mapLinks = [...document.querySelectorAll('.closing a')].filter(link => link.hostname === 'www.google.com');
  if (!tel || !['Open in Google Maps','Read our reviews on Google'].every(label => mapLinks.some(link => link.textContent === label))) errors.push('Missing contact details');

  for(const node of document.querySelectorAll('header a,header button,.hero-copy,.hero-inner,.hero h1,.hero p,.hero a')) {
    const style=getComputedStyle(node);
    if(style.backgroundColor!=='rgba(0, 0, 0, 0)' || style.backgroundImage!=='none') errors.push('Box behind hero text');
  }
  const menuRoutes = [...document.querySelectorAll('#menu nav a')].map(a=>a.pathname);
  const order = pages.map(page => '/' + page);
  if(menuRoutes.join()!==order.join()) errors.push('Menu routes');
  for(const image of document.images){
    const hero=!!image.closest('.hero');
    if(!image.closest('picture') || !image.srcset || !image.sizes || !image.alt || !image.hasAttribute('width') || !image.hasAttribute('height')) errors.push('Incomplete image metadata');
    if(hero ? image.loading==='lazy'||image.fetchPriority!=='high' : image.loading!=='lazy'||image.decoding!=='async') errors.push('Image loading');
  }
  for(const el of document.querySelectorAll('.step picture')) {
    const r=el.getBoundingClientRect();
    if(Math.abs(r.width/r.height-.8)>.015) errors.push('Step image aspect ratio');
  }
  if (servicePage) {
    for (const selector of ['.spread','.included','.journey','.finishing','.audience','.faq-section','.enquiry','.closing']) {
      if (!document.querySelector(selector)) errors.push('Missing ' + selector);
    }
    if (![3,4].includes(document.querySelectorAll('.step').length) || document.querySelectorAll('details').length < 5) errors.push('Incomplete service sections');
    if (![...document.querySelectorAll('h2')].some(h => h.textContent === 'Who it’s for')) errors.push('Missing audience');
    const name = document.querySelector('h1')?.textContent.trim();
    const prefill = "Hello Al Saf Auto, I'd like to ask about " + name + ".";
    if (![...document.querySelectorAll('a[href^="https://wa.me/"]')].some(link =>
      new URL(link.href).searchParams.get('text') === prefill)) errors.push('Missing exact service enquiry');
  }
  await Promise.all([...urls].map(async href => {
    const url = new URL(href);
    try {
      const response = await fetch(url, {method:url.hash ? 'GET' : 'HEAD'});
      if (!response.ok) {
        errors.push('Missing ' + href);
      } else if (url.hash) {
        const html = new DOMParser().parseFromString(await response.text(), 'text/html');
        if (!html.getElementById(decodeURIComponent(url.hash.slice(1)))) errors.push('Missing fragment ' + href);
      }
    } catch (error) {
      errors.push('Cannot check ' + href + ' (' + error.message + ')');
    }
  }));
  return errors;
}

async function inspectDetails(page, report, servicePage) {
  const details = await page.locator('details').all();
  if (servicePage && !details.length) report('Missing service FAQs');
  for (const item of details) {
    const summary = item.locator(':scope > summary');
    const name = await summary.textContent();
    const wasOpen = await item.evaluate(el => el.open);
    await summary.focus();
    await page.keyboard.press('Enter');
    if (await item.evaluate(el => el.open) === wasOpen) report('Enter failed on ' + name);
    await page.keyboard.press('Space');
    if (await item.evaluate(el => el.open) !== wasOpen) report('Space failed on ' + name);
  }
}

try {
  const sitemap = await (await fetch(origin + '/sitemap.xml')).text();
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
  const expected = pages.map(file => siteOrigin + '/' + (file === 'index.html' ? '' : file));
  if (urls.length !== expected.length || expected.some(url => !urls.includes(url))) issues.push('Incorrect sitemap');
  const robots = await (await fetch(origin + '/robots.txt')).text();
  if (!robots.includes('User-agent: *') || !robots.includes('Allow: /') ||
      !robots.includes('Sitemap: ' + siteOrigin + '/sitemap.xml')) issues.push('Incorrect robots.txt');

  browser = await chromium.launch({executablePath,args:['--no-sandbox']});
  for (const file of files) {
    const route = '/' + file;
    const servicePage = file.startsWith('services/');
    for (const width of widths) {
      const page = await browser.newPage(mobile(width));
      const report = message => issues.push(route + ' ' + width + ': ' + message);
      page.on('pageerror', error => report(error.message));
      page.on('response', response => { if (response.status() >= 400) report(response.status() + ' ' + response.url()); });
      page.on('request', request => { if (new URL(request.url()).origin !== origin) report('Remote request ' + request.url()); });
      await page.goto(origin + route);
      await page.evaluate(() => document.fonts.ready);
      (await page.evaluate(inspectLoading, file)).forEach(report);
      (await page.evaluate(inspectLayout)).forEach(report);
      if (width === widths[0]) (await page.evaluate(inspectReferences, {file, pages, siteOrigin})).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      for (const disclosure of await page.locator('details').all()) {
        const wasOpen = await disclosure.evaluate(el => el.open);
        await disclosure.evaluate(el => el.open = true);
        (await page.evaluate(inspectLayout)).forEach(report);
        (await page.evaluate(inspectContrast)).forEach(report);
        await disclosure.evaluate((el, open) => el.open = open, wasOpen);
      }
      const floating = page.locator('.float');
      if (await floating.isVisible() || !await floating.evaluate(el => el.inert)) report('Floating link active at the hero');
      // On the short error page the closing links immediately follow the message.
      if (file !== '404.html') {
        await page.evaluate(() => scrollTo(0, document.querySelector('.hero').getBoundingClientRect().bottom + 10));
        await floating.waitFor({state:'visible'});
        if (await floating.evaluate(el => el.inert)) report('Floating link inert after hero');
        (await page.evaluate(inspectLayout)).forEach(report);
      }
      await page.locator('.closing .primary').evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      await floating.waitFor({state:'hidden'});
      await inspectDetails(page, report, servicePage);
      const toggle = page.getByRole('button',{name:'Open menu'});
      await toggle.click();
      if (!await page.getByRole('dialog').isVisible() || await toggle.getAttribute('aria-expanded') !== 'true') report('Menu failed to open');
      (await page.evaluate(inspectLayout)).forEach(report);
      (await page.evaluate(inspectContrast)).forEach(report);
      const menuItems=page.locator('#menu a,#menu button');
      await menuItems.last().focus();
      await page.keyboard.press('Tab');
      if(!await menuItems.first().evaluate(el=>el===document.activeElement)) report('Tab escaped menu');
      await page.keyboard.press('Shift+Tab');
      if(!await menuItems.last().evaluate(el=>el===document.activeElement)) report('Shift+Tab escaped menu');
      await page.keyboard.press('Escape');
      await page.waitForFunction(() => !document.querySelector('dialog[open]') && document.activeElement === document.querySelector('.toggle'));
      await page.close();
    }
    if (servicePage) {
      const page = await browser.newPage({...mobile(390), javaScriptEnabled:false});
      await page.goto(origin + route);
      await inspectDetails(page, message => issues.push(route + ' without JavaScript: ' + message), true);
      await page.close();
    }
    console.log(route, widths.join('/'));
  }
  // At a square viewport home must switch to the landscape photo exactly once.
  for (const width of [843,844,1280]) {
    const page = await browser.newPage({viewport:{width,height:844}});
    await page.goto(origin + '/');
    await page.evaluate(() => document.fonts.ready);
    for (const error of await page.evaluate(inspectLoading, 'index.html')) issues.push('/ ' + width + ': ' + error);
    const photo = await page.locator('.hero img').evaluate(img => img.currentSrc);
    if (!photo.includes(width < 844 ? 'hero-mobile-' : 'hero-wide-')) issues.push('Wrong home crop at ' + width);
    await page.close();
  }
  const missing = await browser.newPage(mobile(390));
  missing.on('pageerror', error => issues.push('Nested 404: ' + error.message));
  const response = await missing.goto(origin + '/services/ac/missing/page.html');
  if (response.status() !== 404) issues.push('Missing URL did not return HTTP 404');
  await missing.evaluate(() => document.fonts.ready);
  issues.push(...await missing.evaluate(inspectLoading, '404.html'));
  issues.push(...await missing.evaluate(inspectReferences, {file:'404.html', pages, siteOrigin}));
  await missing.getByRole('button',{name:'Open menu'}).click();
  if (!await missing.getByRole('dialog').isVisible()) issues.push('Nested 404 menu failed');
  await missing.close();
} finally {
  await browser?.close();
  server.close();
}
console.log(issues.length ? issues.join('\n') : 'ALL OK at 360/390/430 on all ' + files.length + ' pages, including rendered contrast, responsive preloads and nested 404');
process.exitCode = issues.length ? 1 : 0;
