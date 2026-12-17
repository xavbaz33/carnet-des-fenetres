// Réglages centraux du site. Tout ce qui est marqué À VALIDER doit être confirmé par Xavier.

export const SITE = {
  name: 'Le Carnet des Fenêtres', // choisi le 17/12/2026
  tagline: 'Fenêtres, portes et volets : les réponses claires avant de vous lancer',
  description:
    "Toutes les réponses pour changer fenêtres, portes et volets : prix, délais réels, matériaux, démarches, chantier. Écrites avec des menuisiers.",
};

// Éditeur du site (mentions légales). À VALIDER : forme juridique, capital, SIRET, adresse.
export const EDITEUR = {
  // Éditeur : Pyramis (décision de Xavier, 17/12/2026). Champs entre crochets à compléter.
  raisonSociale: 'Pyramis',
  formeJuridique: '[forme juridique]',
  capital: '[capital]',
  siret: '[SIRET / RCS]',
  adresse: '[adresse du siège de Pyramis]',
  telephone: '[téléphone de Pyramis]',
  emailContact: 'contact@lecarnetdesfenetres.fr',
  // La loi (LCEN) impose le nom d'une personne physique : à compléter.
  directeurPublication: '[directeur de la publication]',
  hebergeur: 'Netlify, Inc., 101 2nd Street, San Francisco, CA 94105, États-Unis (netlify.com)',
};

// Version du texte de consentement : à incrémenter à chaque modification du texte.
export const CONSENT_VERSION = '2026-12-v2';

// Professionnels destinataires des demandes, par code postal.
// Une demande n'est jamais transmise à plus d'un professionnel.
export type Partenaire = {
  id: string;
  raisonSociale: string;
  ville: string;
  politiqueConfidentialite: string;
  codesPostaux: string[];
};

export const PARTENAIRES: Partenaire[] = [
  // Répartition proposée par Claude le 17/12/2026, À VALIDER par Xavier (voir zones.md).
  {
    id: 'lfb',
    raisonSociale: 'La Fenêtre Bordelaise',
    ville: 'Bordeaux',
    politiqueConfidentialite: '/confidentialite',
    codesPostaux: [
      '33000', '33100', '33200', '33300', '33800', // Bordeaux
      '33110', // Le Bouscat
      '33130', // Bègles
      '33520', // Bruges
    ],
  },
  {
    // DL Menuiserie : un seul destinataire pour toutes les agences (décision du 17/12/2026).
    // Agences : Mérignac, Le Taillan-Médoc, Tresses, Andernos-les-Bains, La Teste-de-Buch, Mimizan.
    id: 'dl',
    raisonSociale: 'DL Menuiserie',
    ville: 'Gironde et Landes',
    politiqueConfidentialite: '/confidentialite',
    codesPostaux: ['33700', '33600', '33185', '33127', '33610', '33170', '33850', '33400', '33140', '33320', '33160', '33290', '33440', '33480', '33460', '33370', '33150', '33270', '33310', '33360', '33560', '33450', '33880', '33750', '33510', '33740', '33950', '33138', '33980', '33680', '33260', '33120', '33115', '33470', '33380', '40200', '40170', '40600', '40160', '40460', '40210'],
  },
  // Hors de ces zones : pas de transmission (confrères partenaires à ajouter en phase 2).
];

export function partenairePour(codePostal: string): Partenaire | undefined {
  return PARTENAIRES.find((p) => p.codesPostaux.includes(codePostal.trim()));
}

// Fourchettes de prix TTC posé, menuiserie bois sur mesure en rénovation. Validées par Xavier le 17/12/2026.
export const PRIX = {
  'fenetre-1v': { label: 'Fenêtre 1 vantail', min: 900, max: 1600 },
  'fenetre-2v': { label: 'Fenêtre 2 vantaux', min: 1400, max: 2600 },
  'porte-fenetre': { label: 'Porte-fenêtre', min: 2000, max: 3500 },
  'porte-entree': { label: "Porte d'entrée", min: 3000, max: 7000 },
  'volets': { label: 'Paire de volets bois', min: 600, max: 1200 },
} as const;
