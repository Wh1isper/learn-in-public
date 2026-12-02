import type { APIRoute } from 'astro';
import { getCollection, render } from 'astro:content';
import { organizeTopics } from '../lib/topics.mjs';
import { extractPageSections } from '../lib/search-index.mjs';

export const prerender = true;

interface OrganizedPage {
  id: string;
  href: string;
  isTopicIndex: boolean;
  data: {
    title: string;
    description: string;
    order: number;
  };
}

interface OrganizedTopic {
  id: string;
  title: string;
  description: string;
  href: string;
  pages: OrganizedPage[];
}

export const GET: APIRoute = async () => {
  const entries = await getCollection('pages');
  const entryById = new Map(entries.map((entry) => [entry.id, entry]));
  const topics = organizeTopics(entries) as OrganizedTopic[];

  const topicSummaries = topics.map((topic) => ({
    id: topic.id,
    title: topic.title,
    description: topic.description,
    href: topic.href,
    pageCount: topic.pages.length,
    pages: topic.pages.map((page) => ({
      title: page.data.title,
      href: page.href,
      isTopicIndex: page.isTopicIndex,
    })),
  }));

  const items = [];

  for (const topic of topics) {
    for (const page of topic.pages) {
      const originalEntry = entryById.get(page.id)!;
      const { headings } = await render(originalEntry);
      const extracted = extractPageSections(originalEntry.body ?? '', headings);

      // 页面级条目：主题概览标为 topic（便于打字快速切换主题），其余手稿标为 page
      items.push({
        kind: page.isTopicIndex ? 'topic' : 'page',
        topicId: topic.id,
        topicTitle: topic.title,
        pageTitle: page.data.title,
        href: page.href,
        description: page.data.description,
        text: extracted.introText,
        ...(extracted.introDiagram ? { diagram: extracted.introDiagram } : {}),
      });

      // 章节级条目：直达对应 #slug 锚点
      for (const section of extracted.sections) {
        items.push({
          kind: 'section',
          topicId: topic.id,
          topicTitle: topic.title,
          pageTitle: page.data.title,
          sectionTitle: section.title,
          href: `${page.href}#${section.slug}`,
          text: section.text,
          ...(section.diagram ? { diagram: section.diagram } : {}),
        });
      }
    }
  }

  return new Response(
    JSON.stringify({
      version: 1,
      topics: topicSummaries,
      items,
    }),
    {
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
    },
  );
};
