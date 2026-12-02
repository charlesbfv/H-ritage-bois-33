import Button from '../components/Button';
import Seo from '../components/Seo';
import { Link } from 'react-router-dom';
import { prestations } from '../content/prestations';
import { CheckIcon, DropletIcon, ShieldIcon, SlidersIcon, SparkleIcon } from '../components/icons';

const iconFor = { droplet: DropletIcon, sparkle: SparkleIcon, shield: ShieldIcon };

const faq = [
  {
    q: "Combien coûte un nettoyage de terrasse en bois ?",
    a: "Le prix dépend du niveau de propreté initial du bois, de l'essence et de la surface à traiter. Chaque devis est établi sur mesure après évaluation de votre terrasse — contactez-nous pour un chiffrage gratuit et sans engagement.",
  },
  {
    q: 'Quelle est la différence entre les 3 formules ?',
    a: "Le nettoyage simple à eau enlève poussières et saletés superficielles. Le nettoyage avec produits traite en profondeur les bois sales ou tachés. La troisième formule ajoute l'application d'un dégriseur pour retrouver l'aspect d'origine du bois, même grisé.",
  },
  {
    q: 'À quelle fréquence faut-il nettoyer sa terrasse en bois ?',
    a: "En général une à deux fois par an suffit, idéalement au printemps avant la saison d'utilisation. Une terrasse très ombragée, proche de la mer ou de végétation peut nécessiter un entretien plus fréquent.",
  },
  {
    q: "Intervenez-vous sur toutes les essences de bois ?",
    a: "Oui : pin traité autoclave, bois exotiques (ipé, teck, cumaru), bois composite... nous adaptons le produit et la méthode à chaque essence pour ne pas l'abîmer.",
  },
];

export default function Prestations() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  return (
    <div>
      <Seo
        title="Prestations de nettoyage et entretien de terrasse bois | Héritage Bois 33"
        description="Nettoyage simple, nettoyage en profondeur, application de dégriseur : découvrez nos 3 formules d'entretien de terrasse en bois adaptées à votre essence de bois, dans toute la Gironde."
      />
      <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      <section className="bg-white/40 py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <h1 className="text-4xl font-semibold md:text-5xl">Nos prestations</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ink/75">
            Trois formules de nettoyage, pensées selon le type de bois et le
            niveau de propreté de votre terrasse, pour un résultat toujours
            adapté.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="space-y-8">
          {prestations.map((p, i) => {
            const Icon = iconFor[p.icon];
            return (
              <div
                key={p.title}
                className="grid gap-8 rounded-2xl border border-stone/15 bg-white p-8 shadow-sm md:grid-cols-[auto_1fr] md:items-start"
              >
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-wood/10 text-wood">
                    <Icon className="h-7 w-7" />
                  </span>
                  <span className="font-mont text-xs font-semibold uppercase tracking-wide text-gold">
                    Étape {i + 1}
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-semibold text-wood">{p.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-ink/80">{p.description}</p>
                  <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                    {p.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-ink/80">
                        <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  {p.icon === 'shield' && (
                    <Link
                      to="/application-degriseur-terrasse-bois"
                      className="mt-4 inline-block text-sm font-semibold text-forest hover:underline"
                    >
                      En savoir plus sur l'application du dégriseur →
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tarification */}
        <div className="mt-12 rounded-2xl bg-forest/5 p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest/15 text-forest">
              <SlidersIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-xl font-semibold text-wood">Un devis toujours personnalisé</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/80">
                Le prix de la prestation évolue selon deux critères principaux :
              </p>
              <ul className="mt-3 space-y-2 text-sm text-ink/80">
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-forest" />
                  Le niveau de propreté initial du bois
                </li>
                <li className="flex items-center gap-2">
                  <CheckIcon className="h-4 w-4 text-forest" />
                  L'essence du bois utilisée pour votre terrasse
                </li>
              </ul>
              <p className="mt-4 text-sm text-ink/70">
                Chaque devis est établi sur mesure, après évaluation de votre
                terrasse.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-center text-2xl font-semibold">Questions fréquentes</h2>
          <div className="mt-8 space-y-4">
            {faq.map((item) => (
              <div key={item.q} className="rounded-2xl border border-stone/15 bg-white p-6 shadow-sm">
                <h3 className="text-base font-semibold text-wood">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Button to="/contact" variant="primary">
            Demander mon devis personnalisé
          </Button>
        </div>
      </section>
    </div>
  );
}
