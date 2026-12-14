import { CONTACT_EMAIL, DOCS_URL, GITHUB_ISSUES_URL } from '../config';
import type { Dict } from './en';

const de: Dict = {
  lang: 'de',
  meta: {
    title: 'SlidePilot: PDF-Presenter für Mac, iPad und iPhone',
    description:
      'PDF- und LaTeX-Beamer-Folien mit Notizen, Timer, Pointer und Zeichnen präsentieren und vom iPhone aus steuern. Im App Store und Open Source.',
  },
  nav: {
    features: 'Funktionen',
    remote: 'Fernsteuerung',
    pricing: 'Preise',
    faq: 'Fragen',
    docs: 'Doku',
    donate: 'Spenden',
    download: 'Im App Store laden',
    downloadShort: 'Download',
    menu: 'Menü',
    language: 'Sprache',
    skip: 'Zum Inhalt springen',
    groupStage: 'Auf der Bühne',
    groupLatex: 'LaTeX',
    menuItems: {
      drawing: ['Zeichnen', 'Folien beim Reden markieren'],
      timer: ['Timer', 'Countdown für deinen Vortrag'],
      pointer: ['Pointer', 'Zeigt dem Publikum, wohin'],
      curtain: ['Vorhang', 'Bildschirm schwarz schalten'],
      notes: ['Beamer-Notizen', 'Notizen auf dem zweiten Bildschirm'],
      reload: ['Live-Reload', 'Neu laden nach dem Kompilieren'],
    },
    card: ['Fernsteuerung', 'Dein iPhone blättert die Folien'],
  },
  hero: {
    title: 'PDF-Presenter für Vorlesung und Vortrag',
    lead: 'Das Publikum sieht deine Folie. Du siehst die nächste, deine Notizen und die verbleibende Zeit. Für Mac, iPad und iPhone; Pro ist ein einmaliger Kauf.',
    primary: 'Im App Store laden',
    secondary: 'Für SlidePilot spenden',
    alt: 'SlidePilot auf dem iPad: ein Drei-Minuten-Timer, die Uhrzeit, Notizen, die aktuelle Folie zu Keplers zweitem Gesetz und die nächste Folie',
  },
  features: {
    title: 'Die Referentenansicht.',
    grey: 'Was das Publikum nie sieht, auf deinem Bildschirm.',
    drawing: {
      title: 'Zeichnet auf der Folie',
      text: 'Kreise eine Formel mit Maus, Finger oder Apple Pencil ein. Die Zeichnungen lassen sich mit dem PDF speichern.',
      alt: 'Folie zu Keplers zweitem Gesetz, A1 = A2 mit dem Stift eingekreist',
    },
    timer: {
      title: 'Zählt deine Zeit herunter',
      text: 'Stell die Länge deines Vortrags ein. Der Countdown warnt dich, bevor die Zeit um ist.',
      label: 'Verbleibend',
      warn: 'Noch zwei Minuten',
    },
    pointer: {
      title: 'Zeigt für dich',
      text: 'Ein Punkt, ein Kreis oder der Mauszeiger, sichtbar auf dem Publikumsbildschirm.',
      alt: 'Folie zu Keplers zweitem Gesetz mit dem Pointer auf der Sonne',
    },
    curtain: {
      title: 'Blendet die Folien aus',
      text: 'Ein Klick schaltet den Publikumsbildschirm für Pausen und Fragen schwarz.',
      label: 'Publikumsbildschirm ausgeblendet',
    },
    overview: {
      title: 'Springt zu jeder Folie',
      text: 'Die Folienübersicht zeigt alle Seiten. Ein Klick, und das Publikum sieht sie.',
      alt: 'Folienübersicht mit den Folien zu Keplers Gesetzen',
    },
  },
  latex: {
    title: 'Gemacht für LaTeX Beamer',
    text: 'SlidePilot liest die Notizen, die Beamer auf den zweiten Bildschirm legt, und zeigt sie nur dir. Jedes andere PDF funktioniert genauso.',
    facts: [
      'Notizen aus „show notes on second screen“',
      'Lädt nach dem Kompilieren neu und bleibt auf der Folie',
      'Links und eingebettete Videos funktionieren',
    ],
    link: 'Zur Beamer-Anleitung',
    alt: 'Eine Beamer-Datei mit Notizen auf dem zweiten Bildschirm',
    hint: 'Kompiliert. SlidePilot bleibt auf Folie 3.',
    noteA: 'Deine Notizen zu dieser Folie',
    noteB: 'Nur auf deinem Bildschirm sichtbar',
  },
  remote: {
    title: 'Dein iPhone als Fernbedienung',
    steps: [
      {
        title: 'Einmal mit Code koppeln',
        text: 'Öffne Fernsteuerung in den Einstellungen beider Geräte und bestätige denselben Code. Danach finden sie sich von selbst.',
        alt: 'Kopplungscode 482 913 auf Mac und iPhone',
      },
      {
        title: 'Die Folien in der Hand',
        text: 'Blättere von überall im Raum vor und zurück. Das iPhone zeigt die aktuelle und die nächste Folie.',
        alt: 'SlidePilot auf dem iPhone als Fernbedienung auf Folie 3 von 6',
      },
      {
        title: 'Notizen und Timer dabei',
        text: 'Deine Notizen und die Zeit wandern mit. Die Geräte verbinden sich direkt und verschlüsselt im lokalen Netzwerk.',
        alt: 'SlidePilot auf einem zweiten Gerät mit Timer, Uhrzeit, Notizen und beiden Folien',
      },
    ],
    pairing: 'Kopplungscode',
    pairingNote: 'Auf beiden Geräten bestätigen',
    mac: 'Mac',
    phone: 'iPhone',
  },
  pricing: {
    title: 'Preise',
    grey: 'SlidePilot ist Open Source unter der GPLv3. Pro finanziert die Arbeit daran.',
    includesTitle: 'Jede Version enthält',
    includes: ['Alle Werkzeuge auf deinem eigenen Bildschirm, ohne Limit', 'Notizen aus LaTeX Beamer', 'Kein Konto und kein Tracking'],
    donate: 'Für SlidePilot spenden',
    appStore: {
      name: 'App Store',
      badge: 'Empfohlen',
      who: 'Für Mac, iPad und iPhone',
      price: 'Kostenlos',
      priceNote: 'Pro: einmaliger Kauf',
      items: [
        'Publikumsbildschirm und Fernsteuerung je 5 Minuten testen',
        'Pro hebt das Zeitlimit auf all deinen Geräten auf',
        'Updates kommen von selbst',
        'Familienfreigabe',
      ],
      cta: 'Im App Store laden',
    },
    github: {
      name: 'GitHub',
      who: 'Für den Mac',
      price: 'Kostenlos',
      priceNote: 'alle Funktionen',
      items: ['Alle Funktionen, ohne Zeitlimit', 'Updates installierst du selbst', 'Quellcode unter GPLv3'],
      cta: 'Von GitHub laden',
    },
    shareText: 'SlidePilot, der PDF-Presenter für Mac, iPad und iPhone, gemacht für LaTeX Beamer.',
    copied: 'Link kopiert',
  },
  faq: {
    title: 'Fragen',
    grey: 'Etwas anderes? Schreib uns.',
    items: [
      {
        q: 'Müssen meine Folien aus LaTeX Beamer kommen?',
        a: 'Nein. SlidePilot öffnet jedes PDF. Beamer-Folien bekommen Extras wie Notizen auf dem zweiten Bildschirm.',
      },
      {
        q: 'Auf welchen Geräten läuft SlidePilot?',
        a: 'Auf dem Mac mit macOS 26, dem iPad mit iPadOS 26 und dem iPhone mit iOS 26 oder neuer.',
      },
      {
        q: 'Was bedeutet der 5-Minuten-Test?',
        a: 'Ohne Pro läuft in der App-Store-Version jede Ausgabe ans Publikum und jede Fernsteuerung 5 Minuten. Alles auf deinem eigenen Bildschirm funktioniert ohne Limit.',
      },
      {
        q: 'App Store oder GitHub: Was ist der Unterschied?',
        a: 'Beide haben alle Funktionen. Die App-Store-Version läuft auf Mac, iPad und iPhone und aktualisiert sich selbst. Die GitHub-Version ist für den Mac, kostenlos und ohne Limit.',
      },
      {
        q: 'Wie funktioniert die Fernsteuerung?',
        a: 'Installiere SlidePilot auf beiden Geräten, öffne Fernsteuerung in den Einstellungen und bestätige denselben Code. Die Geräte verbinden sich direkt im lokalen Netzwerk.',
      },
      {
        q: 'Sammelt SlidePilot Daten?',
        a: 'Nein. Es gibt kein Konto, keine Analyse und keinen Server. Deine PDFs, Notizen und Zeichnungen bleiben auf deinen Geräten.',
      },
      {
        q: 'Wie kann ich SlidePilot unterstützen?',
        a: 'Kauf Pro im App Store, <a href="{donate}">spende</a> oder erzähl Kolleg:innen davon.',
      },
      {
        q: 'Wo bekomme ich Hilfe?',
        a: `In der <a href="${DOCS_URL}">Dokumentation</a>, als Issue auf <a href="${GITHUB_ISSUES_URL}">GitHub</a> oder per E-Mail an <a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`,
      },
    ],
  },
  close: {
    title: 'Probier es vor deinem nächsten Vortrag',
    text: 'Im App Store für Mac, iPad und iPhone.',
  },
  footer: {
    tagline: 'Der PDF-Presenter für Mac, iPad und iPhone.',
    product: 'Produkt',
    support: 'Unterstützung',
    source: 'Open Source',
    legal: 'Rechtliches',
    contact: 'Kontakt',
    docs: 'Dokumentation',
    github: 'Quellcode',
    changelog: 'Changelog',
    issues: 'Fehler melden',
    imprint: 'Impressum',
    privacy: 'Datenschutz',
    terms: 'Nutzungsbedingungen',
  },
  donate: {
    metaTitle: 'Für SlidePilot spenden',
    metaDescription: 'Unterstütze die Entwicklung von SlidePilot mit einer Spende über PayPal.',
    title: 'Für SlidePilot spenden',
    lead: 'SlidePilot entsteht in der Freizeit und ist Open Source. Wenn dir die App vor Publikum hilft, hält eine Spende sie am Leben und die Mac-Version für alle kostenlos.',
    button: 'Mit PayPal spenden',
    secure: 'PayPal öffnet sich, um die Spende abzuschließen. Jeder Betrag hilft.',
    whereTitle: 'Wohin deine Spende geht',
    where: [
      { title: 'Entwicklung', text: 'Neue Funktionen, Fehlerbehebungen und Updates für neue Versionen von macOS, iPadOS und iOS.' },
      { title: 'Laufende Kosten', text: 'Das Apple Developer Program, die Domain und Testgeräte.' },
      { title: 'Eine kostenlose Mac-Version', text: 'Der Mac-Download auf GitHub bleibt kostenlos und ohne Limit.' },
    ],
    otherTitle: 'Weitere Wege zu helfen',
    other: [
      { title: 'SlidePilot Pro kaufen', text: 'Ein einmaliger Kauf im App Store auf Mac, iPad und iPhone.', cta: 'App Store öffnen' },
      { title: 'Weitererzählen', text: 'Empfiehl SlidePilot Kolleg:innen, Studierenden und Freund:innen.', cta: 'Link kopieren' },
      { title: 'Mitmachen', text: 'Melde Fehler, schlag Ideen vor oder schick einen Pull Request.', cta: 'GitHub öffnen' },
    ],
    thanks: 'Danke für deine Unterstützung.',
  },
  legal: {
    imprint: 'Impressum',
    privacy: 'Datenschutzerklärung',
    terms: 'Nutzungsbedingungen',
    translationNote: '',
    germanVersion: 'Deutsche Fassung',
    updated: 'Stand',
  },
  notFound: {
    title: 'Seite nicht gefunden',
    text: 'Diese Folie gibt es nicht. Vielleicht ist sie beim letzten Kompilieren verschwunden.',
    back: 'Zur Startseite',
  },
};

export default de;
