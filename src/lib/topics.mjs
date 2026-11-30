const SEGMENT_RE = /^[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*$/u;

/**
 * 规范化 URL 路径用于页面匹配（安全解码中文百分号编码、统一 NFC、ASCII 小写、补齐首尾斜杠）。
 */
export function normalizePath(pathname) {
  if (!pathname) return '/';
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const normalized = decoded.normalize('NFC').toLowerCase();
  const trimmed = normalized.replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

function normalizeSegment(rawSegment, fullId) {
  const segment = rawSegment.trim().normalize('NFC').toLowerCase();
  if (!SEGMENT_RE.test(segment)) {
    throw new Error(`无效的主题或页面标识：${fullId}`);
  }
  return segment;
}

export function describeEntry(id) {
  const rawParts = id.split('/');
  const [rawTopic, ...rawPageParts] = rawParts;
  if (!rawTopic || !rawPageParts.length) {
    throw new Error(`无效的主题或页面标识：${id}`);
  }

  const topic = normalizeSegment(rawTopic, id);
  const parts = rawPageParts.map((part) => normalizeSegment(part, id));
  const isIndex = parts.at(-1) === 'index';
  if (isIndex) parts.pop();

  const page = parts.join('/');
  return {
    topic,
    page: page || undefined,
    isTopicIndex: isIndex && parts.length === 0,
    href: `/${topic}/${page ? `${page}/` : ''}`,
  };
}

export function organizeTopics(entries) {
  const topics = new Map();
  const urls = new Set();
  for (const entry of entries) {
    const route = describeEntry(entry.id);
    if (urls.has(route.href)) throw new Error(`页面路径重复：${route.href}`);
    urls.add(route.href);
    if (!topics.has(route.topic))
      topics.set(route.topic, { id: route.topic, pages: [] });
    topics.get(route.topic).pages.push({ ...entry, ...route });
  }
  for (const topic of topics.values()) {
    const index = topic.pages.find((page) => page.isTopicIndex);
    if (!index) throw new Error(`主题缺少入口：topics/${topic.id}/index.md`);
    topic.title = index.data.title;
    topic.description = index.data.description;
    topic.href = index.href;
    topic.pages.sort(
      (a, b) =>
        a.data.order - b.data.order || a.href.localeCompare(b.href, 'zh-CN'),
    );
  }
  return [...topics.values()].sort((a, b) => a.id.localeCompare(b.id, 'zh-CN'));
}
