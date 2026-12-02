export interface FaqItem {
  q: string;
  a: string;
}

export interface LocalPageContent {
  slug: string;
  ville: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  intro: string;
  contexte: string[];
  points: string[];
  faq: FaqItem[];
}

export const localPages: LocalPageContent[] = [
  {
    slug: 'bordeaux',
    ville: 'Bordeaux',
    titleTag: 'Nettoyage de terrasse en bois à Bordeaux | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois à Bordeaux et son agglomération (Mérignac, Pessac, Talence, Bègles, Le Bouscat...). Devis gratuit, intervention rapide.",
    h1: 'Nettoyage de terrasse en bois à Bordeaux',
    intro:
      "Héritage Bois 33 intervient à Bordeaux et dans toute son agglomération pour redonner à vos terrasses en bois leur éclat d'origine — jardins, cours intérieures, terrasses de bar ou de restaurant.",
    contexte: [
      "Le climat océanique de Bordeaux, avec ses pluies fréquentes et son taux d'humidité élevé, favorise l'apparition de mousses, lichens et taches vertes sur les terrasses en bois exposées à l'ombre ou peu ventilées — un phénomène particulièrement visible dans les jardins arborés typiques des quartiers résidentiels bordelais.",
      "Que vous soyez à Bordeaux même ou dans l'agglomération (Mérignac, Pessac, Talence, Bègles, Le Bouscat, Villenave-d'Ornon...), nous adaptons notre intervention à la configuration de votre extérieur : petites cours de ville, grandes terrasses de maisons de la métropole, ou espaces extérieurs professionnels.",
      "Les terrasses en pin traité très répandues dans les lotissements de la métropole demandent un entretien régulier pour ne pas griser trop vite, tandis que les cours intérieures bordelaises, souvent pavées ou dallées autour d'un platelage en bois, accumulent vite l'humidité faute de circulation d'air suffisante.",
    ],
    points: [
      "Intervention dans Bordeaux et toute la métropole bordelaise",
      "Traitement adapté aux terrasses ombragées, plus sujettes aux mousses",
      "Solutions pour particuliers, copropriétés et professionnels (bars, restaurants, hôtels)",
    ],
    faq: [
      {
        q: 'Intervenez-vous aussi à Mérignac, Pessac ou Talence ?',
        a: "Oui, nous couvrons l'ensemble de la métropole bordelaise : Mérignac, Pessac, Talence, Bègles, Le Bouscat, Villenave-d'Ornon, Gradignan et les communes avoisinantes.",
      },
      {
        q: 'Ma terrasse est en cour intérieure, peu ensoleillée : est-ce un problème ?',
        a: "Non, c'est au contraire notre spécialité sur Bordeaux : les terrasses ombragées grisent et moussent plus vite, nous adaptons le traitement (produit et temps de pose) en conséquence.",
      },
    ],
  },
  {
    slug: 'arcachon',
    ville: 'Arcachon',
    titleTag: 'Nettoyage de terrasse en bois à Arcachon | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois à Arcachon et sur le Bassin. Spécialiste du bois exposé à l'air marin. Devis gratuit.",
    h1: 'Nettoyage de terrasse en bois à Arcachon',
    intro:
      'Sur le Bassin d\'Arcachon, le bois des terrasses est mis à rude épreuve par l\'air marin. Héritage Bois 33 redonne éclat et protection aux terrasses exposées au climat côtier.',
    contexte: [
      "L'air chargé en embruns salins accélère le grisaillement naturel du bois et favorise le dépôt de sel et de sable sur les lames de terrasse — un phénomène que l'on retrouve sur la plupart des villas arcachonnaises, qu'elles soient au Moulleau, à Pyla-sur-Mer ou au centre-ville.",
      "Beaucoup de résidences secondaires du bassin n'étant occupées qu'une partie de l'année, un nettoyage avant la saison estivale permet de retrouver une terrasse impeccable pour profiter pleinement des beaux jours, sans les taches et le grisaillement accumulés pendant l'hiver.",
      "Les quatre villes d'Arcachon (Ville d'Été, Ville d'Hiver, Ville d'Automne, Ville de Printemps) comptent de nombreuses villas anciennes avec terrasses en bois exotique ou en pin, où le sel et l'humidité marine s'infiltrent facilement dans les assemblages si l'entretien n'est pas régulier.",
    ],
    points: [
      "Expertise du bois exposé à l'air marin et aux embruns",
      "Remise en état avant la saison estivale pour les résidences secondaires",
      "Intervention à Arcachon, Le Moulleau, Pyla-sur-Mer et alentours",
    ],
    faq: [
      {
        q: "Quand faut-il nettoyer sa terrasse sur le Bassin d'Arcachon ?",
        a: "Idéalement au printemps, avant la saison estivale, pour éliminer le grisaillement et les dépôts accumulés pendant l'hiver et profiter d'une terrasse impeccable dès les beaux jours.",
      },
      {
        q: 'Intervenez-vous en résidence secondaire en notre absence ?',
        a: "Oui, c'est une situation très fréquente sur Arcachon : nous nous organisons avec vous pour intervenir même si vous n'êtes pas sur place, avec photos avant/après à l'appui.",
      },
    ],
  },
  {
    slug: 'cap-ferret',
    ville: 'Cap Ferret',
    titleTag: 'Nettoyage de terrasse en bois au Cap Ferret | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois au Cap Ferret. Spécialiste des bois exotiques (ipé, teck) exposés au sable et à l'air marin. Devis gratuit.",
    h1: 'Nettoyage de terrasse en bois au Cap Ferret',
    intro:
      "Les villas du Cap Ferret disposent souvent de belles terrasses en bois exotique. Héritage Bois 33 propose un entretien adapté à ces essences nobles et à leur environnement particulier.",
    contexte: [
      "Entre pins, sable et air iodé, les terrasses du Cap Ferret sont exposées à des contraintes spécifiques : résine des pins, sable fin qui s'incruste entre les lames, et humidité saline qui accélère le grisaillement, y compris sur les bois exotiques comme l'ipé ou le teck, réputés pourtant très résistants.",
      "Pour les propriétés de bord de bassin ou proches de l'océan, nous privilégions des méthodes de nettoyage respectueuses de ces bois précieux, afin de préserver leur teinte et leur longévité tout en éliminant les dépôts accumulés.",
      "Les villas du Cap Ferret, de la pointe à L'Herbe en passant par les Jacquets et Piraillan, ont souvent des terrasses en bois exotique installées depuis plusieurs années : un entretien mal adapté (pression trop forte, produit trop agressif) peut les abîmer durablement, d'où l'importance d'une méthode douce et maîtrisée.",
    ],
    points: [
      "Entretien adapté aux bois exotiques (ipé, teck, cumaru)",
      "Élimination du sable et de la résine incrustés entre les lames",
      "Intervention sur toute la presqu'île, côté bassin comme côté océan",
    ],
    faq: [
      {
        q: 'Le nettoyage haute pression abîme-t-il les bois exotiques du Cap Ferret ?',
        a: "Mal maîtrisé, oui : une pression trop forte peut lever les fibres du bois. Nous adaptons la pression et la méthode à chaque essence pour nettoyer sans l'abîmer.",
      },
      {
        q: 'Travaillez-vous aussi côté village (L\'Herbe, les Jacquets, Piraillan) ?',
        a: "Oui, nous intervenons sur toute la presqu'île du Cap Ferret, quel que soit le village ou le secteur.",
      },
    ],
  },
  {
    slug: 'le-teich',
    ville: 'Le Teich',
    titleTag: 'Nettoyage de terrasse en bois au Teich | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois au Teich, au fond du Bassin d'Arcachon. Devis gratuit, intervention rapide.",
    h1: 'Nettoyage de terrasse en bois au Teich',
    intro:
      "Au fond du Bassin d'Arcachon, entre marais et Parc ornithologique, Héritage Bois 33 entretient les terrasses en bois des maisons du Teich exposées à un environnement humide et boisé.",
    contexte: [
      "La proximité des marais et des prés salés typiques du Teich entretient une humidité ambiante élevée toute l'année, propice au développement de mousses et de champignons sur les terrasses peu exposées au soleil, notamment près des zones boisées et des roselières.",
      "Beaucoup de propriétés du Teich profitent d'un cadre naturel préservé, avec des terrasses en bois donnant sur le jardin ou les prés salés : un entretien régulier permet de préserver ce cadre sans compromettre la longévité du bois.",
    ],
    points: [
      "Traitement adapté à l'humidité des zones proches des marais",
      "Élimination des mousses et champignons sur bois peu ensoleillé",
      "Intervention au Teich et dans les hameaux alentour",
    ],
    faq: [
      {
        q: 'Ma terrasse est très moussue à cause de la proximité des marais, est-ce traitable ?',
        a: "Oui, c'est une situation courante au Teich. Un nettoyage en profondeur avec produit adapté élimine mousses et champignons sans abîmer le bois.",
      },
    ],
  },
  {
    slug: 'gujan-mestras',
    ville: 'Gujan-Mestras',
    titleTag: 'Nettoyage de terrasse en bois à Gujan-Mestras | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois à Gujan-Mestras, capitale de l'huître du Bassin d'Arcachon. Devis gratuit.",
    h1: 'Nettoyage de terrasse en bois à Gujan-Mestras',
    intro:
      "Capitale de l'huître avec ses sept ports ostréicoles, Gujan-Mestras compte de nombreuses terrasses en bois proches de l'eau. Héritage Bois 33 leur redonne tout leur éclat.",
    contexte: [
      "Entre les ports ostréicoles et les villas résidentielles, les terrasses en bois de Gujan-Mestras sont exposées à la fois à l'humidité du bassin et, pour certaines, à des projections liées à l'activité conchylicole environnante — un ensemble de contraintes qui accélère l'encrassement du bois.",
      "Que votre terrasse borde un port ostréicole ou se trouve dans un quartier résidentiel plus en retrait, nous adaptons le niveau de traitement à son exposition réelle pour un résultat durable.",
    ],
    points: [
      "Intervention sur toute la commune, des ports ostréicoles aux quartiers résidentiels",
      "Traitement adapté aux terrasses proches de l'eau",
      "Devis gratuit et sans engagement",
    ],
    faq: [
      {
        q: "Quel délai pour une intervention à Gujan-Mestras ?",
        a: "Nous revenons vers vous sous 24 à 48h après votre demande de devis pour convenir d'une date d'intervention.",
      },
    ],
  },
  {
    slug: 'la-teste-de-buch',
    ville: 'La Teste-de-Buch',
    titleTag: 'Nettoyage de terrasse en bois à La Teste-de-Buch | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois à La Teste-de-Buch, aux portes de la Dune du Pilat. Devis gratuit, intervention rapide.",
    h1: 'Nettoyage de terrasse en bois à La Teste-de-Buch',
    intro:
      "Entre forêt de pins et Dune du Pilat, Héritage Bois 33 entretient les terrasses en bois de La Teste-de-Buch, exposées à la résine, au sable et à un fort passage touristique saisonnier.",
    contexte: [
      "La forêt de pins qui entoure une grande partie de La Teste-de-Buch dépose régulièrement résine et pollen sur les terrasses en bois, formant des taches collantes difficiles à retirer sans un nettoyage adapté.",
      "Avec l'afflux touristique lié à la Dune du Pilat, de nombreuses résidences secondaires ou locations saisonnières ont besoin d'une remise en état ponctuelle de leur terrasse avant l'arrivée des beaux jours ou entre deux locations.",
    ],
    points: [
      "Élimination des dépôts de résine et de pollen propres aux zones boisées",
      "Remise en état rapide pour résidences secondaires et locations saisonnières",
      "Intervention à La Teste-de-Buch, Cazaux et alentours",
    ],
    faq: [
      {
        q: 'Pouvez-vous intervenir entre deux locations saisonnières ?',
        a: "Oui, nous proposons des interventions rapides pour remettre une terrasse en état entre deux séjours, sur rendez-vous.",
      },
    ],
  },
  {
    slug: 'andernos-les-bains',
    ville: 'Andernos-les-Bains',
    titleTag: 'Nettoyage de terrasse en bois à Andernos-les-Bains | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois à Andernos-les-Bains, sur la rive nord du Bassin d'Arcachon. Devis gratuit.",
    h1: 'Nettoyage de terrasse en bois à Andernos-les-Bains',
    intro:
      "Station balnéaire familiale de la rive nord du Bassin, Andernos-les-Bains compte de nombreuses villas avec terrasse en bois. Héritage Bois 33 les entretient tout au long de l'année.",
    contexte: [
      "Sur la rive nord du Bassin, les terrasses en bois sont exposées à un air marin légèrement moins salin que sur la presqu'île, mais tout aussi propice au grisaillement progressif du bois, notamment sur les villas les plus proches du front de mer et de la jetée.",
      "De nombreuses résidences secondaires familiales à Andernos ne sont occupées que ponctuellement : un entretien programmé avant les vacances scolaires ou la saison estivale permet de profiter d'une terrasse toujours accueillante dès l'arrivée.",
    ],
    points: [
      "Entretien adapté aux terrasses exposées à l'air marin du Bassin",
      "Remise en état avant vacances scolaires et saison estivale",
      "Intervention à Andernos-les-Bains et sur toute la rive nord du Bassin",
    ],
    faq: [
      {
        q: 'Intervenez-vous aussi à Arès et Lanton ?',
        a: "Oui, nous couvrons toute la rive nord du Bassin : Andernos-les-Bains, Arès, Lanton et les communes voisines.",
      },
    ],
  },
  {
    slug: 'le-taillan-medoc',
    ville: 'Le Taillan-Médoc',
    titleTag: 'Nettoyage de terrasse en bois au Taillan-Médoc | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois au Taillan-Médoc et à Saint-Médard-en-Jalles. Entreprise locale, devis gratuit, intervention rapide.",
    h1: 'Nettoyage de terrasse en bois au Taillan-Médoc',
    intro:
      "Héritage Bois 33 est basée au Taillan-Médoc : c'est notre terrain d'intervention de proximité, avec Saint-Médard-en-Jalles, Eysines, Le Haillan et Saint-Aubin-de-Médoc.",
    contexte: [
      "Le Taillan-Médoc et ses environs mêlent pavillons récents avec terrasses en bois exotique ou composite et propriétés plus anciennes aux terrasses en pin traité, parfois installées depuis quinze ou vingt ans et marquées par le temps.",
      "Étant basés sur place, nous pouvons proposer des délais d'intervention plus courts et des visites de repérage rapides pour évaluer précisément votre terrasse avant de chiffrer le devis.",
    ],
    points: [
      "Entreprise locale basée au Taillan-Médoc",
      "Délais d'intervention courts sur toute la commune et ses environs",
      "Intervention à Saint-Médard-en-Jalles, Eysines, Le Haillan, Saint-Aubin-de-Médoc",
    ],
    faq: [
      {
        q: 'Proposez-vous une visite avant devis au Taillan-Médoc ?',
        a: "Étant basés sur place, nous pouvons facilement passer évaluer votre terrasse avant de vous transmettre un devis précis, sans frais ni engagement.",
      },
    ],
  },
  {
    slug: 'merignac',
    ville: 'Mérignac',
    titleTag: 'Nettoyage de terrasse en bois à Mérignac | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois à Mérignac. Entreprise de proximité, devis gratuit, intervention rapide.",
    h1: 'Nettoyage de terrasse en bois à Mérignac',
    intro:
      "Deuxième ville de Gironde, Mérignac compte de nombreux pavillons avec jardin et terrasse en bois. Héritage Bois 33 y intervient régulièrement, à proximité de notre base du Taillan-Médoc.",
    contexte: [
      "Les quartiers pavillonnaires de Mérignac (Beutre, Capeyron, Chemin Long, Pinsan...) comptent de nombreuses terrasses en bois installées dans les années 2000-2010, souvent en pin traité autoclave, qui demandent un entretien régulier pour ne pas griser prématurément.",
      "La proximité de l'aéroport et des zones commerciales n'affecte pas la terrasse elle-même, mais la pollution urbaine ambiante contribue, comme partout en zone périurbaine dense, à l'encrassement progressif du bois en extérieur.",
    ],
    points: [
      "Intervention rapide, proche de notre base du Taillan-Médoc",
      "Traitement adapté aux terrasses en pin traité autoclave très répandues à Mérignac",
      "Devis gratuit sous 24 à 48h",
    ],
    faq: [
      {
        q: 'Intervenez-vous dans tous les quartiers de Mérignac ?',
        a: "Oui, Beutre, Capeyron, Chemin Long, Pinsan, centre-ville... nous intervenons dans tous les quartiers de Mérignac.",
      },
    ],
  },
  {
    slug: 'medoc',
    ville: 'Médoc',
    titleTag: 'Nettoyage de terrasse en bois dans le Médoc | Héritage Bois 33',
    metaDescription:
      "Nettoyage et entretien de terrasse en bois dans le Médoc : Blanquefort, Castelnau-de-Médoc, Lacanau, Soulac-sur-Mer... Devis gratuit.",
    h1: 'Nettoyage de terrasse en bois dans le Médoc',
    intro:
      "Du Médoc viticole jusqu'à la côte atlantique, Héritage Bois 33 entretient les terrasses en bois des propriétés du Médoc, qu'elles soient en pleine campagne ou en bord d'océan.",
    contexte: [
      "Le Médoc viticole (Blanquefort, Le Pian-Médoc, Castelnau-de-Médoc) compte de nombreuses propriétés avec grande terrasse en bois donnant sur le jardin ou les vignes, où l'humidité des sols argileux et la proximité de la végétation favorisent mousses et champignons.",
      "Sur la côte médocaine (Lacanau, Soulac-sur-Mer, Hourtin), les terrasses en bois des maisons de vacances subissent le même grisaillement accéléré que sur le Bassin d'Arcachon, avec en plus le sable fin qui s'incruste entre les lames.",
    ],
    points: [
      "Intervention dans tout le Médoc, de l'intérieur des terres à la côte",
      "Traitement adapté aux terrasses proches de vignes et de jardins arborés",
      "Remise en état des maisons de vacances médocaines avant l'été",
    ],
    faq: [
      {
        q: 'Jusqu\'où intervenez-vous dans le Médoc ?',
        a: "Nous intervenons dans tout le Médoc, de Blanquefort jusqu'à la pointe (Soulac-sur-Mer), en passant par Lacanau et Castelnau-de-Médoc.",
      },
    ],
  },
];
