import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { routes } from './routes.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const distDir = join(root, 'dist');

// React 19 remonte automatiquement <title>/<meta>/<link> (et les <link
// rel="preload"> qu'il génère pour les <img>) en tête de la sortie de
// renderToString, avant tout le reste du balisage. On sépare donc le
// début de la chaîne (ces balises) du reste (le vrai contenu de la page).
const LEADING_HEAD_TAGS =
  /^(?:\s*(?:<title>.*?<\/title>|<meta[^>]*\/?>|<link[^>]*\/?>))+/s;

function splitHead(html) {
  const match = html.match(LEADING_HEAD_TAGS);
  if (!match) return { head: '', body: html };
  return { head: match[0], body: html.slice(match[0].length) };
}

async function main() {
  const { render } = await import(join(root, 'dist-ssr', 'entry-server.js'));
  // Le template contient déjà un <title> et un <meta name="description"> génériques
  // (utiles tant que le JS n'a pas tourné) : on les retire avant d'injecter ceux,
  // propres à chaque route, renvoyés par le rendu React.
  const template = readFileSync(join(root, 'dist', 'index.html'), 'utf-8')
    .replace(/<title>.*?<\/title>/s, '')
    .replace(/<meta\s+name="description"[^>]*>/, '');

  for (const route of [...routes, { path: '/cette-page-nexiste-pas-404' }]) {
    const rendered = render(route.path);
    const { head, body } = splitHead(rendered);

    let page = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
    page = page.replace('</head>', `${head}</head>`);

    const isNotFound = route.path === '/cette-page-nexiste-pas-404';
    if (isNotFound) {
      writeFileSync(join(distDir, '404.html'), page);
      console.log('[prerender] 404 -> dist/404.html');
      continue;
    }

    const outDir =
      route.path === '/' ? distDir : join(distDir, route.path.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, 'index.html'), page);
    console.log(`[prerender] ${route.path} -> ${outDir.replace(root + '/', '')}/index.html`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
