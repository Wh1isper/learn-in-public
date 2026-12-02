const CJK_ONLY_RE =
  /^[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]{3,}$/;

const BREAK_CHAR_RE = /[\s，。！？；：、,.!?;:（）()【】「」·—]/;

/**
 * 归一化文本用于大小写、全半角不敏感检索。
 */
export function normalizeForSearch(text) {
  return String(text ?? '')
    .normalize('NFKC')
    .toLowerCase();
}

/**
 * 构建归一化字符串与原字符串字符下标的精确映射，避免 NFKC 改变长度时高亮错位。
 */
function buildNormalizedMap(original) {
  let norm = '';
  const starts = [];
  const ends = [];

  for (let i = 0; i < original.length; ) {
    const code = original.codePointAt(i);
    const charLen = code > 0xffff ? 2 : 1;
    const ch = original.slice(i, i + charLen);
    const folded = ch.normalize('NFKC').toLowerCase();
    for (let j = 0; j < folded.length; j++) {
      norm += folded[j];
      starts.push(i);
      ends.push(i + charLen);
    }
    i += charLen;
  }

  return { norm, starts, ends };
}

/**
 * 合并重叠或相邻的高亮区间。
 */
function mergeRanges(ranges) {
  if (ranges.length <= 1) return ranges;
  const sorted = [...ranges].sort((a, b) => a.start - b.start || a.end - b.end);
  const merged = [sorted[0]];
  for (let i = 1; i < sorted.length; i++) {
    const prev = merged[merged.length - 1];
    const curr = sorted[i];
    if (curr.start <= prev.end) {
      if (curr.end > prev.end) prev.end = curr.end;
    } else {
      merged.push({ ...curr });
    }
  }
  return merged;
}

/**
 * 提取纯汉字长词的二字切分（Bigram），用于中文轻微措辞差异时的容错匹配。
 */
function extractCjkBigrams(term) {
  if (!CJK_ONLY_RE.test(term)) return [];
  const bigrams = [];
  const seen = new Set();
  for (let i = 0; i < term.length - 1; i++) {
    const gram = term.slice(i, i + 2);
    if (!seen.has(gram)) {
      seen.add(gram);
      bigrams.push(gram);
    }
  }
  return bigrams;
}

/**
 * 在原文本中查找所有关键词的精确高亮区间（支持大小写/全半角归一与中文 bigram 兜底）。
 */
export function findHighlightRanges(original, tokens) {
  if (!original || !tokens.length) return [];
  const { norm, starts, ends } = buildNormalizedMap(original);
  const ranges = [];

  for (const token of tokens) {
    if (!token) continue;
    let foundExact = false;
    let from = 0;
    while (from < norm.length) {
      const idx = norm.indexOf(token, from);
      if (idx < 0) break;
      foundExact = true;
      ranges.push({
        start: starts[idx],
        end: ends[idx + token.length - 1],
      });
      from = idx + token.length;
    }

    if (!foundExact) {
      for (const gram of extractCjkBigrams(token)) {
        let gFrom = 0;
        while (gFrom < norm.length) {
          const idx = norm.indexOf(gram, gFrom);
          if (idx < 0) break;
          ranges.push({
            start: starts[idx],
            end: ends[idx + gram.length - 1],
          });
          gFrom = idx + gram.length;
        }
      }
    }
  }

  return mergeRanges(ranges);
}

/**
 * 从长文本中以首个命中位置为中心截取可读摘要，并返回相对摘要的高亮区间。
 */
export function buildSnippet(original, tokens, maxLength = 128) {
  const clean = String(original ?? '').trim();
  if (!clean) return { text: '', ranges: [] };

  const allRanges = findHighlightRanges(clean, tokens);
  if (clean.length <= maxLength) {
    return { text: clean, ranges: allRanges };
  }

  const anchor = allRanges.length ? allRanges[0].start : 0;
  let start = Math.max(0, anchor - 36);
  let end = Math.min(clean.length, start + maxLength);

  if (end - start < maxLength && start > 0) {
    start = Math.max(0, end - maxLength);
  }

  // 尽量往就近标点或空白处对齐边界，避免截断单词
  if (start > 0) {
    const searchEnd = Math.min(start + 14, anchor);
    for (let i = start; i < searchEnd; i++) {
      if (BREAK_CHAR_RE.test(clean[i])) {
        start = i + 1;
        break;
      }
    }
  }
  if (end < clean.length) {
    const searchStart = Math.max(end - 14, allRanges[0]?.end ?? start);
    for (let i = end; i > searchStart; i--) {
      if (BREAK_CHAR_RE.test(clean[i])) {
        end = i;
        break;
      }
    }
  }

  const prefix = start > 0 ? '…' : '';
  const suffix = end < clean.length ? '…' : '';
  const slice = clean.slice(start, end).trim();
  const trimShift = clean.slice(start, end).length - clean.slice(start, end).trimStart().length;
  const effectiveStart = start + trimShift;
  const effectiveEnd = effectiveStart + slice.length;

  const shiftedRanges = [];
  for (const r of allRanges) {
    if (r.end <= effectiveStart || r.start >= effectiveEnd) continue;
    shiftedRanges.push({
      start: Math.max(r.start, effectiveStart) - effectiveStart + prefix.length,
      end: Math.min(r.end, effectiveEnd) - effectiveStart + prefix.length,
    });
  }

  return {
    text: `${prefix}${slice}${suffix}`,
    ranges: shiftedRanges,
  };
}

