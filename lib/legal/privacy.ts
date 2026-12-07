export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
};

export const PRIVACY_LAST_UPDATED = "2026-12-07";

export const PRIVACY_TITLE = "Politique de confidentialité";
export const PRIVACY_META_TITLE = "Mentions légales";
export const PRIVACY_DESCRIPTION =
  "Comment MEDIL collecte, utilise et protège les données personnelles des utilisateurs : compte, progression, forum et newsletter.";

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    heading: "1. Responsable du traitement",
    paragraphs: [
      "MEDIL, représenté par ses fondateurs, est le responsable de traitement des données personnelles collectées via la plateforme MEDIL, accessible via son site internet et ses applications mobiles ou web.",
      "Pour toute question relative au traitement de vos données, vous pouvez nous contacter à l’adresse mentionnée en bas de cette politique.",
    ],
  },
  {
    heading: "2. Données collectées",
    paragraphs: [
      "Les données personnelles traitées par MEDIL sont celles nécessaires à la fourniture et à la sécurisation du Service :",
    ],
    list: [
      "Données de compte : adresse e-mail, nom d’affichage, mot de passe stocké de façon hachée par le fournisseur d’authentification, identifiants de connexion auprès des fournisseurs tiers (Google, GitHub).",
      "Données de progression : cours consultés, exercices complétés ou validés, likes, résultats de la challenge quotidienne.",
      "Contenus utilisateurs : publications et réponses du forum, illustrations associées.",
      "Données de newsletter : adresse e-mail des abonnés.",
      "Données techniques : adresse IP, type de navigateur, journaux de serveur nécessaires à la sécurité et au diagnostic.",
    ],
  },
  {
    heading: "3. Finalités du traitement",
    paragraphs: [
      "Les données sont utilisées pour : authentifier l’utilisateur, retrouver son parcours de révision, synchroniser sa progression, modérer les contenus du forum, gérer l’abonnement à la newsletter, et assurer la sécurité du Service.",
    ],
  },
  {
    heading: "4. Base légale",
    paragraphs: [
      "Le traitement repose sur l’exécution de la mission de service (articles 6.1 b du RGPD), l’intérêt légitime de MEDIL pour la mise à disposition et la sécurité du Service (article 6.1 f), et, le cas échéant, le consentement de l’utilisateur (article 6.1 a).",
    ],
  },
  {
    heading: "5. Sous-traitants",
    paragraphs: [
      "Les données sont hébergées et traitées par des sous-traitants techniques : le fournisseur d’hébergement et de base de données (Supabase), l’hébergeur du site (Cloudflare), et le prestataire d’e-mails transactionnels (Sendmail/Resend via Amazon SES). Ces sous-traitants sont contractuellement tenus de respecter le même niveau de protection.",
      "L’authentification sociale est déléguée aux fournisseurs concernés (Google, GitHub).",
    ],
  },
  {
    heading: "6. Durées de conservation",
    paragraphs: [
      "Les données de compte sont conservées jusqu’à la suppression du compte ou jusqu’à l’expiration du besoin. Les données de progression et d’activité sont conservées tant que le compte est actif. Les contenus publiés dans le forum sont conservés jusqu’à leur retrait.",
      "Les journaux techniques sont conservés pour une durée limitée à des fins de sécurité et de diagnostic.",
    ],
  },
  {
    heading: "7. Transferts internationaux",
    paragraphs: [
      "Les données peuvent être transférées hors de l’Espace économique européen vers les serveurs des sous-traitants situés hors de l’EEE, le tout dans un cadre contractuel et technique adapté.",
    ],
  },
  {
    heading: "8. Vos droits",
    paragraphs: [
      "Conformément au RGPD, l’utilisateur dispose d’un droit d’accès, de rectification, de suppression, de limitation, de portabilité et d’opposition. Il peut exercer ces droits directement via son compte, par l’envoi d’un courriel au responsable du traitement, ou par tout dépôt de réclamation auprès de la CNIL.",
    ],
    list: [
      "Demande d’accès : obtenir une copie des données personnelles détenues.",
      "Rectification : corriger les données inexactes.",
      "Suppression : effacer le compte et les données associées.",
      "Portabilité : recevoir les données dans un format structuré.",
      "Opposition : limiter certains traitements.",
    ],
  },
  {
    heading: "9. Cookies et stockage local",
    paragraphs: [
      "Le Service utilise des cookies strictement nécessaires à la session et au stockage local du navigateur (par exemple, les jetons de session et le stockage du vérificateur d’authentification). Aucun cookie de profilage publicitaire n’est déposé. Les données techniques de navigation peuvent être journalisées.",
    ],
  },
  {
    heading: "10. Mineurs",
    paragraphs: [
      "Le Service est destiné aux personnes préparant des concours d’entrée dans les grandes écoles d’ingénieurs. Conformément aux exigences du RGPD, le consentement des personnes dont l’âge est inférieur à quinze ans est recueilli auprès d’un responsable parent ou d’un tuteur. Les personnes concernées sont invitées à ne pas créer de compte.",
    ],
  },
  {
    heading: "11. Content licensé et données tierces",
    paragraphs: [
      "Les sujets et rapports de concours mis à disposition dans la banque sont la propriété des organismes organisateurs et sont traités dans le cadre des licences qui leur sont accordées pour un usage pédagogique. Les mentions légales des organismes sont conservées avec les contenus concernés.",
    ],
  },
  {
    heading: "12. Contact",
    paragraphs: [
      "Pour toute question relative à la présente politique ou au traitement de vos données, écrivez à l’adresse de contact indiquée en bas de page.",
    ],
  },
];

export const PRIVACY_CONTACT = {
  /** À remplacer par l’adresse de contact réelle du projet MEDIL. */
  email: "dpo@medil.io",
};
