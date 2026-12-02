import Seo from '../components/Seo';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-5 py-24 text-center">
      <Seo
        title="Page introuvable | Héritage Bois 33"
        description="Cette page n'existe pas ou a été déplacée."
        noindex
      />
      <h1 className="text-4xl font-semibold md:text-5xl">Page introuvable</h1>
      <p className="mt-4 text-base leading-relaxed text-ink/75">
        La page que vous cherchez n'existe pas ou a été déplacée. Voici
        quelques liens utiles pour continuer votre visite.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button to="/" variant="primary">
          Retour à l'accueil
        </Button>
        <Button to="/prestations" variant="secondary">
          Voir les prestations
        </Button>
      </div>
    </div>
  );
}
