import type { Locale } from '@/lib/content';

export const BOOKING_URL = 'https://car.bookingplan.gr/carweb/keraboss-rentals-athens.html';

export interface EditionPricingItem {
  id: 'summer-edition' | '365-medium-cabin' | '365-long-cabin';
  name: string;
  eyebrow: Record<Locale, string>;
  price: Record<Locale, string>;
  summary: Record<Locale, string>;
  includes: Record<Locale, string[]>;
}

export const STARTING_PRICE: Record<Locale, string> = {
  el: 'από 18.800 € + ΦΠΑ',
  en: 'from €18,800 + VAT',
};

export const EDITION_PRICING: EditionPricingItem[] = [
  {
    id: 'summer-edition',
    name: 'KERABOSS Summer Edition',
    eyebrow: { el: 'STANDARD · OPEN-AIR', en: 'STANDARD · OPEN-AIR' },
    price: { el: '18.800 € + ΦΠΑ', en: '€18,800 + VAT' },
    summary: {
      el: 'Η βασική 4θέσια open-air έκδοση με κουκούλα Bikini για απόλυτη καλοκαιρινή ελευθερία. Κάθε μελλοντικό αξεσουάρ ταιριάζει σε όλα τα Super K.',
      en: 'The standard 4-seat open-air edition with Bikini Roof for pure summer freedom. Every future modular accessory fits every Super K.',
    },
    includes: {
      el: [
        '4θέσιο επιβατικό M1',
        'Κουκούλα Bikini (Bikini Top)',
        'Πλήρως συμβατό με αναβάθμιση 365',
      ],
      en: [
        '4-seat M1 passenger vehicle',
        'Bikini Roof sun shade',
        'Fully upgradeable to 365 accessories',
      ],
    },
  },
  {
    id: '365-medium-cabin',
    name: 'KERABOSS 365 · Medium Cabin',
    eyebrow: { el: 'ΚΑΘΕ ΕΠΟΧΗ · SOFT TOP', en: 'EVERY SEASON · SOFT TOP' },
    price: { el: '21.800 € + ΦΠΑ', en: '€21,800 + VAT' },
    summary: {
      el: 'Μεταμορφώνεται όλο τον χρόνο από κλειστό σε Full Summer Edition, με ενδιάμεσα στάδια open-cabrio ανάλογα με τη διάθεση και την εποχή.',
      en: 'Transforms all year from enclosed to Full Summer Edition, with intermediate open-cabrio stages for every mood and season.',
    },
    includes: {
      el: [
        'Βασικός εξοπλισμός Summer Edition',
        'Καμπίνα Medium & Soft Top πολλαπλών σταδίων',
        'Ολόκληρες αφαιρούμενες πόρτες',
      ],
      en: [
        'Includes Summer Edition standard package',
        'Medium/Short Cabin & multi-stage Soft Top',
        'Removable full doors',
      ],
    },
  },
  {
    id: '365-long-cabin',
    name: 'KERABOSS 365 · Long Cabin',
    eyebrow: { el: 'ΟΛΟ ΤΟΝ ΧΡΟΝΟ · HARD TOP', en: 'ALL-YEAR · HARD TOP' },
    price: { el: '22.800 € + ΦΠΑ', en: '€22,800 + VAT' },
    summary: {
      el: 'Για όσους προτιμούν σταθερή οροφή Hard Top και εκτεταμένη καμπίνα Long, με δυνατότητα αφαίρεσης το καλοκαίρι.',
      en: 'For drivers who prefer a rigid Hard Top and extended Long Cabin enclosure, while still removing the roof when summer arrives.',
    },
    includes: {
      el: [
        'Βασικός εξοπλισμός Summer Edition',
        'Εκτεταμένη καμπίνα Long & αφαιρούμενο Hard Top',
        'Ολόκληρες αφαιρούμενες πόρτες',
      ],
      en: [
        'Includes Summer Edition standard package',
        'Extended Long Cabin & removable Hard Top',
        'Removable full doors',
      ],
    },
  },
];

export type HeritageImageKey =
  'rally1966' | 'safari1977' | 'fiorino1985' | 'mini1990' | 'cinquecento1992' | 'founders';

