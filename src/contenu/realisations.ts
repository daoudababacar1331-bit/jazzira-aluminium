/**
 * Titres et textes décrivent uniquement ce qui est visible sur les médias fournis.
 * Lieu, année et maître d'ouvrage : à ajouter après accord du client final.
 */
export type Realisation = {
  slug: string;
  titre: string;
  type: string;
  texte: string;
  travaux: string[];
  photos: { src: string; alt: string; l: number; h: number }[];
  video?: { nom: string; titre: string; format: "portrait" | "paysage" };
};

const p = (nom: string, alt: string, l: number, h: number) => ({ src: `/media/${nom}.jpg`, alt, l, h });

export const realisations: Realisation[] = [
  {
    slug: "maison-terracotta",
    titre: "La maison terracotta",
    type: "Habitation",
    texte:
      "Des murs en enduit rouge, une pergola et, au centre, une baie coulissante que ferme un volet roulant pleine largeur. Le gris anthracite des profilés répond aux lames de la pergola et tranche avec la terre des façades.",
    travaux: ["Baie coulissante", "Volet roulant pleine largeur", "Fenêtres à lames"],
    photos: [
      p("terracotta-facade", "Façade terracotta sous une pergola, volet roulant fermé", 720, 960),
      p("terracotta-ombres", "Ombres de la pergola sur les lames du volet", 464, 832),
      p("terracotta-volet-mi-clos", "Volet à mi-hauteur devant la baie coulissante", 720, 1280),
      p("terracotta-fenetres", "Fenêtres à lames alignées sur le mur terracotta", 464, 832),
      p("terracotta-cour", "Cour intérieure et pergola pendant le chantier", 464, 832),
      p("terracotta-entree", "Baie ouverte donnant sur l’intérieur de la maison", 464, 832),
    ],
    video: { nom: "volet-roulant", titre: "Le volet descend devant la baie, en accéléré", format: "portrait" },
  },
  {
    slug: "salle-aux-lustres",
    titre: "La salle aux lustres",
    type: "Salle de réception",
    texte:
      "Une grande salle claire, un sol effet marbre et des menuiseries anthracite qui rythment tout un mur. Les fenêtres coulissantes encadrent une porte vitrée à double vantail. Sur un autre mur, une imposte coulissante aère en hauteur.",
    travaux: ["Fenêtres coulissantes", "Porte vitrée à double vantail", "Imposte coulissante"],
    photos: [
      p("salon-baies", "Salle de réception avec fenêtres coulissantes et porte vitrée anthracite", 1170, 875),
      p("salon-imposte", "Imposte coulissante à deux vantaux où se reflètent les lustres", 974, 1217),
    ],
  },
  {
    slug: "facade-vitree",
    titre: "La grande façade vitrée",
    type: "Local professionnel",
    texte:
      "Une ossature aluminium noire sur toute la hauteur du rez-de-chaussée. L’équipe ajuste la traverse qui recevra les vantaux d’entrée.",
    travaux: ["Façade vitrée sur ossature aluminium", "Entrée à vantaux coulissants"],
    photos: [
      p("vitree-pose", "Pose de la traverse de la façade vitrée, en contre-jour", 640, 360),
      p("vitree-equipe", "Équipe sur échelle devant les montants de la façade", 640, 360),
    ],
    video: { nom: "facade-vitree", titre: "Réglage de la traverse d’entrée", format: "paysage" },
  },
  {
    slug: "patio",
    titre: "Le patio",
    type: "Habitation",
    texte: "De larges baies coulissantes ouvrent la maison sur un patio planté. Côté salle de sport, une grande fenêtre garde le lien avec le jardin.",
    travaux: ["Baies coulissantes", "Grande fenêtre sur patio"],
    photos: [
      p("patio-baie", "Baie coulissante ouverte sur une terrasse en bois", 576, 1024),
      p("patio-fenetre", "Grande fenêtre donnant sur une salle de sport", 576, 1024),
    ],
  },
  {
    slug: "immeuble-blanc",
    titre: "L’immeuble blanc",
    type: "Immeuble à étages",
    texte:
      "Fenêtres étroites, baies sur loggia et garde-corps en verre se répondent sur plusieurs niveaux. À l’intérieur, le verre prolonge la vue d’une mezzanine à l’autre.",
    travaux: ["Fenêtres et baies", "Garde-corps en verre", "Grilles à lames horizontales"],
    photos: [
      p("immeuble-facade", "Façade blanche à étages avec menuiseries noires", 832, 464),
      p("immeuble-mezzanine", "Garde-corps en verre le long d’une mezzanine", 832, 464),
      p("immeuble-balcon", "Loggia et fenêtre verticale en façade", 832, 464),
    ],
    video: { nom: "immeuble", titre: "Tour de la façade", format: "paysage" },
  },
  {
    slug: "terrasse-de-nuit",
    titre: "La terrasse de nuit",
    type: "Habitation",
    texte: "Du verre fumé posé sur le muret, tenu par des pinces noires. La terrasse gagne en hauteur de protection et garde les lumières de la ville.",
    travaux: ["Garde-corps en verre fumé", "Fixation par pinces sur muret"],
    photos: [
      p("terrasse-garde-corps", "Panneaux de verre fumé sur le muret de la terrasse", 464, 732),
      p("terrasse-pinces", "Alignement des pinces le long du muret", 464, 732),
    ],
    video: { nom: "garde-corps", titre: "Le garde-corps, panneau après panneau", format: "portrait" },
  },
];
