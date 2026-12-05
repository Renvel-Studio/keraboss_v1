import type { Locale } from '@/lib/content';

export type LocalizedText = Record<Locale, string>;
export type TimelineKind = 'honor' | 'video' | 'press';

export type PressOrigin = 'GR' | 'DE' | 'INTL';

export interface TimelineEntry {
  id: string;
  year: string;
  dateLabel: string;
  kind: TimelineKind;
  source: LocalizedText;
  country?: PressOrigin;
  title: LocalizedText;
  summary?: LocalizedText;
  url: string;
}

export interface TimelineYearGroup {
  year: string;
  entries: TimelineEntry[];
}

export const MEDIA_TIMELINE_ENTRIES: readonly TimelineEntry[] = [
  /* ─── Distinctions & Official Milestones (2026 → 2022) ─── */
  {
    id: 'bea-2026',
    year: '2026',
    dateLabel: '02 / 2026',
    kind: 'honor',
    source: {
      el: 'Βιοτεχνικό Επιμελητήριο Αθηνών (ΒΕΑ) · BEA web TV',
      en: 'Athens Chamber of Small & Medium Industries (BEA)',
    },
    title: {
      el: 'Παρουσίαση στο 1st Women Business Open Coffee του ΒΕΑ',
      en: 'Featured Showcase at BEA 1st Women Business Open Coffee',
    },
    summary: {
      el: 'Η συνιδρύτρια της Keraboss Cars Manufacturing, Στέλλα Κεραμπός, εκπροσώπησε την ελληνική αυτοκινητοβιομηχανία στην επίσημη εκδήλωση γυναικείας επιχειρηματικότητας του ΒΕΑ.',
      en: 'Co-founder Stella Keraboss represented Keraboss Cars Manufacturing at the Athens Chamber’s inaugural Women Business Open Coffee showcase.',
    },
    url: 'https://www.youtube.com/watch?v=yq1oRrHlQf8',
  },
  {
    id: 'grbossible-2023-award',
    year: '2023',
    dateLabel: '12 / 2023',
    kind: 'honor',
    source: {
      el: 'GRBossible Entrepreneurship Festival · Σεράφειο Αθήνας',
      en: 'GRBossible Entrepreneurship Festival · Serafeio Athens',
    },
    title: {
      el: 'Χρυσό Βραβείο Αξιοποίησης Πόρων',
      en: 'Golden Award of Resource Utilization',
    },
    summary: {
      el: 'Τιμητική βράβευση της Keraboss Cars Manufacturing για την κατασκευή του πρώτου ελληνικού πιστοποιημένου επιβατικού αυτοκινήτου.',
      en: 'Honouring Keraboss Cars Manufacturing for engineering and producing the first Greek road-certified passenger automobile.',
    },
    url: 'https://www.caroto.gr/2023/12/15/%cf%84%ce%b9-%ce%b2%cf%81%ce%b1%ce%b2%ce%b5%ce%af%ce%bf-%cf%80%ce%ae%cf%81%ce%b5-%ce%b7-keraboss-cars-manufacturing-%cf%80%cf%8c%cf%83%ce%b1-%cf%87%cf%81%cf%8c%ce%bd%ce%b9%ce%b1-%ce%b7-%ce%b5%ce%bb/',
  },
  {
    id: 'eooe-2023',
    year: '2023',
    dateLabel: '03 / 2023',
    kind: 'honor',
    source: {
      el: 'Ελληνική Ομοσπονδία Οχημάτων Εποχής (ΕΟΟΕ)',
      en: 'Hellenic Federation of Classic Vehicles (EOOE)',
    },
    title: {
      el: 'Τιμητική Διάκριση Επιμονής & Προσφοράς',
      en: 'Honorary Distinction for Automotive Perseverance',
    },
    summary: {
      el: 'Βράβευση των ιδρυτών της Keraboss για την πολυετή προσήλωση και τη συμβολή τους στην ελληνική αυτοκινητοβιομηχανία.',
      en: 'Recognition awarded to the founders of Keraboss for decades of dedication and contribution to Greek car manufacturing.',
    },
    url: 'https://www.carzine.gr/i-keraboss-vraveutike-apo-tin-eooe/',
  },
  {
    id: 'moik-2022',
    year: '2022',
    dateLabel: '06 / 2022',
    kind: 'honor',
    source: {
      el: 'Υπουργείο Υποδομών & Μεταφορών · Κατηγορία Μ.Ο.Ι.Κ. / M1',
      en: 'Ministry of Infrastructure & Transport · M1 / MOIK',
    },
    title: {
      el: 'Πρώτη Κρατική Πιστοποίηση & Πινακίδες Μ.Ο.Ι.Κ. / M1',
      en: 'First Greek State Certification & M1 Road Plates',
    },
    summary: {
      el: 'Ιστορικό ορόσημο μετά από 14 χρόνια προσπάθειας: το χειροποίητο Keraboss Super K έλαβε επίσημα τις πρώτες ελληνικές πινακίδες κυκλοφορίας επιβατικού Μ.Ο.Ι.Κ.',
      en: 'A historic milestone after 14 years of persistence: the hand-built Keraboss Super K received Greece’s first road-legal M1 small-series passenger registration plates.',
    },
    url: 'https://www.newsauto.gr/news/apoklistiko-keraboss-super-k-to-proto-elliniko-aftokinito/',
  },

  /* ─── Interviews & Official Video Features (2026 → 2023) ─── */
  {
    id: 'keraboss-2026-film',
    year: '2026',
    dateLabel: '10 / 2026',
    kind: 'video',
    source: {
      el: 'Keraboss Cars Manufacturing · YouTube',
      en: 'Keraboss Cars Manufacturing · YouTube',
    },
    title: {
      el: 'Keraboss Super K — Νέα Επίσημη Παρουσίαση 2026',
      en: 'Keraboss Super K — Official 2026 Showcase Film',
    },
    summary: {
      el: 'Η νεότερη επίσημη βίντεο-παρουσίαση του ελληνικού χειροποίητου Super K σε κίνηση.',
      en: 'The latest official showcase film capturing the hand-built Greek Super K in motion.',
    },
    url: 'https://www.youtube.com/watch?v=I2JnzD__evc',
  },
  {
    id: 'ribandsea-2025-testdrive',
    year: '2025',
    dateLabel: '06 / 2025',
    kind: 'video',
    source: {
      el: 'Rib & Sea · Ιωσήφ Παπαδόπουλος',
      en: 'Rib & Sea · Iosif Papadopoulos',
    },
    title: {
      el: 'Test Drive & υπαίθρια διανυκτέρευση με το ελληνικό Keraboss Super K',
      en: 'Full Test Drive & Overnight Adventure with the Greek Keraboss Super K',
    },
    summary: {
      el: 'Εκτενής 36λεπτη δοκιμή σε πραγματικές συνθήκες εκτός πόλης που αναδεικνύει τη χρηστικότητα και τον χαρακτήρα απόδρασης του Super K.',
      en: 'An in-depth 36-minute real-world road and outdoor test showcasing the Super K’s versatility and escape spirit.',
    },
    url: 'https://www.youtube.com/watch?v=7_D82yI4Tm8',
  },
  {
    id: 'ribandsea-2025-interview',
    year: '2025',
    dateLabel: '04 / 2025',
    kind: 'video',
    source: {
      el: 'Rib & Sea · Ιωσήφ Παπαδόπουλος',
      en: 'Rib & Sea · Iosif Papadopoulos',
    },
    title: {
      el: '«Το πρώτο ελληνικό χειροποίητο αυτοκίνητο που το αγοράζεις και το φοράς»',
      en: '“The first Greek hand-built car you buy and wear”',
    },
    summary: {
      el: '47λεπτη συνέντευξη με τον Παύλο και τη Στέλλα Κεραμπός στο εργαστήριο και οδηγική βόλτα στην Αθήνα.',
      en: 'A 47-minute workshop interview with Pavlos and Stella Keraboss paired with a real-world Athens drive.',
    },
    url: 'https://www.youtube.com/watch?v=sO04-krF_Jo',
  },
  {
    id: 'grbossible-2023-storytelling',
    year: '2023',
    dateLabel: '12 / 2023',
    kind: 'video',
    source: {
      el: 'GRBossible Festival · Στέλλα Κεραμπός',
      en: 'GRBossible Festival · Stella Keraboss',
    },
    title: {
      el: 'KERABOSS Storytelling: Η ιστορία πίσω από τη γέννηση του Super K',
      en: 'KERABOSS Storytelling: Stella Keraboss shares the story behind the Super K',
    },
    summary: {
      el: 'Κεντρική ομιλία storytelling στη σκηνή του Σεραφείου για τα 15 χρόνια επιμονής μέχρι την κυκλοφορία του Super K.',
      en: 'Live storytelling keynote on stage at Serafeio Athens recounting 15 years of perseverance to bring the Super K to Greek roads.',
    },
    url: 'https://www.youtube.com/watch?v=EPECwPcN6yc',
  },
  {
    id: 'manesis-2023-tv',
    year: '2023',
    dateLabel: '01 / 2023',
    kind: 'video',
    source: {
      el: 'Σαββατοκύριακο με τον Μάνεση · Alpha TV',
      en: 'Savatokyriako me ton Manesi · Alpha TV',
    },
    title: {
      el: 'Τηλεοπτική παρουσίαση του πρώτου ελληνικού αυτοκινήτου Keraboss Super K',
      en: 'Television feature of Greece’s first hand-built car, Keraboss Super K',
    },
    summary: {
      el: 'Τηλεοπτικό ρεπορτάζ και συνέντευξη των δημιουργών του Super K για την ελληνική κατασκευή και την απήχησή της.',
      en: 'National television report and interview with the creators of the Super K highlighting its Greek craftsmanship.',
    },
    url: 'https://www.youtube.com/watch?v=bzaA5LFD0n0',
  },

  /* ─── Selected Greek & International Press ─── */
  {
    id: 'newsauto-2026-story',
    year: '2026',
    dateLabel: '10 / 2026',
    kind: 'press',
    country: 'GR',
    source: { el: 'NewsAuto.gr', en: 'NewsAuto.gr' },
    title: {
      el: '14 χρόνια για να βγάλει πινακίδες: Το ελληνικό αυτοκίνητο που νίκησε τη γραφειοκρατία',
      en: '14 years to earn road plates: The Greek car that overcame bureaucracy',
    },
    url: 'https://www.newsauto.gr/stories/14-chronia-gia-na-vgali-pinakides-to-elliniko-aftokinito-pou-nikise-ti-grafiokratia/',
  },
  {
    id: 'forbes-2025',
    year: '2025',
    dateLabel: '01 / 2025',
    kind: 'press',
    country: 'GR',
    source: { el: 'Forbes Greece', en: 'Forbes Greece' },
    title: {
      el: 'Ποιοι και πόσα αυτοκίνητα πούλησαν το 2024 — Το ελληνικό “Keraboss”',
      en: 'Greek automotive market registrations — Featuring the Greek “Keraboss”',
    },
    url: 'https://www.forbesgreece.gr/epixeiriseis/3897305/poioi-kai-posa-autokinita-poulisan-to-2024---to-elliniko-keraboss',
  },
  {
    id: '4troxoi-drive',
    year: '2022',
    dateLabel: '07 / 2022',
    kind: 'press',
    country: 'GR',
    source: { el: '4ΤΡΟΧΟΙ', en: '4TROXOI' },
    title: {
      el: 'Οδηγούμε το ελληνικό Keraboss Super K',
      en: 'Driving the Greek Keraboss Super K',
    },
    url: 'https://www.4troxoi.gr/dokimes/odigoyme-to-elliniko-keraboss-super-k/',
  },
  {
    id: 'greekreporter-2026',
    year: '2026',
    dateLabel: '06 / 2026',
    kind: 'press',
    country: 'INTL',
    source: { el: 'Greek Reporter', en: 'Greek Reporter' },
    title: {
      el: 'Ελληνική αυτοκινητοβιομηχανία: Η ιστορία και η σύγχρονη παρουσία του Keraboss Super K',
      en: 'Greek Car Industry: A History of Success, Failure, and the modern Keraboss Super K',
    },
    url: 'https://greekreporter.com/2026/06/03/greece-car-industry-history/',
  },
  {
    id: 'stern-de',
    year: '2022',
    dateLabel: '06 / 2022',
    kind: 'press',
    country: 'DE',
    source: { el: 'Stern', en: 'Stern' },
    title: {
      el: 'Επιστροφή στην αυτοκινητοβιομηχανία: Η Ελλάδα βγάζει στον δρόμο ένα αυτοκίνητο “Made in Greece”',
      en: 'Back to the Auto Industry: Greece puts a car “Made in Greece” on the road',
    },
    url: 'https://www.stern.de/auto/nach-langem-stillstand--griechenland-bringt-ein-auto--made-in-greece--auf-die-strasse-31974066.html',
  },
  {
    id: 'welt-de',
    year: '2022',
    dateLabel: '06 / 2022',
    kind: 'press',
    country: 'DE',
    source: { el: 'DIE WELT', en: 'DIE WELT' },
    title: {
      el: 'Μικρό, αλλά ελληνικό: Keraboss Super K',
      en: 'Small, yet Greek: Keraboss Super K',
    },
    url: 'https://www.welt.de/motor/news/article239591835/Klein-aber-griechisch-Keraboss-Super-K.html',
  },
  {
    id: 'kathimerini',
    year: '2022',
    dateLabel: '08 / 2022',
    kind: 'press',
    country: 'GR',
    source: { el: 'Η Καθημερινή', en: 'Kathimerini' },
    title: {
      el: 'Οδηγούμε το ελληνικό «τζιπάκι» Keraboss Super K, με την «Καθημερινή» της Κυριακής',
      en: 'We drive the Greek Keraboss Super K with Kathimerini on Sunday',
    },
    url: 'https://www.kathimerini.gr/k/sunday-edition/561983701/odigoyme-to-elliniko-tzipaki-keraboss-super-k-me-tin-kathimerini-tis-kyriakis/',
  },
  {
    id: 'newsauto-cannes',
    year: '2023',
    dateLabel: '02 / 2023',
    kind: 'press',
    country: 'GR',
    source: { el: 'NewsAuto.gr', en: 'NewsAuto.gr' },
    title: {
      el: 'Ιδού το ελληνικό «τζιπ» που πάει Κάννες — η διεθνής απήχηση του Super K',
      en: 'Here is the Greek car heading to Cannes — international traction for Super K',
    },
    url: 'https://www.newsauto.gr/news/ena-keraboss-super-k-tha-voltari-stis-kannes/',
  },
  {
    id: 'athens-voice',
    year: '2022',
    dateLabel: '07 / 2022',
    kind: 'press',
    country: 'GR',
    source: { el: 'Athens Voice', en: 'Athens Voice' },
    title: {
      el: 'Το love story μέσα από το οποίο γεννήθηκε το ελληνικό αυτοκίνητο Super K',
      en: 'The love story from which the Greek Keraboss Super K car was born',
    },
    url: 'https://www.athensvoice.gr/life/autokinisi/765958/to-love-story-mesa-apo-to-opoio-gennithike-to-elliniko-autokinito-super-k/',
  },
];

function groupByYear(entries: readonly TimelineEntry[]): TimelineYearGroup[] {
  return Array.from(
    entries.reduce<Map<string, TimelineEntry[]>>((map, entry) => {
      const existing = map.get(entry.year) ?? [];
      existing.push(entry);
      map.set(entry.year, existing);
      return map;
    }, new Map()),
    ([year, groupEntries]) => ({ year, entries: groupEntries }),
  );
}

export const MEDIA_HONORS_TIMELINE: readonly TimelineYearGroup[] = groupByYear(
  MEDIA_TIMELINE_ENTRIES.filter((entry) => entry.kind === 'honor'),
);

export const MEDIA_INTERVIEWS_TIMELINE: readonly TimelineYearGroup[] = groupByYear(
  MEDIA_TIMELINE_ENTRIES.filter((entry) => entry.kind === 'video'),
);

export const MEDIA_PRESS_ENTRIES: readonly TimelineEntry[] = MEDIA_TIMELINE_ENTRIES.filter(
  (entry) => entry.kind === 'press',
);
