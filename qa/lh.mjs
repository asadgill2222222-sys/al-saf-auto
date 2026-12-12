import { dependency } from './dependencies.mjs';
import path from 'node:path';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
const {default:lighthouse} = await dependency('lighthouse');
const {launch} = await dependency('chrome-launcher');
import { reports as reportDir, pages, serve, executablePath, artifactName } from './server.mjs';

const out=path.join(reportDir,'lighthouse');
await mkdir(out,{recursive:true});
const rows=[];
const routes=process.argv.slice(2).map(route=>route==='/'?'index.html':route.replace(/^\//,''));
if(routes.some(route=>!pages.includes(route)))throw Error('Unknown Lighthouse route');

const {origin,server}=await serve();
try {
  for(const file of pages) {
    if(routes.length && !routes.includes(file)){
      const saved=JSON.parse(await readFile(path.join(out,artifactName(file)+'.json'),'utf8'));
      if(saved.page!==file)throw Error('Saved report route mismatch');
      rows.push({page:saved.page,...saved.categories});
      if(Object.values(saved.categories).some(score=>score<90))process.exitCode=1;
      continue;
    }
    const chrome=await launch({chromePath:executablePath,chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
    try {
    const {lhr}=await lighthouse(origin+'/'+file,{port:chrome.port,logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
    if(lhr.runtimeError) throw Error(lhr.runtimeError.message);
    const scores=Object.fromEntries(Object.entries(lhr.categories).map(([key,value])=>[key,Math.round(value.score*100)]));
    const metrics=Object.fromEntries(['largest-contentful-paint','cumulative-layout-shift','total-blocking-time'].map(k=>[k,lhr.audits[k].numericValue]));
    const findings = Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [
      key, category.auditRefs.filter(ref => ref.weight > 0).map(ref => lhr.audits[ref.id])
        .filter(audit => typeof audit.score === 'number' && audit.score < 0.9)
        .map(audit => ({id:audit.id, title:audit.title, score:audit.score, details:audit.details?.items}))
    ]));
    await writeFile(path.join(out,artifactName(file)+'.json'),JSON.stringify({page:file,categories:scores,metrics,findings},null,2)+'\n');
    if (Object.values(scores).some(score => score < 90)) process.exitCode = 1;
    rows.push({page:file,...scores});
    console.log(file, Object.values(scores).join(' / '), 'CLS', metrics['cumulative-layout-shift']);
    } finally {
      await chrome.kill();
    }
  }
  const table = ['# Mobile Lighthouse', '', '| Page | Performance | Accessibility | Best practices | SEO | CLS |', '|---|---:|---:|---:|---:|---:|'];
  const reports = new Map();
  const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
  for (const file of (await readdir(out)).filter(file => file.endsWith('.json'))) {
    const report = JSON.parse(await readFile(path.join(out, file), 'utf8'));
    if (reports.has(report.page)) throw Error('Duplicate report for ' + report.page);
    reports.set(report.page, report);
  }
  if (reports.size !== pages.length) throw Error('Unexpected Lighthouse report count');
  for (const page of pages) {
    const report = reports.get(page);
    const scores = categories.map(key => report?.categories[key]);
    if (!scores.every(Number.isInteger)) throw Error('Incomplete report for ' + page);
    const cls = report.metrics['cumulative-layout-shift'];
    if (!Number.isFinite(cls)) throw Error('Missing CLS for ' + page);
    table.push('| ' + [page, ...scores, cls].join(' | ') + ' |');
  }
  await writeFile(path.join(reportDir, 'lighthouse-summary.md'), table.join('\n') + '\n');
  console.table(rows);
} finally {
  server.close();
}
