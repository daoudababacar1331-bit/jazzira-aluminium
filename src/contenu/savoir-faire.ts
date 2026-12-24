/** Prestations déduites des photos et vidéos fournies : à valider par le client. */
export const savoirFaire = [
  {
    id: "baies",
    titre: "Baies et fenêtres coulissantes",
    image: "/media/salon-baies.jpg",
    alt: "Grande salle au sol marbré équipée de fenêtres coulissantes gris anthracite",
    resume: "De la petite fenêtre en hauteur à la baie toute largeur, les vantaux glissent sans prendre de place dans la pièce.",
    details: [
      "Un vantail coulissant ne bat ni vers l’intérieur ni vers l’extérieur. Vous gardez vos meubles près de l’ouverture et la terrasse reste dégagée.",
      "La même ligne de profilés se décline en imposte, en fenêtre et en baie, pour une façade cohérente d’une pièce à l’autre.",
    ],
    convient: ["Salons et séjours", "Ouvertures sur terrasse ou patio", "Fenêtres hautes et impostes"],
  },
  {
    id: "volets",
    titre: "Volets roulants",
    image: "/media/terracotta-ombres.jpg",
    alt: "Volet roulant fermé, rayé par l’ombre d’une pergola",
    resume: "Un tablier en lames d’aluminium qui ferme toute la baie, coupe le soleil et disparaît dans le linteau une fois levé.",
    details: [
      "Le volet se pose devant la baie coulissante. Baissé, il protège le vitrage et garde l’ombre. Levé, il s’efface en haut de l’ouverture.",
      "La teinte s’accorde aux menuiseries, pour que la façade reste nette volet ouvert comme volet fermé.",
    ],
    convient: ["Baies de grande largeur", "Façades exposées au soleil", "Maisons fermées une partie de l’année"],
  },
  {
    id: "facades",
    titre: "Portes et façades vitrées",
    image: "/media/vitree-pose.jpg",
    alt: "Équipe en contre-jour posant l’ossature d’une grande façade vitrée",
    resume: "Une ossature aluminium et de grands vitrages pour les entrées, les commerces et les halls.",
    details: [
      "Les montants reprennent toute la hauteur de la façade et laissent entrer la lumière en profondeur.",
      "L’entrée s’intègre à l’ensemble : porte battante à grande poignée ou vantaux coulissants, selon le passage attendu.",
    ],
    convient: ["Commerces et showrooms", "Halls et salles de réception", "Entrées de villa"],
  },
  {
    id: "garde-corps",
    titre: "Garde-corps en verre",
    image: "/media/terrasse-garde-corps.jpg",
    alt: "Garde-corps en verre fumé tenu par des pinces noires sur un muret de terrasse",
    resume: "Des panneaux de verre tenus par des fixations discrètes. La terrasse est protégée, la vue reste entière.",
    details: [
      "Le verre se fixe sur le muret ou en rive de dalle. Il suit les terrasses, les balcons et les mezzanines.",
      "Verre clair pour s’effacer, verre fumé pour préserver l’intimité : le choix se fait selon le vis-à-vis.",
    ],
    convient: ["Terrasses et toits-terrasses", "Balcons", "Mezzanines et escaliers"],
  },
] as const;
