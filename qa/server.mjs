import http from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const reports = fileURLToPath(new URL('./reports/', import.meta.url));
await mkdir(reports, {recursive:true});

export const pages = [
  'index.html',
  'services.html',
  'services/car-ac.html',
  'services/auto-electrical.html',
  'how-a-visit-works.html',
  'what-to-tell-us.html',
  'the-workshop.html',
  'about.html',
  'faq.html',
  'contact.html',
];
export const artifactName = route => route.replace(/\.html$/, '').replaceAll('/', '-');
export const executablePath = process.env.CHROME_PATH || '/usr/bin/google-chrome';
const published = new Set([...pages, '404.html', 'site.css', 'site.js', 'favicon.svg', 'robots.txt', 'sitemap.xml']);
const mime = {
  html:'text/html; charset=utf-8', css:'text/css', js:'text/javascript', txt:'text/plain',
  xml:'application/xml', webp:'image/webp', woff2:'font/woff2', svg:'image/svg+xml', jpg:'image/jpeg',
};

export async function serve() {
  const missing = await readFile(path.join(root, '404.html'));
  const server = http.createServer(async (req, res) => {
    try {
      const {pathname} = new URL(req.url, 'http://localhost');
      const name = pathname === '/' ? 'index.html' : decodeURIComponent(pathname.slice(1));
      if (!published.has(name) && !/^(?:fonts\/[\w-]+\.woff2|images\/[\w-]+\.(?:webp|jpg))$/.test(name)) {
        throw Error('Outside published site');
      }
      const file = path.join(root, name);
      const info = await stat(file);
      if (!info.isFile()) throw Error('Expected a file');
      const data = req.method === 'HEAD' ? undefined : await readFile(file);
      res.writeHead(200, {'content-type':mime[path.extname(file).slice(1)], 'content-length':info.size});
      res.end(data);
    } catch {
      res.writeHead(404, {'content-type':mime.html, 'content-length':missing.length});
      res.end(req.method === 'HEAD' ? undefined : missing);
    }
  });
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  return {server, origin:'http://127.0.0.1:' + server.address().port};
}
export const mobile = width => ({viewport:{width,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2});

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const {origin} = await serve();
  console.log(origin);
}
