import { slugifyHeading } from './markdown.mjs';

const FENCE_OPEN_RE = /^ {0,3}(`{3,}|~{3,})([^\n]*)$/;
const HEADING_LINE_RE = /^ {0,3}(#{2,4})\s+(.+?)\s*#*\s*$/;

// 常见 LaTeX 数学符号到可读文本的轻量映射，避免搜索摘要中出现原始反斜杠指令
const LATEX_SYMBOLS = new Map([
  ['varepsilon', 'ε'],
  ['epsilon', 'ε'],
  ['delta', 'δ'],
  ['Delta', 'Δ'],
  ['alpha', 'α'],
  ['beta', 'β'],
  ['gamma', 'γ'],
  ['pi', 'π'],
  ['theta', 'θ'],
  ['lambda', 'λ'],
  ['sigma', 'σ'],
  ['omega', 'ω'],
  ['infty', '∞'],
  ['neq', '≠'],
  ['ne', '≠'],
  ['le', '≤'],
  ['leq', '≤'],
  ['ge', '≥'],
  ['geq', '≥'],
  ['approx', '≈'],
  ['equiv', '≡'],
  ['times', '×'],
  ['cdot', '·'],
  ['pm', '±'],
  ['to', '→'],
  ['rightarrow', '→'],
  ['implies', '⇒'],
  ['iff', '⇔'],
  ['forall', '∀'],
  ['exists', '∃'],
  ['in', '∈'],
  ['notin', '∉'],
  ['subset', '⊂'],
  ['subseteq', '⊆'],
  ['cup', '∪'],
  ['cap', '∩'],
  ['emptyset', '∅'],
  ['lim', 'lim'],
  ['sin', 'sin'],
  ['cos', 'cos'],
  ['tan', 'tan'],
  ['log', 'log'],
  ['ln', 'ln'],
  ['min', 'min'],
  ['max', 'max'],
  ['sup', 'sup'],
  ['inf', 'inf'],
]);

/**
 * 将 LaTeX 片段清洗为可读纯文本，保留中文说明、英文函数名与常见数学符号。
 */
function cleanLatex(raw) {
  let out = raw;
  // \mathbb{R} -> R, \text{且} -> 且, \mathrm{d} -> d
  out = out.replace(
    /\\(?:mathbb|mathbf|mathrm|mathit|mathcal|text|textbf|textit|operatorname)\s*\{([^{}]*)\}/g,
    ' $1 ',
  );
  // \dfrac{a}{b} 或 \frac{a}{b} -> a/b，\sqrt{2} -> √2
  out = out.replace(/\\d?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' $1/$2 ');
  out = out.replace(/\\sqrt\s*\{([^{}]*)\}/g, ' √$1 ');
  // 去掉尺寸修饰与间距命令
  out = out.replace(/\\(?:left|right|bigl|bigr|Bigl|Bigr|big|Big|!|,|;|quad|qquad)\b/g, ' ');
  out = out.replace(/\\[!,:; ]/g, ' ');
  // 映射常见命令，其余命令剥离反斜杠保留可读词根或空格
  out = out.replace(/\\([A-Za-z]+)/g, (_, cmd) => {
    const mapped = LATEX_SYMBOLS.get(cmd);
    return mapped ? ` ${mapped} ` : ' ';
  });
  out = out.replace(/[{}^_]/g, ' ');
  return out;
}

/**
 * 从 Mermaid 源码中抽取节点与连线里的可读标签，忽略样式与布局声明。
 */
export function extractMermaidText(source) {
  const labels = [];
  const seen = new Set();

  const pushLabel = (raw) => {
    const cleaned = raw
      .replace(/\\n|<br\s*\/?>/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleaned || seen.has(cleaned)) return;
    seen.add(cleaned);
    labels.push(cleaned);
  };

  for (const rawLine of source.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (
      !line ||
      line.startsWith('%%') ||
      /^(?:flowchart|graph|sequenceDiagram|stateDiagram|classDiagram|erDiagram|mindmap|style|classDef|class|linkStyle|click|end)\b/i.test(
        line,
      )
    ) {
      continue;
    }

    // 1. 双引号标签（如 A["1734 贝克莱危机\n无穷小"]）
    for (const match of line.matchAll(/"([^"]+)"/g)) {
      pushLabel(match[1]);
    }
    // 2. 连线标签（如 -.待继续探索.-> 或 -->|说明|）
    for (const match of line.matchAll(/\|([^|]+)\|/g)) {
      pushLabel(match[1]);
    }
    for (const match of line.matchAll(/-\.([^.][^-\n]*?)\.->/g)) {
      pushLabel(match[1]);
    }
    // 3. 非引号方括号/圆括号/花括号标签
    const strippedQuotes = line.replace(/"[^"]*"/g, '');
    for (const match of strippedQuotes.matchAll(
      /(?:\[([^\[\]"]+)\]|(?<=[A-Za-z0-9_])\(([^()"]+)\)|\{([^{}"]+)\})/g,
    )) {
      const text = match[1] ?? match[2] ?? match[3];
      if (text && !/^[A-Za-z0-9_]+$/.test(text.trim())) {
        pushLabel(text);
      }
    }
  }

  return labels.join(' · ');
}

/**
 * 将 Markdown 正文清洗为适合检索与高亮摘要的纯文本。
 */
export function cleanMarkdownText(markdown) {
  let text = markdown;

  // 1. 先去 HTML 注释，再清洗块级与行内 LaTeX 公式（在 HTML 标签清理前执行，避免 < ... > 不等式被误判）
  text = text.replace(/<!--[\s\S]*?-->/g, ' ');
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, expr) => ` ${cleanLatex(expr)} `);
  text = text.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, expr) => ` ${cleanLatex(expr)} `);

  // 2. 仅清理合法 HTML 标签（必须以字母或 / 开头，避免误删数学不等式中的 < 和 >）
  text = text.replace(/<\/?[a-zA-Z][a-zA-Z0-9-]*(?:\s[^<>]*)?\/?>/g, ' ');

  // 3. 图片保留 alt，链接保留可见文本
  text = text.replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ');
  text = text.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1');
  // 去掉引用式链接定义与脚注定义前缀
  text = text.replace(/^\s*\[[^\]]+\]:\s+\S+.*$/gm, ' ');
  text = text.replace(/\[\^[^\]]+\]/g, '');

  // 4. 行内代码保留内容，剥离反引号
  text = text.replace(/`+([^`\n]+)`+/g, '$1');

  // 5. 仅对真正的 Markdown 表格行去分隔符，保留普通段落中的绝对值 |h|
  text = text
    .split(/\r?\n/)
    .map((line) => {
      if (/^\s*\|?(?:\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line)) {
        return ' ';
      }
      if (/^\s*\|.*\|\s*$/.test(line)) {
        return line
          .replace(/^\s*\|+|\|+\s*$/g, ' ')
          .replace(/\s*\|\s*/g, ' · ');
      }
      return line;
    })
    .join('\n');

  // 6. 去掉水平分割线、引用符、无序/有序列表前缀、强调符号
  text = text.replace(/^\s*(?:[-*_]\s*){3,}$/gm, ' ');
  text = text.replace(/^\s*>\s?/gm, '');
  text = text.replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, '');
  text = text.replace(/(\*\*|__|~~)/g, '');
  text = text.replace(/(?<!\w)[*_]([^*_\n]+)[*_](?!\w)/g, '$1');

  // 7. 折叠空白
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * 将单篇 Markdown 拆解为导言段 + 章节列表，同时抽取 Mermaid 导图标签，
 * 并与 Astro 渲染出的 headings 精确对齐 slug 与可见标题。
 */
export function extractPageSections(body, renderedHeadings = []) {
  const lines = (body ?? '').split(/\r?\n/);
  const sections = [];

  let current = {
    depth: 0,
    rawTitle: '',
    lines: [],
    mermaidBlocks: [],
  };

  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;
  let fenceLang = '';
  let fenceLines = [];

  const flushSection = () => {
    sections.push(current);
  };

  for (const line of lines) {
    if (!inFence) {
      const openMatch = FENCE_OPEN_RE.exec(line);
      if (openMatch) {
        inFence = true;
        fenceChar = openMatch[1][0];
        fenceLen = openMatch[1].length;
        fenceLang = openMatch[2].trim().split(/\s+/)[0]?.toLowerCase() ?? '';
        fenceLines = [];
        continue;
      }

      const headingMatch = HEADING_LINE_RE.exec(line);
      if (headingMatch) {
        flushSection();
        current = {
          depth: headingMatch[1].length,
          rawTitle: headingMatch[2].trim(),
          lines: [],
          mermaidBlocks: [],
        };
        continue;
      }

      current.lines.push(line);
    } else {
      const closeRe = new RegExp(`^ {0,3}${fenceChar}{${fenceLen},}\\s*$`);
      if (closeRe.test(line)) {
        if (fenceLang === 'mermaid') {
          current.mermaidBlocks.push(fenceLines.join('\n'));
        } else {
          // 非导图代码块保留少量可读内容，避免大段代码稀释正文检索权重
          const codeText = fenceLines.join(' ').replace(/\s+/g, ' ').trim();
          if (codeText) {
            current.lines.push(codeText.slice(0, 400));
          }
        }
        inFence = false;
        fenceChar = '';
        fenceLen = 0;
        fenceLang = '';
        fenceLines = [];
      } else {
        fenceLines.push(line);
      }
    }
  }
  flushSection();

  // 使用 Astro 渲染阶段产出的权威 headings（跳过 footnote-label）对齐 slug 与干净标题
  const validHeadings = renderedHeadings.filter(
    (h) => h.depth >= 2 && h.depth <= 4 && h.slug !== 'footnote-label',
  );
  const slugCounts = new Map();
  let headingCursor = 0;

  const intro = sections[0];
  const introText = cleanMarkdownText(intro.lines.join('\n'));
  const introDiagram = intro.mermaidBlocks
    .map(extractMermaidText)
    .filter(Boolean)
    .join(' · ');

  const normalizedSections = [];
  for (const sec of sections.slice(1)) {
    const cleanFallbackTitle = cleanMarkdownText(sec.rawTitle);
    const matchedHeading =
      validHeadings[headingCursor] &&
      validHeadings[headingCursor].depth === sec.depth
        ? validHeadings[headingCursor++]
        : null;

    let slug;
    let title;
    if (matchedHeading) {
      slug = matchedHeading.slug;
      title = matchedHeading.text.trim() || cleanFallbackTitle;
    } else {
      title = cleanFallbackTitle;
      const baseSlug = slugifyHeading(title);
      const count = slugCounts.get(baseSlug) ?? 0;
      slugCounts.set(baseSlug, count + 1);
      slug = count === 0 ? baseSlug : `${baseSlug}-${count + 1}`;
    }

    const text = cleanMarkdownText(sec.lines.join('\n'));
    const diagram = sec.mermaidBlocks
      .map(extractMermaidText)
      .filter(Boolean)
      .join(' · ');

    if (!title && !text && !diagram) continue;

    normalizedSections.push({
      depth: sec.depth,
      title,
      slug,
      text,
      diagram,
    });
  }

  return {
    introText,
    introDiagram,
    sections: normalizedSections,
  };
}
