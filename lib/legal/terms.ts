export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export const TERMS_LAST_UPDATED = "2026-12-07";

export const TERMS_TITLE = "Conditions d’utilisation";
export const TERMS_META_TITLE = "Mentions légales";
export const TERMS_DESCRIPTION =
  "Les conditions générales d’utilisation de la plateforme MEDIL : compte, contenu pédagogique, communauté et responsabilités.";

export const TERMS_SECTIONS: LegalSection[] = [
  {
    heading: "1. Objet",
    paragraphs: [
      "Les présentes conditions générales d’utilisation (« Conditions ») fixent les modalités et conditions dans lesquelles la plateforme MEDIL (ci-après « le Service », accessible via son site internet et ses applications) est mise à disposition des utilisateurs.",
      "MEDIL est une plateforme éducative française qui regroupe des cours en LaTeX, des exercices corrigés, une banque de concours, un forum d’entraide et une lettre d’information. Le Service est proposé gratuitement, dans un but exclusivement pédagogique.",
    ],
  },
  {
    heading: "2. Accès au Service et compte utilisateur",
    paragraphs: [
      "L’accès au Service nécessite la création d’un compte utilisateur. L’inscription s’effectue via une adresse e-mail et un mot de passe, ou via un fournisseur d’identité tiers (Google, GitHub).",
      "Le mot de passe doit comporter au moins huit caractères. L’utilisateur est seul responsable de la confidentialité de ses identifiants et de l’usage qui en est fait. L’utilisateur s’engage à fournir une adresse e-mail exacte et à ne pas partager son compte.",
      "Un compte est strictement lié à la personne qui le crée. Les contenus et l’activité enregistrés (cours consultés, exercices, likes, validations) restent personnels à cet usage.",
    ],
    list: [
      "L’adresse e-mail est confirmée avant la prise en compte complète du compte.",
      "Les comptes créés via un fournisseur tiers sont soumis aux conditions de ce fournisseur.",
      "La suppression du compte supprime les données personnelles associées, conformément à la politique de confidentialité.",
    ],
  },
  {
    heading: "3. Acceptation des Conditions",
    paragraphs: [
      "Toute utilisation du Service est subordonnée à l’acceptation des présentes Conditions. L’utilisateur peut accepter les Conditions en créant un compte ou en poursuivant une action engagée avant la mise à jour des Conditions.",
      "Les Conditions peuvent être modifiées à tout moment. La version publiée sur la page dédiée au moment de l’utilisation du Service constitue la version applicable. En cas de changement substantiel, une information sera portée à la connaissance des utilisateurs.",
    ],
  },
  {
    heading: "4. Utilisation du Service",
    paragraphs: [
      "Le Service est mis à disposition pour un usage personnel, autonome et non commercial de la préparation aux concours. L’utilisateur s’engage à :",
    ],
    list: [
      "Utiliser le Service de manière licite et conforme aux lois en vigueur.",
      "Ne pas tenter d’accéder au Service par des moyens automatisés, des bots ou des scripts sans autorisation.",
      "Ne pas porter atteinte à l’exploitation, la sécurité ou la disponibilité du Service.",
      "Ne pas solliciter, harceler ou censurer les autres membres de la communauté lors des échanges du forum.",
    ],
  },
  {
    heading: "5. Contenu utilisateur",
    paragraphs: [
      "Les discussions du forum peuvent faire l’objet de contributions rédigées par les utilisateurs. L’utilisateur qui publie un contenu le fait sous sa responsabilité et accorde à MEDIL une licence limitée de traitement nécessaire à la publication, la modération et l’affichage du contenu au sein du Service.",
      "MEDIL se réserve le droit de modérer, masquer ou retirer tout contenu jugé illégal, offensant ou contraire à ces Conditions, sans préavis contraignant.",
    ],
  },
  {
    heading: "6. Propriété intellectuelle",
    paragraphs: [
      "Les contenus éditoriaux du Service (cours, exercices, rédactions, textes pédagogiques, design, code) appartiennent à leurs auteurs respectifs et à MEDIL. Les rapports et sujets de concours restent la propriété de leurs organismes organisateurs, mis à disposition sous les licences et conditions qui leur sont propres.",
      "Toute reproduction, revente ou exploitation commerciale du Service sans autorisation écrite préalable est interdite.",
    ],
  },
  {
    heading: "7. Données personnelles",
    paragraphs: [
      "Le traitement des données personnelles décrit dans la politique de confidentialité est effectué dans le cadre des présentes Conditions. Les utilisateurs sont invités à consulter cette dernière pour comprendre les données collectées et les droits dont ils disposent.",
    ],
  },
  {
    heading: "8. Disponibilité et garanties",
    paragraphs: [
      "MEDIL s’efforce de fournir une plateforme régulière et disponible, mais ne saurait garantir un accès ininterrompu, une absence d’erreurs ou une exactitude parfaite des contenus. Les informations pédagogiques sont fournies à titre indicatif et ne remplacent pas un accompagnement enseignant.",
      "Les contenus de concours, leurs modalités et leurs éventuelles évolutions relèvent des organismes organisateurs ; MEDIL se limite à les mettre à disposition sous réserve de leurs licences.",
    ],
  },
  {
    heading: "9. Résiliation",
    paragraphs: [
      "L’utilisateur peut à tout moment interrompre l’utilisation du Service et demander la suppression de son compte et de ses données personnelles.",
      "MEDIL pourra suspendre ou supprimer un compte en cas de manquement aux présentes Conditions, notamment en cas d’usage frauduleux, de contenu illégal ou de perturbation du Service.",
    ],
  },
  {
    heading: "10. Limitation de responsabilité",
    paragraphs: [
      "Le Service est fourni « en l’état ». MEDIL ne pourra être tenue responsable des dommages indirects, consécutifs ou accessoires résultant de l’utilisation du Service, y compris la décision d’abandonner un concours ou une stratégie de révision.",
      "Dans toute la mesure permise par la loi, la responsabilité de MEDIL au titre du Service est limitée à la réparation du préjudice direct subi par l’utilisateur.",
    ],
  },
  {
    heading: "11. Droit applicable",
    paragraphs: [
      "Les présentes Conditions sont rédigées et régies par le droit français. Tout litige relatif à leur interprétation ou à leur exécution relève de la compétence exclusive des tribunaux français.",
    ],
  },
];

export const TERMS_CONTACT = {
  /** À remplacer par l’adresse de contact réelle du projet MEDIL. */
  email: "dpo@medil.io",
};
