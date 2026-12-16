import { CONTACT_EMAIL, DOCS_URL, GITHUB_ISSUES_URL } from '../config';

const en = {
  lang: 'en',
  meta: {
    title: 'SlidePilot: PDF presenter for Mac, iPad and iPhone',
    description:
      'Present PDF and LaTeX Beamer slides with notes, a timer, a pointer and drawing, and control them from your iPhone. In the App Store and open source.',
  },
  nav: {
    features: 'Features',
    remote: 'Remote',
    pricing: 'Pricing',
    faq: 'Questions',
    docs: 'Docs',
    donate: 'Donate',
    download: 'Download on the App Store',
    downloadShort: 'Download', // the nav button on a phone
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
    groupStage: 'On stage',
    groupLatex: 'LaTeX',
    menuItems: {
      drawing: ['Drawing', 'Mark up slides as you talk'],
      timer: ['Timer', 'A countdown for your talk'],
      pointer: ['Pointer', 'Show the audience where to look'],
      curtain: ['Curtain', 'Black out the screen'],
      notes: ['Beamer notes', 'Notes on the second screen'],
      reload: ['Live reload', 'Updates after every compile'],
    },
    card: ['Remote', 'Your iPhone moves the slides'],
  },
  hero: {
    title: 'PDF presenter for lectures and talks',
    lead: 'The audience sees your slide. You see the next one, your notes and the time left. For Mac, iPad and iPhone; Pro is a one-time purchase.',
    primary: 'Download on the App Store',
    secondary: 'Donate to SlidePilot',
    alt: 'SlidePilot on the iPad: a three-minute timer, the clock, notes, the current slide on Kepler’s second law and the next slide',
  },
  features: {
    title: 'The presenter view.',
    grey: 'What the audience never sees, on your screen.',
    drawing: {
      title: 'Draws on the slide',
      text: 'Circle a formula with the mouse, a finger or Apple Pencil. The drawings can be saved with the PDF.',
      alt: 'A slide on Kepler’s second law with A1 = A2 circled in pen',
    },
    timer: {
      title: 'Counts down your time',
      text: 'Set the length of your talk. The countdown warns you before the time is up.',
      label: 'Time left',
      warn: 'Two minutes left',
    },
    pointer: {
      title: 'Points for you',
      text: 'A dot, a circle or the cursor, shown on the audience screen. Zoom into the slide and the audience zooms with you.',
      alt: 'The slide on Kepler’s second law with a pointer on the Sun',
    },
    curtain: {
      title: 'Hides the slides',
      text: 'One click turns the audience screen black for a question or freezes it on the current slide. For a break, the audience sees a countdown.',
      label: 'Audience screen hidden',
    },
    overview: {
      title: 'Jumps to any slide',
      text: 'See every slide as a grid, a list or the PDF’s outline, or search the slide text. Click one and the audience sees it.',
      alt: 'Slide overview with the slides on Kepler’s laws',
    },
  },
  latex: {
    title: 'Made for LaTeX Beamer',
    text: 'SlidePilot reads the notes Beamer places on the second screen and shows them only to you. Any other PDF works the same way.',
    facts: [
      'Notes from “show notes on second screen”',
      'Moves by frame and skips the overlay steps',
      'All overlay steps of a frame share one note',
      'Reloads after you compile and stays on the slide',
      'Links and embedded videos work',
    ],
    link: 'Read the Beamer guide',
    alt: 'A Beamer file with notes on the second screen',
    hint: 'Compiled. SlidePilot stays on slide 3.',
    noteA: 'Your notes for this slide',
    noteB: 'Shown only on your screen',
  },
  remote: {
    title: 'Your iPhone as the remote',
    steps: [
      {
        title: 'Pair once with a code',
        text: 'Open Remote in the settings on both devices and confirm the same code. Next time they find each other.',
        alt: 'Pairing code 482 913 on the Mac and the iPhone',
      },
      {
        title: 'Slides in your hand',
        text: 'Move forward and back from anywhere in the room. The phone shows the current and the next slide.',
        alt: 'SlidePilot on the iPhone as a remote on slide 3 of 6',
      },
      {
        title: 'Notes and timer with you',
        text: 'Your notes and the timer travel with you: start, stop or set it from the phone, which vibrates when time runs short. The devices connect directly and encrypted over your local network.',
        alt: 'SlidePilot on a second device with timer, clock, notes and both slides',
      },
    ],
    pairing: 'Pairing code',
    pairingNote: 'Confirm on both devices',
    mac: 'Mac',
    phone: 'iPhone',
  },
  pricing: {
    title: 'Pricing',
    grey: 'SlidePilot is open source under GPLv3. Pro pays for the work on it.',
    includesTitle: 'Every version includes',
    includes: ['Every tool on your own screen, without a limit', 'Notes from LaTeX Beamer', 'No account and no tracking'],
    donate: 'Donate to SlidePilot',
    appStore: {
      name: 'App Store',
      badge: 'Recommended',
      who: 'For Mac, iPad and iPhone',
      price: 'Free',
      priceNote: 'Pro: one-time purchase',
      items: [
        'Audience screen and remote: 5-minute trial each',
        'Pro lifts the time limit on all your devices',
        'Updates arrive on their own',
        'Family Sharing',
      ],
      cta: 'Download on the App Store',
    },
    github: {
      name: 'GitHub',
      who: 'For the Mac',
      price: 'Free',
      priceNote: 'every feature',
      items: ['Every feature, no time limit', 'You install updates yourself', 'Source code under GPLv3'],
      cta: 'Download from GitHub',
    },
    shareText: 'SlidePilot, the PDF presenter for Mac, iPad and iPhone, made for LaTeX Beamer.',
    copied: 'Link copied',
  },
  faq: {
    title: 'Questions',
    grey: 'Something else? Write to us.',
    items: [
      {
        q: 'Do my slides have to come from LaTeX Beamer?',
        a: 'No. SlidePilot opens any PDF. Beamer slides get extras such as notes on the second screen and moving by frame. Sticky notes in any PDF show up as your notes.',
      },
      {
        q: 'Which devices does SlidePilot run on?',
        a: 'Mac with macOS 26, iPad with iPadOS 26 and iPhone with iOS 26 or later.',
      },
      {
        q: 'What does the 5-minute trial mean?',
        a: 'Without Pro, each audience screen and each remote session in the App Store version runs for 5 minutes. Everything on your own screen works without a limit.',
      },
      {
        q: 'App Store or GitHub: what is the difference?',
        a: 'Both have every feature. The App Store version runs on Mac, iPad and iPhone and updates itself. The GitHub version is for the Mac, free and without limits.',
      },
      {
        q: 'How does the remote work?',
        a: 'Install SlidePilot on both devices, open Remote in the settings and confirm the same code. The devices connect directly over your local network.',
      },
      {
        q: 'Does SlidePilot collect data?',
        a: 'No. There is no account, no analytics and no server. Your PDFs, notes and drawings stay on your devices.',
      },
      {
        q: 'How can I support SlidePilot?',
        a: 'Buy Pro in the App Store, <a href="{donate}">make a donation</a> or tell colleagues about it.',
      },
      {
        q: 'Where do I get help?',
        a: `In the <a href="${DOCS_URL}">documentation</a>, as an issue on <a href="${GITHUB_ISSUES_URL}">GitHub</a> or by email to <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`,
      },
    ],
  },
  close: {
    title: 'Try it before your next talk',
    text: 'In the App Store for Mac, iPad and iPhone.',
  },
  footer: {
    tagline: 'The PDF presenter for Mac, iPad and iPhone.',
    product: 'Product',
    support: 'Support',
    source: 'Open source',
    legal: 'Legal',
    contact: 'Contact',
    docs: 'Documentation',
    github: 'Source code',
    changelog: 'Changelog',
    issues: 'Report a bug',
    imprint: 'Imprint',
    privacy: 'Privacy',
    terms: 'Terms',
  },
  donate: {
    metaTitle: 'Donate to SlidePilot',
    metaDescription: 'Support the development of SlidePilot with a donation through PayPal.',
    title: 'Donate to SlidePilot',
    lead: 'SlidePilot is built in spare time and is open source. If it helps you in front of an audience, a donation keeps it going and keeps the Mac version free for everyone.',
    button: 'Donate with PayPal',
    amount: 'Any amount helps',
    secure: 'PayPal opens to finish the donation.',
    whereTitle: 'Where your donation goes',
    where: [
      { title: 'Development', text: 'New features, fixes and updates for new versions of macOS, iPadOS and iOS.' },
      { title: 'Running costs', text: 'The Apple Developer Program, the domain and test devices.' },
      { title: 'A free Mac version', text: 'The Mac download on GitHub stays free and without limits.' },
    ],
    otherTitle: 'Other ways to help',
    other: [
      { title: 'Buy SlidePilot Pro', text: 'A one-time purchase in the App Store on Mac, iPad and iPhone.', cta: 'Open the App Store' },
      { title: 'Tell colleagues', text: 'Recommend SlidePilot to colleagues, students and friends.', cta: 'Copy the link' },
      { title: 'Contribute', text: 'Report bugs, suggest ideas or send a pull request.', cta: 'Open GitHub' },
    ],
    thanks: 'Thank you for your support.',
  },
  legal: {
    imprint: 'Imprint',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    translationNote: 'This is a translation for your convenience. Only the German version is legally binding.',
    germanVersion: 'German version',
    updated: 'Last updated',
  },
  notFound: {
    title: 'Page not found',
    text: 'This slide does not exist. Maybe it was removed in the last compile.',
    back: 'Back to the start page',
  },
};

export default en;
export type Dict = typeof en;
