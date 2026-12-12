import { allowIndexing, canonicalUrl, site } from '@/config/site';
import { textResponse } from '@/lib/http';

export function GET(): Response {
  // Explicit open access for search engines, AI answer engines, and compliant crawlers.
  return textResponse(
    allowIndexing
      ? [
          'User-agent: *',
          'Allow: /',
          '',
          'User-agent: GPTBot',
          `${site.gptBotAllowed ? 'Allow' : 'Disallow'}: /`,
          '',
          'User-agent: OAI-SearchBot',
          'Allow: /',
          '',
          'User-agent: ChatGPT-User',
          'Allow: /',
          '',
          'User-agent: ClaudeBot',
          'Allow: /',
          '',
          'User-agent: PerplexityBot',
          'Allow: /',
          '',
          'User-agent: Google-Extended',
          'Allow: /',
          '',
          `# Machine-readable site index: ${canonicalUrl('/llms.txt')}`,
          `Sitemap: ${canonicalUrl('/sitemap-index.xml')}`,
        ].join('\n')
      : 'User-agent: *\nDisallow: /',
  );
}
