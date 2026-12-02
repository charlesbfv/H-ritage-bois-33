import { useLocation } from 'react-router-dom';
import { CANONICAL_ORIGIN } from '../lib/seo-config';

interface SeoProps {
  title: string;
  description: string;
  noindex?: boolean;
}

// Rend title/meta/link directement dans l'arbre React : React 19 les
// remonte automatiquement dans <head>, aussi bien côté client (SPA) que
// côté serveur (renderToString), sans dépendre d'un useEffect ni d'un DOM.
export default function Seo({ title, description, noindex = false }: SeoProps) {
  const { pathname } = useLocation();

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />
      <link rel="canonical" href={`${CANONICAL_ORIGIN}${pathname}`} />
    </>
  );
}
