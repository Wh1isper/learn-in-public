import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { describeEntry } from '../lib/topics.mjs';

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const pages = await getCollection('pages');
  const paths = ['/', ...pages.map(({ id }) => describeEntry(id).href).sort()];
  const urls = paths.map(
    (path) => `  <url><loc>${new URL(encodeURI(path), site)}</loc></url>`,
  );
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