/**
 * 预计算索引条目的归一化字段，避免每次按键重复 normalize。
 */
export function prepareIndex(rawIndex) {
  const items = (rawIndex?.items ?? []).map((item) => {
    const primaryTitle =
      item.kind === 'section' ? item.sectionTitle ?? '' : item.pageTitle ?? '';
    const titleNorm = normalizeForSearch(primaryTitle);
    const topicTitleNorm = normalizeForSearch(item.topicTitle);
    const pageTitleNorm = normalizeForSearch(item.pageTitle);
    const topicIdNorm = normalizeForSearch(item.topicId);
    const descNorm = normalizeForSearch(item.description);
    const textNorm = normalizeForSearch(item.text);
    const diagramNorm = normalizeForSearch(item.diagram);
    const combinedNorm = `${titleNorm} ${topicTitleNorm} ${pageTitleNorm} ${topicIdNorm} ${descNorm} ${textNorm} ${diagramNorm}`;

    return {
      ...item,
      primaryTitle,
      _norm: {
        title: titleNorm,
        topicTitle: topicTitleNorm,
        pageTitle: pageTitleNorm,
        topicId: topicIdNorm,
        desc: descNorm,
        text: textNorm,
        diagram: diagramNorm,
        combined: combinedNorm,
      },
    };
  });

  return {
    topics: rawIndex?.topics ?? [],
    items,
  };
}

function countOccurrences(haystack, needle, maxCount = 4) {
  if (!haystack || !needle) return 0;
  let count = 0;
  let from = 0;
  while (count < maxCount) {
    const idx = haystack.indexOf(needle, from);
    if (idx < 0) break;
    count++;
    from = idx + needle.length;
  }
  return count;
}

/**
 * 对预处理的索引执行全局或限定主题的中文/双语检索。
 */
