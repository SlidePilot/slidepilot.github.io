import { CONTACT_EMAIL, DOCS_URL, GITHUB_ISSUES_URL } from '../config';
import type { Dict } from './en';

const fr: Dict = {
  lang: 'fr',
  meta: {
    title: 'SlidePilot : présentateur PDF pour Mac, iPad et iPhone',
    description:
      'Présentez vos diapositives PDF et LaTeX Beamer avec notes, minuteur, pointeur et dessin, et pilotez-les depuis votre iPhone. Dans l’App Store et open source.',
  },
  nav: {
    features: 'Fonctions',
    remote: 'Télécommande',
    pricing: 'Tarifs',
    faq: 'Questions',
    docs: 'Docs',
    donate: 'Faire un don',
    download: 'Télécharger sur l’App Store',
    downloadShort: 'Télécharger',
    menu: 'Menu',
    language: 'Langue',
    skip: 'Aller au contenu',
    groupStage: 'Sur scène',
    groupLatex: 'LaTeX',
    menuItems: {
      drawing: ['Dessin', 'Annoter en parlant'],
      timer: ['Minuteur', 'Un compte à rebours'],
      pointer: ['Pointeur', 'Guider le regard du public'],
      curtain: ['Rideau', 'Écran noir en un clic'],
      notes: ['Notes Beamer', 'Les notes sur le second écran'],
      reload: ['Rechargement', 'Mis à jour à chaque compilation'],
    },
    card: ['Télécommande', 'Votre iPhone fait défiler'],
  },
  hero: {
    title: 'Le présentateur PDF pour vos cours',
    lead: 'Le public voit votre diapositive. Vous voyez la suivante, vos notes et le temps restant. Pour Mac, iPad et iPhone ; Pro est un achat unique.',
    primary: 'Télécharger sur l’App Store',
    secondary: 'Faire un don à SlidePilot',
    alt: 'SlidePilot sur iPad : un minuteur de trois minutes, l’heure, les notes, la diapositive actuelle sur la deuxième loi de Kepler et la suivante',
  },
  features: {
    title: 'La vue présentateur.',
    grey: 'Ce que le public ne voit jamais, sur votre écran.',
    drawing: {
      title: 'Dessine sur la diapositive',
      text: 'Entourez une formule à la souris, au doigt ou à l’Apple Pencil. Les dessins s’enregistrent avec le PDF.',
      alt: 'Diapositive sur la deuxième loi de Kepler, A1 = A2 entouré au stylet',
    },
    timer: {
      title: 'Décompte votre temps',
      text: 'Indiquez la durée de votre exposé. Le compte à rebours vous prévient avant la fin.',
      label: 'Temps restant',
      warn: 'Encore deux minutes',
    },
    pointer: {
      title: 'Pointe pour vous',
      text: 'Un point, un cercle ou le curseur, visible sur l’écran du public.',
      alt: 'La diapositive sur la deuxième loi de Kepler avec le pointeur sur le Soleil',
    },
    curtain: {
      title: 'Masque les diapositives',
      text: 'Un clic met l’écran du public au noir pour une pause ou une question.',
      label: 'Écran du public masqué',
    },
    overview: {
      title: 'Va à n’importe quelle page',
      text: 'L’aperçu montre toutes les pages. Un clic, et le public la voit.',
      alt: 'Aperçu des diapositives sur les lois de Kepler',
    },
  },
  latex: {
    title: 'Conçu pour LaTeX Beamer',
    text: 'SlidePilot lit les notes que Beamer place sur le second écran et ne les montre qu’à vous. Tout autre PDF fonctionne de la même façon.',
    facts: [
      'Notes avec « show notes on second screen »',
      'Se recharge après la compilation et reste sur la diapositive',
      'Liens et vidéos intégrées fonctionnent',
    ],
    link: 'Lire le guide Beamer',
    alt: 'Un fichier Beamer avec des notes sur le second écran',
    hint: 'Compilé. SlidePilot reste sur la diapositive 3.',
    noteA: 'Vos notes pour cette diapositive',
    noteB: 'Visibles uniquement sur votre écran',
  },
  remote: {
    title: 'Votre iPhone comme télécommande',
    steps: [
      {
        title: 'Associer une fois avec un code',
        text: 'Ouvrez Télécommande dans les réglages des deux appareils et confirmez le même code. Ensuite, ils se retrouvent seuls.',
        alt: 'Code d’association 482 913 sur le Mac et l’iPhone',
      },
      {
        title: 'Les diapositives en main',
        text: 'Avancez et reculez de n’importe où dans la salle. Le téléphone montre la diapositive actuelle et la suivante.',
        alt: 'SlidePilot sur iPhone comme télécommande, diapositive 3 sur 6',
      },
      {
        title: 'Notes et minuteur avec vous',
        text: 'Vos notes et le temps vous suivent. Les appareils se connectent directement et de façon chiffrée sur votre réseau local.',
        alt: 'SlidePilot sur un second appareil avec minuteur, heure, notes et les deux diapositives',
      },
    ],
    pairing: 'Code d’association',
    pairingNote: 'À confirmer sur les deux appareils',
    mac: 'Mac',
    phone: 'iPhone',
  },
  pricing: {
    title: 'Tarifs',
    grey: 'SlidePilot est open source sous GPLv3. Pro finance le travail sur l’app.',
    includesTitle: 'Chaque version comprend',
    includes: ['Tous les outils sur votre propre écran, sans limite', 'Les notes de LaTeX Beamer', 'Aucun compte et aucun pistage'],
    donate: 'Faire un don à SlidePilot',
    appStore: {
      name: 'App Store',
      badge: 'Recommandé',
      who: 'Pour Mac, iPad et iPhone',
      price: 'Gratuit',
      priceNote: 'Pro : achat unique',
      items: [
        'Écran du public et télécommande : 5 minutes d’essai chacun',
        'Pro lève la limite sur tous vos appareils',
        'Mises à jour automatiques',
        'Partage familial',
      ],
      cta: 'Télécharger sur l’App Store',
    },
    github: {
      name: 'GitHub',
      who: 'Pour le Mac',
      price: 'Gratuit',
      priceNote: 'toutes les fonctions',
      items: ['Toutes les fonctions, sans limite de temps', 'Vous installez les mises à jour', 'Code source sous GPLv3'],
      cta: 'Télécharger depuis GitHub',
    },
    shareText: 'SlidePilot, le présentateur PDF pour Mac, iPad et iPhone, conçu pour LaTeX Beamer.',
    copied: 'Lien copié',
  },
  faq: {
    title: 'Questions',
    grey: 'Autre chose ? Écrivez-nous.',
    items: [
      {
        q: 'Mes diapositives doivent-elles venir de Beamer ?',
        a: 'Non. SlidePilot ouvre tout PDF. Les diapositives Beamer ont des extras comme les notes sur le second écran.',
      },
      {
        q: 'Sur quels appareils SlidePilot fonctionne-t-il ?',
        a: 'Mac avec macOS 26, iPad avec iPadOS 26 et iPhone avec iOS 26 ou version ultérieure.',
      },
      {
        q: 'Que signifie l’essai de 5 minutes ?',
        a: 'Sans Pro, dans la version App Store, chaque sortie vers le public et chaque session de télécommande dure 5 minutes. Tout ce qui se passe sur votre écran reste illimité.',
      },
      {
        q: 'App Store ou GitHub : quelle différence ?',
        a: 'Les deux ont toutes les fonctions. La version App Store fonctionne sur Mac, iPad et iPhone et se met à jour seule. La version GitHub est pour le Mac, gratuite et sans limite.',
      },
      {
        q: 'Comment fonctionne la télécommande ?',
        a: 'Installez SlidePilot sur les deux appareils, ouvrez Télécommande dans les réglages et confirmez le même code. Les appareils se connectent directement sur le réseau local.',
      },
      {
        q: 'SlidePilot collecte-t-il des données ?',
        a: 'Non. Il n’y a ni compte, ni analyse, ni serveur. Vos PDF, notes et dessins restent sur vos appareils.',
      },
      {
        q: 'Comment soutenir SlidePilot ?',
        a: 'Achetez Pro dans l’App Store, <a href="{donate}">faites un don</a> ou parlez-en à vos collègues.',
      },
      {
        q: 'Où trouver de l’aide ?',
        a: `Dans la <a href="${DOCS_URL}">documentation</a>, via une issue sur <a href="${GITHUB_ISSUES_URL}">GitHub</a> ou par e-mail à <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`,
      },
    ],
  },
  close: {
    title: 'Essayez-le avant votre prochain cours',
    text: 'Dans l’App Store pour Mac, iPad et iPhone.',
  },
  footer: {
    tagline: 'Le présentateur PDF pour Mac, iPad et iPhone.',
    product: 'Produit',
    support: 'Soutien',
    source: 'Open source',
    legal: 'Légal',
    contact: 'Contact',
    docs: 'Documentation',
    github: 'Code source',
    changelog: 'Notes de version',
    issues: 'Signaler un bug',
    imprint: 'Mentions légales',
    privacy: 'Confidentialité',
    terms: 'Conditions',
  },
  donate: {
    metaTitle: 'Faire un don à SlidePilot',
    metaDescription: 'Soutenez le développement de SlidePilot par un don via PayPal.',
    title: 'Faire un don à SlidePilot',
    lead: 'SlidePilot est développé sur du temps libre et est open source. S’il vous aide devant un public, un don le fait vivre et garde la version Mac gratuite pour tous.',
    button: 'Faire un don avec PayPal',
    secure: 'PayPal s’ouvre pour finaliser le don. Tout montant aide.',
    whereTitle: 'À quoi sert votre don',
    where: [
      { title: 'Développement', text: 'Nouvelles fonctions, corrections et mises à jour pour les nouvelles versions de macOS, iPadOS et iOS.' },
      { title: 'Frais courants', text: 'L’Apple Developer Program, le nom de domaine et les appareils de test.' },
      { title: 'Une version Mac gratuite', text: 'Le téléchargement Mac sur GitHub reste gratuit et sans limite.' },
    ],
    otherTitle: 'D’autres façons d’aider',
    other: [
      { title: 'Acheter SlidePilot Pro', text: 'Un achat unique dans l’App Store sur Mac, iPad et iPhone.', cta: 'Ouvrir l’App Store' },
      { title: 'En parler', text: 'Recommandez SlidePilot à vos collègues, étudiants et amis.', cta: 'Copier le lien' },
      { title: 'Contribuer', text: 'Signalez des bugs, proposez des idées ou envoyez une pull request.', cta: 'Ouvrir GitHub' },
    ],
    thanks: 'Merci pour votre soutien.',
  },
  legal: {
    imprint: 'Mentions légales',
    privacy: 'Politique de confidentialité',
    terms: 'Conditions d’utilisation',
    translationNote: 'Cette traduction est fournie pour votre confort. Seule la version allemande fait foi.',
    germanVersion: 'Version allemande',
    updated: 'Dernière mise à jour',
  },
  notFound: {
    title: 'Page introuvable',
    text: 'Cette diapositive n’existe pas. Elle a peut-être disparu lors de la dernière compilation.',
    back: 'Retour à l’accueil',
  },
};

export default fr;
