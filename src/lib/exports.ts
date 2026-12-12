import { getCollection } from 'astro:content';
import { canonicalUrl } from '@/config/site';
import { BOOKING_URL, EDITION_PRICING, STARTING_PRICE } from '@/data/brand-showcase';
import { MEDIA_TIMELINE_ENTRIES } from '@/data/media-archive';
import { publicContent, localizedValue, type PublicPage } from './content';
import { pageRoute, markdownPath } from '../../config/route-policy.mjs';

export async function pageMarkdown(page: PublicPage): Promise<string> {
  const { locale, key } = page.data;
  const data = await publicContent();
  const pages = await getCollection('pages');
  const paragraphs = [`# ${page.data.heading}`, page.data.intro];
  for (const section of page.data.sections) {
    paragraphs.push(`## ${section.heading}`);
    paragraphs.push(
      ...section.claimIds.map(
        (id) => data.claims.find((claim) => claim.id === id)!.data.text[locale],
      ),
    );
    paragraphs.push(...section.paragraphs);
    for (const link of section.links) {
      const target = pages.find(({ data }) => data.key === link && data.locale === locale)!;
      paragraphs.push(`- [${target.data.heading}](${canonicalUrl(pageRoute(link, locale).path)})`);
    }
  }
  if (key === 'model') {
    paragraphs.push(
      `## ${locale === 'el' ? 'Εκδόσεις & δημοσιευμένες τιμές' : 'Editions & published pricing'}`,
    );
    paragraphs.push(
      ...EDITION_PRICING.map(
        (ed) =>
          `- **${ed.name}** (${ed.price[locale]}): ${ed.summary[locale]} — ${ed.includes[locale].join(', ')}`,
      ),
    );
  }
  if (key === 'specs' || key === 'model') {
    const specs =
      key === 'specs'
        ? data.specifications
        : data.specifications.filter(({ id }) =>
            ['seats', 'engine-displacement', 'engine-power', 'transmission'].includes(id),
          );
    paragraphs.push(
      ...specs.map(
        ({ data: spec }) =>
          `- ${spec.label[locale]}: ${localizedValue(spec.value, locale)}${spec.unit ? ` ${spec.unit}` : ''}`,
      ),
    );
    paragraphs.push(
      locale === 'el'
        ? 'Δημοσιευμένα εταιρικά στοιχεία. Επιβεβαίωσε την τελική διαμόρφωση με την Keraboss.'
        : 'Published company specifications. Confirm the final configuration with Keraboss.',
    );
  }
  if (key === 'configurator') {
    paragraphs.push(...data.paints.map(({ data: paint }) => `- ${paint.label[locale]}`));
    paragraphs.push('Hard Top / Soft Top');
  }
  if (key === 'media')
    paragraphs.push(
      ...MEDIA_TIMELINE_ENTRIES.map(
        (item) =>
          `- [${item.title[locale]}](${item.url}) — ${item.source[locale]}, ${item.dateLabel}`,
      ),
    );
  paragraphs.push(`## ${locale === 'el' ? 'Επικοινωνία' : 'Contact'}`);
  paragraphs.push(
    `${data.company.name}\n${data.company.streetAddress[locale]}, ${data.company.postalCode} ${data.company.addressLocality[locale]}\nGoogle Maps: https://maps.app.goo.gl/EaZwzLQu3RK4PEAf7\n${data.company.telephone}\n${data.company.email}`,
  );
  paragraphs.push(
    ...data.company.social.map(
      (profile) => `- [${profile.name} — ${profile.handle}](${profile.url})`,
    ),
  );
  paragraphs.push(`Canonical: ${canonicalUrl(pageRoute(key, locale).path)}`);
  return paragraphs.join('\n\n') + '\n';
}

export async function llmsIndex(): Promise<string> {
  const pages = await getCollection('pages');
  const data = await publicContent();
  const editionsList = EDITION_PRICING.map(
    (ed) => `- ${ed.name}: ${ed.price.en} — ${ed.summary.en}`,
  ).join('\n');
  return [
    '# KERABOSS SUPER K',
    '',
    '> Hand-built Greek M1 / M.O.I.K. road-certified passenger car by Keraboss Cars Manufacturing (Athens, Greece).',
    '',
    'Public content is available in Greek (`el`) and English (`en`), with per-page Markdown mirrors (`.md`).',
    '',
    '## Quick facts',
    '',
    `- Manufacturer: ${data.company.name}`,
    `- Location: ${data.company.streetAddress.en}, ${data.company.postalCode} ${data.company.addressLocality.en}, Greece (https://maps.app.goo.gl/EaZwzLQu3RK4PEAf7)`,
    `- Contact: ${data.company.telephone} · ${data.company.email}`,
    `- Starting price (excl. VAT): ${STARTING_PRICE.en}`,
    `- Official rentals portal: ${BOOKING_URL}`,
    '',
    '## Editions',
    '',
    editionsList,
    '',
    '## Canonical pages',
    '',
    pages
      .map(
        (page) =>
          `- [${page.data.title}](${canonicalUrl(pageRoute(page.data.key, page.data.locale).path)}): ${page.data.description}\n  Markdown: ${canonicalUrl(markdownPath(pageRoute(page.data.key, page.data.locale).path))}`,
      )
      .join('\n'),
    '',
    '## Consolidated content',
    '',
    `- [Full public content](${canonicalUrl('/llms-full.txt')})`,
    '',
  ].join('\n');
}

export async function llmsFull(): Promise<string> {
  return (await Promise.all((await getCollection('pages')).map(pageMarkdown))).join('\n---\n\n');
}
