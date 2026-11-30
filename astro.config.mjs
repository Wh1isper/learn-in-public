import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkCjkFriendly from 'remark-cjk-friendly';
import remarkCjkFriendlyGfmStrikethrough from 'remark-cjk-friendly-gfm-strikethrough';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import {
  remarkChineseUrls,
  remarkNormalizeCodeLang,
  rehypeMarkdownEnhancements,
} from './src/lib/markdown.mjs';

const SITE_URL = 'https://learn.wh1isper.top';
const SITE_HOST = new URL(SITE_URL).host;

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    syntaxHighlight: {
      type: 'shiki',
      excludeLangs: ['mermaid'],
    },
    shikiConfig: {
      theme: 'github-light',
    },
    processor: unified({
      smartypants: false,
      remarkPlugins: [
        remarkCjkFriendly,
        remarkCjkFriendlyGfmStrikethrough,
        remarkMath,
        remarkNormalizeCodeLang,
        [remarkChineseUrls, { siteHost: SITE_HOST }],
      ],
      rehypePlugins: [
        [
          rehypeKatex,
          {
            strict: (errorCode) =>
              errorCode === 'unicodeTextInMathMode' ? 'ignore' : 'warn',
          },
        ],
        [rehypeMarkdownEnhancements, { siteHost: SITE_HOST }],
      ],
      remarkRehype: {
        footnoteLabel: '脚注',
        footnoteLabelTagName: 'h2',
        footnoteBackLabel: '返回正文',
        footnoteBackContent: '↩',
      },
    }),
  },
});
