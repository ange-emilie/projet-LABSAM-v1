export const NEWS = [
  {
    slug: 'nouvelle-collection-mycotoxines',
    date: '22 juil. 2026',
    title: 'Nouvelle collection sur les mycotoxines',
    excerpt: 'Plus de 120 documents ajoutés sur la détection des mycotoxines dans les céréales.',
    category: 'Collection',
    body: "La bibliothèque numérique du LABSAM s'enrichit d'une nouvelle collection dédiée aux mycotoxines, avec plus de 120 documents couvrant les méthodes de détection rapide, les seuils réglementaires et les stratégies de prévention dans les filières céréalières. Cette collection rassemble des articles, rapports de mission et travaux de recherche produits par le laboratoire au cours des trois dernières années, et sera enrichie au fil des nouvelles publications validées.",
  },
  {
    slug: 'colloque-annuel-labsam-2026',
    date: '14 juil. 2026',
    title: 'Colloque annuel LABSAM 2026',
    excerpt: 'Retour sur les communications présentées lors du colloque scientifique.',
    category: 'Événement',
    body: "Le colloque annuel du LABSAM s'est tenu ce mois-ci, réunissant chercheurs, bibliothécaires et étudiants autour des grandes thématiques de la sécurité alimentaire et de la valorisation agro-industrielle. Plusieurs communications ont porté sur les résultats récents en toxicologie alimentaire et en biotechnologies fermentaires. Les actes du colloque seront progressivement déposés dans la bibliothèque numérique.",
  },
  {
    slug: 'nouveau-partenariat-regional',
    date: '02 juil. 2026',
    title: 'Nouveau partenariat régional',
    excerpt: 'Le LABSAM renforce sa collaboration avec les laboratoires partenaires.',
    category: 'Partenariat',
    body: "Le LABSAM annonce un nouveau partenariat avec plusieurs laboratoires régionaux, visant à mutualiser les capacités d'analyse et à faciliter les échanges de publications scientifiques entre institutions. Ce partenariat devrait notamment accélérer la validation croisée de certains travaux et enrichir les collections documentaires disponibles pour les chercheurs et étudiants du réseau.",
  },
];

export function findNewsBySlug(slug) {
  return NEWS.find((n) => n.slug === slug);
}
