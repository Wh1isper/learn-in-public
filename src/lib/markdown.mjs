import path from 'node:path';

// 中文/全角标点与空白等绝不属于裸 URL 的字符
const CJK_STOP_PUNCT_RE =
  /[\u3000-\u303F\uFF00-\uFFEF\u2014\u2018-\u201F\u2026\u00A0\s<>\"`]/;

// 中日韩表意文字、假名、谚文（用于区分英文路径粘连中文正文 vs 中文路径段）
const CJK_CHAR_RE =
  /[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u3040-\u30FF\uAC00-\uD7AF]/;

// 允许紧接中文路径段的前导字符（如 /wiki/微积分、?q=极限、#当前探索地图、_(数学)）
const CJK_PATH_PREFIX_RE = /[/?&=#:_%\-+(]/;

// URL 起始正则：大小写不敏感匹配 http(s):// 或独立的 www.
const BARE_URL_START_RE = /(https?:\/\/|(?<![A-Za-z0-9._/@-])www\.)/gi;

// 结尾应剥离的 ASCII 句末标点
const TRAILING_ASCII_PUNCT_RE = /[.,;:!?'"]+$/;

// 静态资源后缀（站内链接规范化时跳过，不加尾斜杠、不改大小写）
const ASSET_EXT_RE =
  /\.(?:png|jpe?g|gif|svg|webp|avif|ico|pdf|zip|tar|gz|mp3|mp4|webm|woff2?|ttf|otf|css|js|mjs|json|xml|txt)$/i;

/**
 * 规范化 URL 协议与主机名（仅协议和 host 转小写，严格保留 path/query/hash 原始大小写）。
 */
export function normalizeExternalUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  const hasScheme = /^[a-z][a-z0-9+.-]*:/i.test(trimmed);
  const withScheme =
    !hasScheme && /^www\./i.test(trimmed) ? `https://${trimmed}` : trimmed;

  const match = /^(https?):\/\/(\[[^\]]+\]|[^/?#]+)(.*)$/i.exec(withScheme);
  if (!match) return withScheme;

  const [, scheme, authority, rest] = match;
  // 若含 userinfo@host，仅对 host 部分转小写
  const atIndex = authority.lastIndexOf('@');
  const normalizedAuthority =
    atIndex >= 0
      ? `${authority.slice(0, atIndex + 1)}${authority.slice(atIndex + 1).toLowerCase()}`
      : authority.toLowerCase();

  return `${scheme.toLowerCase()}://${normalizedAuthority}${rest}`;
}

/**
 * 从文本的 startIndex 位置扫描一段合法的裸 URL，精准处理中文标点、中文正文与成对括号。
 * 返回 URL 结束下标（不包含），若不构成合法域名则返回 -1。
 */
function scanBareUrlEnd(text, startIndex, hasScheme) {
  let i = startIndex;
  if (hasScheme) {
    const schemeMatch = /^https?:\/\//i.exec(text.slice(i));
    if (!schemeMatch) return -1;
    i += schemeMatch[0].length;
  }

  // 1. 扫描主机名（IPv6 或 ASCII 域名 + 可选端口），绝不吞入中文或全角标点
  const hostStart = i;
  if (text[i] === '[') {
    const closeBracket = text.indexOf(']', i);
    if (closeBracket < 0) return -1;
    i = closeBracket + 1;
  } else {
    while (i < text.length && /[A-Za-z0-9.-]/.test(text[i])) {
      i++;
    }
  }
  const host = text.slice(hostStart, i);
  if (!host) return -1;
  // 普通域名至少包含一个点，或为 localhost / IPv6
  if (
    !host.startsWith('[') &&
    host.toLowerCase() !== 'localhost' &&
    (!host.includes('.') || host.startsWith('.') || host.endsWith('.'))
  ) {
    return -1;
  }

  // 可选端口 :8080
  if (text[i] === ':') {
    const portMatch = /^:(\d{1,5})(?![0-9])/.exec(text.slice(i));
    if (portMatch) {
      i += portMatch[0].length;
    }
  }

  // 2. 扫描路径 / 查询 / 锚点（仅当紧跟 / ? # 时继续）
  if (
    i < text.length &&
    (text[i] === '/' || text[i] === '?' || text[i] === '#')
  ) {
    while (i < text.length) {
      const ch = text[i];
      if (CJK_STOP_PUNCT_RE.test(ch) || ch.charCodeAt(0) < 0x20) {
        break;
      }
      if (CJK_CHAR_RE.test(ch)) {
        // 只有前一个字符也是中文或合法路径分隔符时，才视为中文 URL 路径（如 /wiki/微积分）
        // 避免把 "https://example.com/docs里写道" 中的中文正文吞入 URL
        const prev = text[i - 1];
        if (!CJK_CHAR_RE.test(prev) && !CJK_PATH_PREFIX_RE.test(prev)) {
          break;
        }
      }
      i++;
    }
  }

  // 3. 剥离末尾句末标点与未配对的右括号（保留维基百科式成对括号，如 Limit_(mathematics)）
  let end = i;
  while (end > startIndex) {
    const slice = text.slice(startIndex, end);
    const punctMatch = TRAILING_ASCII_PUNCT_RE.exec(slice);
    if (punctMatch) {
      end -= punctMatch[0].length;
      continue;
    }

    const last = slice[slice.length - 1];
    if (last === ')' || last === ']' || last === '}') {
      const open = last === ')' ? '(' : last === ']' ? '[' : '{';
      let opens = 0;
      let closes = 0;
      for (const c of slice) {
        if (c === open) opens++;
        else if (c === last) closes++;
      }
      if (closes > opens) {
        end--;
        continue;
      }
    }
    break;
  }

  // 二次确认剥离后仍包含有效 host
  const finalText = text.slice(startIndex, end);
  if (hasScheme && !/^https?:\/\/[^/?#]+/i.test(finalText)) return -1;
  if (!hasScheme && !/^www\.[^/?#.]+\.[^/?#]+/i.test(finalText)) return -1;

  return end;
}

/**
 * 将一段纯文本切分为 text 与 link 节点数组。
 */
function splitTextWithUrls(text) {
  const nodes = [];
  let cursor = 0;
  BARE_URL_START_RE.lastIndex = 0;

  let match;
  while ((match = BARE_URL_START_RE.exec(text)) !== null) {
    const start = match.index;
    if (start < cursor) continue;

    const hasScheme = /^https?:\/\//i.test(match[0]);
    const end = scanBareUrlEnd(text, start, hasScheme);
    if (end <= start) {
      BARE_URL_START_RE.lastIndex = start + match[0].length;
      continue;
    }

    if (start > cursor) {
      nodes.push({ type: 'text', value: text.slice(cursor, start) });
    }

    const rawUrl = text.slice(start, end);
    nodes.push({
      type: 'link',
      title: null,
      url: normalizeExternalUrl(rawUrl),
      data: { hProperties: { className: ['bare-url'] } },
      children: [{ type: 'text', value: rawUrl }],
    });

    cursor = end;
    BARE_URL_START_RE.lastIndex = end;
  }

  if (nodes.length === 0) return null;
  if (cursor < text.length) {
    nodes.push({ type: 'text', value: text.slice(cursor) });
  }
  return nodes;
}

/**
 * 判断 mdast link 节点是否为 GFM 自动识别的裸链接（而非显式 [text](url) 或 <url>）。
 */
function isGfmBareAutolink(node) {
  if (
    node.type !== 'link' ||
    node.title != null ||
    !Array.isArray(node.children) ||
    node.children.length !== 1 ||
    node.children[0].type !== 'text'
  ) {
    return false;
  }

  const label = node.children[0].value;
  if (!/^(?:https?:\/\/|www\.)/i.test(label)) return false;

  // 若保留了源码位置信息，CommonMark <url> 会多出 2 个尖括号，显式 [label](url) 会更长
  if (
    node.position?.start?.offset != null &&
    node.position?.end?.offset != null
  ) {
    const rawLen = node.position.end.offset - node.position.start.offset;
    return rawLen === label.length;
  }

  // 无位置信息时的兜底判断
  try {
    const decoded = decodeURI(node.url);
    return (
      decoded === label ||
      decoded.replace(/^https?:\/\//i, '') ===
        label.replace(/^https?:\/\//i, '')
    );
  } catch {
    return node.url === label;
  }
}

/**
 * 规范化站内路径（支持 .md 相对链接转发布路由、统一小写和尾斜杠，保留 query 和 hash）。
 */
function normalizeInternalLink(rawUrl, filePath) {
  if (
    !rawUrl ||
    rawUrl.startsWith('#') ||
    rawUrl.startsWith('?') ||
    /^[a-z][a-z0-9+.-]*:/i.test(rawUrl) ||
    rawUrl.startsWith('//')
  ) {
    return rawUrl;
  }

  const hashIdx = rawUrl.indexOf('#');
  const hash = hashIdx >= 0 ? rawUrl.slice(hashIdx) : '';
  const beforeHash = hashIdx >= 0 ? rawUrl.slice(0, hashIdx) : rawUrl;
  const queryIdx = beforeHash.indexOf('?');
  const query = queryIdx >= 0 ? beforeHash.slice(queryIdx) : '';
  let pathname = queryIdx >= 0 ? beforeHash.slice(0, queryIdx) : beforeHash;

  if (!pathname) return rawUrl;
  if (ASSET_EXT_RE.test(pathname)) return rawUrl;

  // 处理相对 .md 链接（如 ./from-ghosts-to-reals.md 或 index.md）
  if (!pathname.startsWith('/')) {
    if (!/\.md$/i.test(pathname) || !filePath) return rawUrl;
    const topicsRoot = path.resolve(process.cwd(), 'topics');
    const resolved = path.resolve(path.dirname(filePath), pathname);
    const rel = path.relative(topicsRoot, resolved);
    if (rel.startsWith('..') || path.isAbsolute(rel)) return rawUrl;
    pathname = '/' + rel.split(path.sep).join('/');
  }

  // 去掉 .md 后缀与末尾 /index
  pathname = pathname.replace(/\.md$/i, '');
  pathname = pathname.replace(/(?:^|\/)index$/i, '/');

  // 对路径各段做 NFC + ASCII 小写规范化（先解码避免把 %E4 转小写后再双编码）
  const segments = pathname
    .split('/')
    .filter(Boolean)
    .map((seg) => {
      try {
        return decodeURIComponent(seg).normalize('NFC').toLowerCase();
      } catch {
        return seg.normalize('NFC').toLowerCase();
      }
    });

  const canonicalPath = segments.length ? `/${segments.join('/')}/` : '/';
  return `${canonicalPath}${query}${hash}`;
}

/**
 * Remark 插件：将代码块语言标识统一转为小写（使 ```Mermaid、```Python、```TypeScript 等大小写无关）。
 */
export function remarkNormalizeCodeLang() {
  return function transform(tree) {
    const walk = (node) => {
      if (node.type === 'code' && typeof node.lang === 'string') {
        node.lang = node.lang.trim().toLowerCase();
      }
      if (Array.isArray(node.children)) {
        for (const child of node.children) walk(child);
      }
    };
    walk(tree);
  };
}

/**
 * Remark 插件：优化中文场景下的裸 URL 识别、防吞中文标点/正文、协议主机名小写规范化与站内链接规范化。
 */
export function remarkChineseUrls(options = {}) {
  const siteHost = (options.siteHost ?? '').toLowerCase();

  function normalizeSameSiteAbsoluteUrl(url) {
    if (!siteHost) return url;
    try {
      const parsed = new URL(url);
      if (parsed.host.toLowerCase() !== siteHost) return url;
      const normalizedPath = normalizeInternalLink(
        `${parsed.pathname}${parsed.search}${parsed.hash}`,
        null,
      );
      if (normalizedPath.startsWith('/')) {
        return `${parsed.protocol}//${parsed.host.toLowerCase()}${normalizedPath}`;
      }
      return url;
    } catch {
      return url;
    }
  }

  return function transform(tree, file) {
    const filePath = file?.path || file?.history?.[0];

    const walk = (node) => {
      if (!Array.isArray(node.children)) return;

      const nextChildren = [];
      for (const child of node.children) {
        // 跳过代码、公式与 HTML 节点
        if (
          child.type === 'code' ||
          child.type === 'inlineCode' ||
          child.type === 'math' ||
          child.type === 'inlineMath' ||
          child.type === 'html'
        ) {
          nextChildren.push(child);
          continue;
        }

        // 1. 修复被 GFM 吞掉中文标点/正文的裸链接，并重新切分溢出的文本
        if (isGfmBareAutolink(child)) {
          const rawText = child.children[0].value;
          const resplit = splitTextWithUrls(rawText);
          if (resplit) {
            for (const part of resplit) {
              if (part.type === 'link') {
                part.url = normalizeSameSiteAbsoluteUrl(part.url);
              }
            }
            nextChildren.push(...resplit);
            continue;
          }
        }

        // 2. 规范化显式链接的 URL（站外保路径大小写、站内规范路由）
        if (child.type === 'link' && typeof child.url === 'string') {
          if (/^(?:https?:\/\/|www\.)/i.test(child.url)) {
            child.url = normalizeSameSiteAbsoluteUrl(
              normalizeExternalUrl(child.url),
            );
            // 若显式写成了 [url](url) 或 <url>，也标记为 bare-url 以获得长链接折行样式
            if (
              child.children.length === 1 &&
              child.children[0].type === 'text' &&
              /^(?:https?:\/\/|www\.)/i.test(child.children[0].value.trim())
            ) {
              child.data ??= {};
              child.data.hProperties ??= {};
              const existing = child.data.hProperties.className ?? [];
              child.data.hProperties.className = Array.isArray(existing)
                ? [...new Set([...existing, 'bare-url'])]
                : [existing, 'bare-url'];
            }
          } else {
            child.url = normalizeInternalLink(child.url, filePath);
          }
          // 不再对 link 内部的 text 重复做裸 URL 识别
          nextChildren.push(child);
          continue;
        }

        // 3. 在普通文本中识别紧贴中文/全角标点而被 GFM 漏掉的裸 URL
        if (child.type === 'text' && typeof child.value === 'string') {
          const split = splitTextWithUrls(child.value);
          if (split) {
            for (const part of split) {
              if (part.type === 'link') {
                part.url = normalizeSameSiteAbsoluteUrl(part.url);
              }
            }
            nextChildren.push(...split);
            continue;
          }
          nextChildren.push(child);
          continue;
        }

        walk(child);
        nextChildren.push(child);
      }

      node.children = nextChildren;
    };

    walk(tree);
  };
}

/**
 * 生成对中文、英文、希腊字母友好的清晰标题锚点 ID：
 * - 统一 NFC 并把 ASCII 转为小写
 * - 把中英文标点与空白统一折叠为单个连字符，不再粘连文字或出现 `--`
 */
export function slugifyHeading(text) {
  const cleaned = text
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || 'section';
}

function escapeHtmlAttr(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

const PROP_TO_ATTR = {
  className: 'class',
  ariaHidden: 'aria-hidden',
  ariaLabel: 'aria-label',
  tabIndex: 'tabindex',
};

/**
 * 将小型 HAST 子树序列化为单行 HTML 字符串（用于让 Astro rehypeHeadingIds 跳过 katex-mathml 文本，
 * 随后再由 rehypeRaw 还原为完整 DOM，避免公式标题在目录中出现重复文字）。
 */
function serializeHastInline(node) {
  if (!node) return '';
  if (node.type === 'text') return escapeHtmlText(node.value ?? '');
  if (node.type === 'raw') return node.value ?? '';
  if (node.type !== 'element') return '';

  const attrs = [];
  for (const [key, val] of Object.entries(node.properties ?? {})) {
    if (val === undefined || val === null || val === false) continue;
    const attrName =
      PROP_TO_ATTR[key] ??
      key.replace(/[A-Z]/g, (ch) => `-${ch.toLowerCase()}`);
    if (val === true) {
      attrs.push(attrName);
    } else if (Array.isArray(val)) {
      attrs.push(`${attrName}="${escapeHtmlAttr(val.join(' '))}"`);
    } else {
      attrs.push(`${attrName}="${escapeHtmlAttr(val)}"`);
    }
  }

  const open = attrs.length
    ? `<${node.tagName} ${attrs.join(' ')}>`
    : `<${node.tagName}>`;
  const inner = (node.children ?? []).map(serializeHastInline).join('');
  return `${open}${inner}</${node.tagName}>`;
}

function hasClass(node, className) {
  const cls = node?.properties?.className;
  if (Array.isArray(cls)) return cls.includes(className);
  if (typeof cls === 'string') return cls.split(/\s+/).includes(className);
  return false;
}

function extractVisibleHeadingText(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  if (node.type !== 'element') return '';
  // 跳过 KaTeX 的屏幕阅读器副本与锚点链接，只取视觉文本
  if (hasClass(node, 'katex-mathml') || hasClass(node, 'heading-anchor')) {
    return '';
  }
  return (node.children ?? []).map(extractVisibleHeadingText).join('');
}

function convertKatexMathmlToRaw(node) {
  if (!Array.isArray(node.children)) return;
  for (let i = 0; i < node.children.length; i++) {
    const child = node.children[i];
    if (child.type === 'element' && hasClass(child, 'katex-mathml')) {
      node.children[i] = {
        type: 'raw',
        value: serializeHastInline(child),
      };
    } else {
      convertKatexMathmlToRaw(child);
    }
  }
}

function isImageOnlyLink(node) {
  const meaningful = (node.children ?? []).filter(
    (child) => !(child.type === 'text' && !child.value.trim()),
  );
  return (
    meaningful.length === 1 &&
    meaningful[0].type === 'element' &&
    meaningful[0].tagName === 'img'
  );
}

/**
 * Rehype 插件：
 * - 中文友好标题 slug + 标题公式 TOC 净化 + 标题锚点链接（h2-h4）
 * - 表格外包 .table-wrap 横向滚动容器
 * - 站外链接安全属性与外链标记
 * - 图片懒加载
 */
export function rehypeMarkdownEnhancements(options = {}) {
  const siteHost = (options.siteHost ?? '').toLowerCase();

  return function transform(tree) {
    const slugCounts = new Map();

    const walk = (node) => {
      if (!Array.isArray(node.children)) return;

      for (let i = 0; i < node.children.length; i++) {
        const child = node.children[i];
        if (child.type !== 'element') continue;

        const tag = child.tagName;

        // 1. 标题：生成清晰中文 ID、净化标题内 KaTeX TOC 文本、添加锚点图标
        if (/^h[1-6]$/.test(tag)) {
          child.properties ??= {};
          // 脚注区标题去掉默认 sr-only 并跳过锚点图标
          if (child.properties.id === 'footnote-label') {
            if (Array.isArray(child.properties.className)) {
              child.properties.className = child.properties.className.filter(
                (cls) => cls !== 'sr-only',
              );
            }
            continue;
          }

          const depth = Number(tag[1]);
          const visibleText = extractVisibleHeadingText(child).trim();
          const baseSlug = slugifyHeading(visibleText);
          const count = slugCounts.get(baseSlug) ?? 0;
          slugCounts.set(baseSlug, count + 1);
          const finalSlug = count === 0 ? baseSlug : `${baseSlug}-${count + 1}`;

          if (typeof child.properties.id !== 'string' || !child.properties.id) {
            child.properties.id = finalSlug;
          }

          // 若标题内含 KaTeX，将 katex-mathml 暂转为单行 raw 节点，避免目录重复拼接 LaTeX 源码
          convertKatexMathmlToRaw(child);

          if (depth >= 2 && depth <= 4) {
            child.children.push({
              type: 'element',
              tagName: 'a',
              properties: {
                className: ['heading-anchor'],
                href: `#${child.properties.id}`,
                ariaLabel: `链接到「${visibleText || child.properties.id}」`,
                title: '复制本节链接',
              },
              children: [
                {
                  type: 'element',
                  tagName: 'svg',
                  properties: {
                    viewBox: '0 0 16 16',
                    width: '15',
                    height: '15',
                    fill: 'none',
                    stroke: 'currentColor',
                    strokeWidth: '1.6',
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                    ariaHidden: 'true',
                  },
                  children: [
                    {
                      type: 'element',
                      tagName: 'path',
                      properties: {
                        d: 'M6.5 9.5a3.2 3.2 0 0 0 4.5 0l2-2a3.2 3.2 0 0 0-4.5-4.5l-1 1',
                      },
                      children: [],
                    },
                    {
                      type: 'element',
                      tagName: 'path',
                      properties: {
                        d: 'M9.5 6.5a3.2 3.2 0 0 0-4.5 0l-2 2a3.2 3.2 0 0 0 4.5 4.5l1-1',
                      },
                      children: [],
                    },
                  ],
                },
              ],
            });
          }
          continue;
        }

        // 2. 表格：外层包裹滚动容器，让内部保持真实 table 布局
        if (tag === 'table') {
          walk(child);
          node.children[i] = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['table-wrap'] },
            children: [child],
          };
          continue;
        }

        // 3. 链接：区分站外链接，添加 target/rel 与 data-external
        if (tag === 'a' && typeof child.properties?.href === 'string') {
          const href = child.properties.href;
          if (/^https?:\/\//i.test(href)) {
            let isExternal = true;
            try {
              const parsed = new URL(href);
              if (siteHost && parsed.host.toLowerCase() === siteHost) {
                isExternal = false;
              }
            } catch {
              isExternal = true;
            }
            if (isExternal) {
              child.properties.target = '_blank';
              child.properties.rel = 'noopener noreferrer';
              if (!isImageOnlyLink(child)) {
                child.properties.dataExternal = 'true';
              }
            }
          }
        }

        // 4. 图片：默认启用懒加载与异步解码
        if (tag === 'img') {
          child.properties ??= {};
          child.properties.loading ??= 'lazy';
          child.properties.decoding ??= 'async';
        }

        walk(child);
      }
    };

    walk(tree);
  };
}
