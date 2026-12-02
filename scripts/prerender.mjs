import { preview } from 'vite';
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { routes, CANONICAL_ORIGIN } from './routes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const distDir = join(root, 'dist');

// Dans ce sandbox de dev, Chromium est déjà installé à cet emplacement fixe
// (PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 empêche le téléchargement normal de Playwright).
// Ailleurs (Vercel, poste local), Playwright télécharge et résout son propre
// Chromium automatiquement : on laisse alors `executablePath` undefined.
const SANDBOX_CHROMIUM = '/opt/pw-browsers/chromium';
const executablePath = existsSync(SANDBOX_CHROMIUM) ? SANDBOX_CHROMIUM : undefined;

async function main() {
  const server = await preview({ root, preview: { port: 4321, strictPort: true } });
  const base = 'http://localhost:4321';

  const browser = await chromium.launch({
    executablePath,
    args: ['--no-sandbox'],
  });
  const page = await browser.newPage();

  for (const route of routes) {
    const url = `${base}${route.path}`;
    await page.goto(url, { waitUntil: 'networkidle' });
    // Laisse le temps à notre composant Seo (useEffect) de poser title/meta/h1.
    await page.waitForSelector('h1', { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(150);

    let html = await page.content();
    // Le canonical posé côté client pointe vers localhost pendant le pré-rendu : on corrige.
    html = html.replaceAll(base, CANONICAL_ORIGIN);

    const outDir =
      route.path === '/' ? distDir : join(distDir, route.path.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), html);

    console.log(`[prerender] ${route.path} -> ${outDir.replace(root + '/', '')}/index.html`);
  }

  // Page 404 statique (convention Vercel : 404.html à la racine de l'output).
  const notFoundUrl = `${base}/cette-page-nexiste-pas-404`;
  await page.goto(notFoundUrl, { waitUntil: 'networkidle' });
  await page.waitForSelector('h1', { timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(150);
  let notFoundHtml = await page.content();
  notFoundHtml = notFoundHtml.replaceAll(base, CANONICAL_ORIGIN);
  writeFileSync(join(distDir, '404.html'), notFoundHtml);
  console.log('[prerender] 404 -> dist/404.html');

  await browser.close();
  await server.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
