import { localPages } from '../src/content/localPages.ts';
import { CANONICAL_ORIGIN } from '../src/lib/seo-config.ts';

export { CANONICAL_ORIGIN };

// Routes à pré-rendre et/ou lister dans le sitemap.
// noindex: n'apparaît pas dans sitemap.xml ; prerender: toujours généré en HTML statique.
export const routes = [
  { path: '/', priority: 1.0 },
  { path: '/prestations', priority: 0.9 },
  { path: '/nettoyage-terrasse-bois-gironde', priority: 0.9 },
  ...localPages.map((p) => ({
    path: `/nettoyage-terrasse-bois-${p.slug}`,
    priority: ['bordeaux', 'arcachon', 'cap-ferret'].includes(p.slug) ? 0.8 : 0.7,
  })),
  { path: '/application-degriseur-terrasse-bois', priority: 0.8 },
  { path: '/a-propos', priority: 0.7 },
  { path: '/contact', priority: 0.9 },
  { path: '/mentions-legales', priority: 0.2, noindex: true },
  { path: '/admin', priority: 0.1, noindex: true },
];