export interface HeritageChapter {
  id: string;
  dialYear: string;
  year: Record<Locale, string>;
  archiveCode: string;
  imageKey: HeritageImageKey;
  contain?: boolean | 'dark';
  models: string[];
  title: Record<Locale, string>;
  body: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export const FOUNDER_PHILOSOPHY: Record<Locale, string> = {
  el: '«Ένα project δεν είναι απλώς ο σχεδιασμός και η κατασκευή του. Είναι όλα όσα είναι ο δημιουργός του — η αντανάκλαση της προσωπικότητάς του.»',
  en: '“A project is not just its design and manufacturing. It is everything the creator is — the reflection of his personality.”',
};

export const HERITAGE_TIMELINE: HeritageChapter[] = [
  {
    id: '1966-rally',
    dialYear: '1966',
    year: { el: '1966 – 1972', en: '1966 – 1972' },
    archiveCode: 'ARCHIVE · ATHENS 1966',
    imageKey: 'rally1966',
    models: ['NSU TT #46', 'Rally Acropolis', 'Triumph 2.5 PI · Monte Carlo'],
    title: {
      el: 'Αγώνες, Ράλι Ακρόπολις & Μόντε Κάρλο',
      en: 'Motorsport, Rally Acropolis & Monte Carlo',
    },
    body: {
      el: 'Το πάθος του Παύλου Κεραμπός για το αυτοκίνητο ξεκίνησε στους αγώνες το 1966 με NSU TT στο Ράλι Ακρόπολις και κορυφώθηκε το 1972 στο Ράλι Μόντε Κάρλο με Triumph 2.5 PI.',
      en: 'Pavlos Keraboss’s automotive journey began in motorsport in 1966 racing an NSU TT at the Rally Acropolis, culminating in 1972 at Rally Monte Carlo in a Triumph 2.5 PI.',
    },
    caption: {
      el: 'Εκκίνηση Ράλι Ακρόπολις 1966 κάτω από την Ακρόπολη · #46 NSU TT',
      en: '1966 Rallye Acropolis start beneath the Parthenon · #46 NSU TT',
    },
  },
  {
    id: '1975-safari',
    dialYear: '1975',
    year: { el: '1975 – 1977', en: '1975 – 1977' },
    archiveCode: 'ARCHIVE · SAFARI HELLAS 1977',
    imageKey: 'safari1977',
    contain: 'dark',
    models: ['Safari Hellas · VW Engine', 'Citroën Pony', 'Fiat Hellas Hard-Tops'],
    title: {
      el: 'Keraboss Design & Βιομηχανία Safari Hellas',
      en: 'Keraboss Design & Safari Hellas',
    },
    body: {
      el: 'Από το 1975 σχεδιάζει και κατασκευάζει αυτοκίνητα στην Αθήνα. Το 1977 ιδρύει τη βιομηχανία Safari Hellas (τζιπ Safari με μηχανές VW), ενώ προηγουμένως έβαλε δυναμικά στην αγορά τα Citroën Pony και Fiat Ελλάδος, με τα Hard Tops που εξέλιξε για αυτά.',
      en: 'Designing and manufacturing cars in Athens since 1975. In 1977 he founded Safari Hellas building VW-powered Safari jeeps, after propelling Citroën Pony and Fiat Hellas into the market with the Hard Tops he developed for them.',
    },
    caption: {
      el: 'Αρχειακές λήψεις κατασκευής Safari Hellas (1976–1978)',
      en: 'Archival photographs of Safari Hellas production (1976–1978)',
    },
  },
  {
    id: '1985-fiorino',
    dialYear: '1985',
    year: { el: '1985 – 1988', en: '1985 – 1988' },
    archiveCode: 'ARCHIVE · FIORINO CABRIO 1985',
    imageKey: 'fiorino1985',
    contain: true,
    models: ['Fiat Fiorino Cabrio', 'Fiorino King Cab', '24-Month Finance Era'],
    title: {
      el: 'Το Θρυλικό Fiat Fiorino Cabrio',
      en: 'The Iconic Fiat Fiorino Cabrio',
    },
    body: {
      el: 'Σε μια εποχή που τα cabrio ήταν πανάκριβα είδη πολυτελείας, μετέτρεψε το επαγγελματικό Fiat Fiorino σε cabrio — φέρνοντας το ανοιχτό αυτοκίνητο στον απλό κόσμο με μεγάλες λίστες αναμονής σε όλη την Ελλάδα.',
      en: 'When convertibles were ultra-expensive luxuries, he transformed the commercial Fiat Fiorino into a cabrio — making open-air driving accessible to everyday drivers and sparking nationwide waiting lists.',
    },
    caption: {
      el: 'Αρχειακά σχέδια & εκδόσεις Fiat Fiorino Cabrio & King Cab',
      en: 'Archival blueprints & builds of Fiat Fiorino Cabrio & King Cab',
    },
  },
  {
    id: '1990-mini-polski',
    dialYear: '1990',
    year: { el: '1990', en: '1990' },
    archiveCode: 'ARCHIVE · ATHENS 1990',
    imageKey: 'mini1990',
    models: ['Mini Cooper Cabrio', 'Wolseley Hornet Cabrio', 'Polski & Polonez King Cabs'],
    title: {
      el: 'Mini Cooper Cabrio & Polski King Cabs',
      en: 'Mini Cooper Cabrio & Polski King Cabs',
    },
    body: {
      el: 'Μετατροπές Mini Cooper σε cabrio με αρμονικές γραμμές (και το συλλεκτικό Wolseley Hornet 1966 Cabrio), καθώς και μετατροπές των Polski & Polonez Pick Up σε διπλοκάμπινα King Cabs που ξεπούλησαν όλο το stock της αντιπροσωπείας.',
      en: 'Harmonious Mini Cooper Cabrio conversions (including the collectible 1966 Wolseley Hornet Cabrio), alongside Polski & Polonez Pick Up double-cabin King Cabs that sold out the entire dealer stock.',
    },
    caption: {
      el: 'Συλλεκτικό Wolseley Hornet 1966 Cabrio by Keraboss · Ελληνικό Μουσείο Αυτοκινήτου',
      en: 'Collectible 1966 Wolseley Hornet Cabrio by Keraboss · Hellenic Motor Museum',
    },
  },
  {
    id: '1992-cinquecento-skoda',
    dialYear: '1992',
    year: { el: '1992 – 1996', en: '1992 – 1996' },
    archiveCode: 'ARCHIVE · ISLANDS 1992–1996',
    imageKey: 'cinquecento1992',
    contain: 'dark',
    models: ['Fiat Cinquecento Cabrio', 'Skoda Favorit & Wood Dash', 'Seat Ibiza · Mazda 121'],
    title: {
      el: 'Cinquecento Cabrio, Skoda & Ελληνικά Νησιά',
      en: 'Cinquecento Cabrio, Skoda & Greek Islands',
    },
    body: {
      el: 'Το Fiat Cinquecento Cabrio άφησε άφωνους τους Ιταλούς στα ελληνικά νησιά με waiting list και διπλάσια τιμή ενοικίασης. Παράλληλα σχεδίασε τα Skoda Favorit/Workman Cabrio, τα ξύλινα ταμπλό για όλα τα Skoda της αντιπροσωπείας, και cabrio Seat Ibiza, Mazda 121 & Fiat Uno.',
      en: 'The Fiat Cinquecento Cabrio left Italian visitors speechless across the Greek islands, commanding waiting lists at double rental rates. Alongside it came Skoda Favorit/Workman Cabrio, luxury wooden dashboards for the entire Greek Skoda range, plus Seat Ibiza, Mazda 121 & Fiat Uno cabrios.',
    },
    caption: {
      el: 'Fiat Cinquecento Cabrio by Keraboss Design — τα 4 στάδια ανοίγματος της οροφής (1992–1996)',
      en: 'Fiat Cinquecento Cabrio by Keraboss Design — the 4 stages of the convertible roof (1992–1996)',
    },
  },
  {
    id: '2008-super-k',
    dialYear: '2022',
    year: { el: '2008 – 2022 – Σήμερα', en: '2008 – 2022 – Today' },
    archiveCode: 'ARCHIVE · SUPER K M1',
    imageKey: 'founders',
    models: ['Keraboss Cars Manufacturing', '14 Years Persistence', 'First Greek M1 Car · Super K'],
    title: {
      el: 'Keraboss Cars Manufacturing & Super K',
      en: 'Keraboss Cars Manufacturing & Super K',
    },
    body: {
      el: 'Το 2008, μαζί με τη Στέλλα Κεραμπός, ίδρυσαν την Keraboss Cars Manufacturing. Μετά από 14 χρόνια τιτάνιου αγώνα, το 2022 το χειροποίητο KERABOSS SUPER K έλαβε επίσημη πιστοποίηση M1/Μ.Ο.Ι.Κ. και κυκλοφορεί νόμιμα στους δρόμους ως ένα νέο ελληνικό αυτοκινητικό brand.',
      en: 'In 2008, with Stella Keraboss, they founded Keraboss Cars Manufacturing. After 14 years of determination, in 2022 the hand-built KERABOSS SUPER K received official M1 road approval — becoming a new Greek automotive brand.',
    },
    caption: {
      el: 'Στέλλα & Παύλος Κεραμπός δίπλα στο χειροποίητο Keraboss Super K',
      en: 'Stella & Pavlos Keraboss beside the hand-built Keraboss Super K',
    },
  },
];

export const RIVIERA_STOPS = [
  { el: 'Πειραιάς', en: 'Port of Piraeus' },
  { el: 'Μαρίνα Ζέας', en: 'Marina Zeas' },
  { el: 'Φάληρο – Άλιμος', en: 'Faliro – Alimos' },
  { el: 'Γλυφάδα', en: 'Glyfada' },
  { el: 'Βούλα – Καβούρι', en: 'Voula – Kavouri' },
  { el: 'Βουλιαγμένη – Βάρκιζα', en: 'Vouliagmeni – Varkiza' },
  { el: 'Λαγονήσι', en: 'Lagonisi' },
  { el: 'Σούνιο', en: 'Cape Sounion' },
];