export function searchIndex(prepared, rawQuery, options = {}) {
  const trimmed = String(rawQuery ?? '').trim();
  if (!trimmed) return [];

  const {
    scopeTopicId = null,
    currentTopicId = null,
    limit = 20,
    maxSectionsPerPage = 4,
  } = options;

  const fullPhrase = normalizeForSearch(trimmed).replace(/\s+/g, ' ');
  const terms = fullPhrase.split(' ').filter(Boolean).slice(0, 8);
  if (!terms.length) return [];

  const termPlans = terms.map((term) => ({
    term,
    bigrams: extractCjkBigrams(term),
  }));

  const scored = [];

  for (const item of prepared.items) {
    if (scopeTopicId && item.topicId !== scopeTopicId) continue;

    const n = item._norm;
    let totalScore = 0;
    let matchedAll = true;
    let matchedOwnContent = false;
    let hitDesc = false;
    let hitText = false;
    let hitDiagram = false;

    for (const plan of termPlans) {
      const { term, bigrams } = plan;
      let termScore = 0;
      let termOwnHit = false;

      // 1. 主标题命中（主题 > 手稿 > 小节）
      const titleIdx = n.title.indexOf(term);
      if (titleIdx >= 0) {
        const base =
          item.kind === 'topic' ? 120 : item.kind === 'page' ? 95 : 80;
        const prefixBonus = titleIdx === 0 ? 22 : 0;
        termScore += base + prefixBonus;
        termOwnHit = true;
      }

      // 2. 主题路径标识命中（例如输入 math 或 asperger 直接直达主题）
      if (item.kind === 'topic' && n.topicId.includes(term)) {
        termScore += n.topicId.startsWith(term) ? 105 : 85;
        termOwnHit = true;
      } else if (n.topicId.includes(term)) {
        termScore += 18;
      }

      // 3. 所属主题名或文章名作为上下文辅助命中（用于「数学 柯西」等跨层级多词组合）
      if (item.kind !== 'topic' && n.topicTitle.includes(term)) {
        termScore += 22;
      }
      if (item.kind === 'section' && n.pageTitle.includes(term)) {
        termScore += 24;
      }

      // 4. 摘要、正文与导图节点命中
      if (n.desc.includes(term)) {
        hitDesc = true;
        termScore += 42;
        termOwnHit = true;
      }
      const textHits = countOccurrences(n.text, term, 4);
      if (textHits > 0) {
        hitText = true;
        termScore += 24 + (textHits - 1) * 4;
        termOwnHit = true;
      }
      const diagramHits = countOccurrences(n.diagram, term, 3);
      if (diagramHits > 0) {
        hitDiagram = true;
        termScore += 24 + (diagramHits - 1) * 3;
        termOwnHit = true;
      }

      // 5. 若精确子串未命中且为 >=3 字纯中文词，尝试 Bigram 容错
      if (termScore === 0 && bigrams.length >= 2) {
        let hitGrams = 0;
        let gramInTitle = false;
        let gramInText = false;
        let gramInDiagram = false;
        let gramOwnHit = false;
        for (const gram of bigrams) {
          if (n.combined.includes(gram)) {
            hitGrams++;
            if (n.title.includes(gram)) {
              gramInTitle = true;
              gramOwnHit = true;
            }
            if (n.desc.includes(gram)) {
              gramOwnHit = true;
            }
            if (n.text.includes(gram)) {
              gramInText = true;
              gramOwnHit = true;
            }
            if (n.diagram.includes(gram)) {
              gramInDiagram = true;
              gramOwnHit = true;
            }
          }
        }
        const ratio = hitGrams / bigrams.length;
        if (hitGrams >= 2 && ratio >= 0.6) {
          termScore += Math.round((gramInTitle ? 36 : 16) * ratio);
          if (gramInText) hitText = true;
          if (gramInDiagram) hitDiagram = true;
          if (gramOwnHit) termOwnHit = true;
        }
      }

      if (termScore === 0) {
        matchedAll = false;
        break;
      }
      if (termOwnHit) {
        matchedOwnContent = true;
      }
      totalScore += termScore;
    }

    // 防止仅凭继承父级文章名/主题名就把无关小节捞进结果
    if (!matchedAll || !matchedOwnContent) continue;

    // 多词查询的完整短语连续命中额外加权
    if (terms.length > 1) {
      if (n.title.includes(fullPhrase)) totalScore += 45;
      else if (n.desc.includes(fullPhrase)) totalScore += 22;
      else if (n.text.includes(fullPhrase)) totalScore += 18;
      else if (n.diagram.includes(fullPhrase)) totalScore += 16;
    }

    // 当前所在主题极温和的平手偏置，不干扰相关性层级
    if (!scopeTopicId && currentTopicId && item.topicId === currentTopicId) {
      totalScore += 3;
    }

    scored.push({
      item,
      score: totalScore,
      hitDesc,
      hitText,
      hitDiagram,
    });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      a.item.href.localeCompare(b.item.href, 'zh-CN'),
  );

  // 控制单篇长文同时出现的小节数量，避免结果列表被同一篇文章刷屏
  const results = [];
  const sectionCountByPage = new Map();

  for (const entry of scored) {
    if (results.length >= limit) break;
    const { item, hitDesc, hitText, hitDiagram } = entry;

    if (item.kind === 'section') {
      const pageHref = item.href.split('#')[0];
      const count = sectionCountByPage.get(pageHref) ?? 0;
      if (count >= maxSectionsPerPage) continue;
      sectionCountByPage.set(pageHref, count + 1);
    }

    // 选择最具信息量的摘要来源
    let snippetSource = 'text';
    let snippetRaw = '';
    if (hitText && item.text) {
      snippetSource = 'text';
      snippetRaw = item.text;
    } else if (hitDiagram && item.diagram) {
      snippetSource = 'diagram';
      snippetRaw = item.diagram;
    } else if (hitDesc && item.description) {
      snippetSource = 'description';
      snippetRaw = item.description;
    } else if (item.description) {
      snippetSource = 'description';
      snippetRaw = item.description;
    } else if (item.text) {
      snippetSource = 'text';
      snippetRaw = item.text;
    } else if (item.diagram) {
      snippetSource = 'diagram';
      snippetRaw = item.diagram;
    }

    const titleRanges = findHighlightRanges(item.primaryTitle, terms);
    const snippet = buildSnippet(snippetRaw, terms, 128);

    results.push({
      kind: item.kind,
      topicId: item.topicId,
      topicTitle: item.topicTitle,
      pageTitle: item.pageTitle,
      sectionTitle: item.sectionTitle,
      primaryTitle: item.primaryTitle,
      titleRanges,
      href: item.href,
      snippetText: snippet.text,
      snippetRanges: snippet.ranges,
      snippetSource,
      score: entry.score,
    });
  }

  return results;
}
