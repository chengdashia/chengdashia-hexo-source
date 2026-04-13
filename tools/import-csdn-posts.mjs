import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import process from 'node:process';

import * as cheerio from 'cheerio';

const USER_AGENT = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0 Safari/537.36';
const BLOG_BASE = 'https://blog.csdn.net/m0_49683806';

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

function normalizeTitle(value) {
  return String(value || '').replace(/\s+/g, '').trim().toLowerCase();
}

function yamlScalar(value) {
  if (!value) return "''";
  if (/[:#\-\[\]{}&,*!|>'"%@`]/.test(value)) return JSON.stringify(value);
  return value;
}

function yamlList(name, values) {
  if (!values.length) return `${name}: []`;
  return `${name}:\n${values.map((value) => `- ${yamlScalar(value)}`).join('\n')}`;
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function toMarkdown(html) {
  return execFileSync('pandoc', ['--from', 'html', '--to', 'gfm', '--wrap=none'], {
    input: html,
    encoding: 'utf8',
  }).replace(/\n{3,}/g, '\n\n').trim();
}

export function collectArticleUrls(html) {
  const urls = [];
  const pattern = /(?:https?:)?\/\/blog\.csdn\.net\/m0_49683806\/article\/details\/\d+/g;
  for (const match of html.matchAll(pattern)) {
    const url = match[0].startsWith('//') ? `https:${match[0]}` : match[0];
    urls.push(url);
  }
  return uniq(urls).sort();
}

export function slugifyTitle(title) {
  const slug = String(title || '')
    .trim()
    .replace(/[（）()]/g, '-')
    .replace(/[+&/\\|:：*?"'<>[\]{}，,。.!！?？、\s]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return slug || 'untitled';
}

function parseJsonLd($) {
  for (const node of $('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse($(node).contents().text().trim());
      if (data?.headline || data?.datePublished) return data;
    } catch {
      // Some pages include non-article JSON-LD; ignore those.
    }
  }
  return {};
}

function extractDate($, jsonLd, html) {
  const dataTime = $('.blog-postTime').first().attr('data-time');
  if (dataTime) return dataTime.trim();
  const postTime = html.match(/var\s+postTime\s*=\s*"([^"]+)"/)?.[1];
  if (postTime) return postTime;
  if (jsonLd.datePublished) return String(jsonLd.datePublished).replace('T', ' ').replace(/\+08:00$/, '');
  return new Date().toISOString().slice(0, 19).replace('T', ' ');
}

function extractTitle($, jsonLd, html) {
  return $('.title-article').first().text().trim()
    || $('#articleContentId').first().text().trim()
    || jsonLd.headline
    || html.match(/var\s+articleTitle\s*=\s*"([^"]+)"/)?.[1]
    || '';
}

function cleanArticleHtml($) {
  const content = $('#content_views').clone();
  content.find('svg, script, style, .toc, .hide-preCode-box, .pre-numbering, a[name]').remove();
  content.find('img').each((_, node) => {
    const image = $(node);
    const src = image.attr('src') || image.attr('data-src') || image.attr('data-original');
    if (src) image.attr('src', src);
    const alt = image.attr('alt') || image.attr('title') || '';
    image.attr('alt', alt);
    image.removeAttr('title').removeAttr('data-src').removeAttr('data-original');
  });
  content.find('pre code').each((_, node) => {
    const code = $(node);
    const language = (code.attr('class') || '').match(/language-([^\s]+)/)?.[1] || '';
    const text = code.text();
    code.parent().replaceWith(`<pre${language ? ` class="${language}"` : ''}><code>${escapeHtml(text)}</code></pre>`);
  });
  return content.html() || '';
}

function buildFrontMatter(post) {
  return [
    '---',
    `title: ${yamlScalar(post.title)}`,
    `date: ${post.date}`,
    yamlList('categories', post.categories),
    yamlList('tags', post.tags),
    `csdn: ${post.url}`,
    '---',
  ].join('\n');
}

export async function extractCsdnPost(html, url) {
  if (/Security Verification|请进行安全验证/.test(html)) {
    throw new Error(`CSDN security verification page returned for ${url}`);
  }

  const $ = cheerio.load(html, { decodeEntities: false });
  const jsonLd = parseJsonLd($);
  const title = extractTitle($, jsonLd, html);
  if (!title) throw new Error(`Unable to extract title from ${url}`);

  const date = extractDate($, jsonLd, html);
  const tags = uniq($('.article-tag .tag-link-new').map((_, node) => $(node).text().trim().replace(/^#/, '')).get());
  const categories = uniq($('.column-group .tit, #blogColumnPayAdvert .tit, a.item-target[title]')
    .map((_, node) => ($(node).attr('title') || $(node).text()).trim())
    .get()
    .filter((value) => !/专栏收录该内容|订阅专栏/.test(value)));
  const body = toMarkdown(cleanArticleHtml($));
  const id = url.match(/\/details\/(\d+)/)?.[1] || '';
  const post = {
    id,
    url,
    title,
    date,
    categories,
    tags,
    slug: slugifyTitle(title),
    body,
  };

  return {
    ...post,
    markdown: `${buildFrontMatter(post)}\n\n${body}\n`,
  };
}

function parseFrontMatter(content) {
  const match = content.match(/^---\n([\s\S]*?)\n---/);
  return match?.[1] || '';
}

export function buildExistingPostIndex(posts) {
  const titles = new Set();
  const ids = new Set();
  for (const post of posts) {
    const frontMatter = parseFrontMatter(post.content);
    const title = frontMatter.match(/^title:\s*(.+)$/m)?.[1]?.trim().replace(/^["']|["']$/g, '');
    const id = frontMatter.match(/^csdn:\s*https:\/\/blog\.csdn\.net\/m0_49683806\/article\/details\/(\d+)/m)?.[1]
      || post.content.match(/https:\/\/blog\.csdn\.net\/m0_49683806\/article\/details\/(\d+)/)?.[1];
    if (title) titles.add(normalizeTitle(title));
    if (id) ids.add(id);
  }
  return { titles, ids };
}

export function isExistingPost(index, post) {
  return index.ids.has(post.id) || index.titles.has(normalizeTitle(post.title));
}

function readExistingPosts(postsDir) {
  if (!existsSync(postsDir)) return [];
  return readdirSync(postsDir)
    .filter((entry) => entry.endsWith('.md'))
    .map((entry) => ({
      file: join(postsDir, entry),
      content: readFileSync(join(postsDir, entry), 'utf8'),
    }));
}

async function fetchText(url) {
  return execFileSync('curl', [
    '-sL',
    '--compressed',
    '-A',
    USER_AGENT,
    '-H',
    'accept-language: zh-CN,zh;q=0.9,en;q=0.8',
    url,
  ], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
}

function categoryUrlsFromHome(html) {
  return uniq([...html.matchAll(/https:\/\/blog\.csdn\.net\/m0_49683806\/category_\d+\.html/g)].map((match) => match[0])).sort();
}

async function collectRemoteUrls() {
  const urls = new Set();
  const seedPages = [
    `${BLOG_BASE}?type=blog`,
    `${BLOG_BASE}/article/list/1`,
    `${BLOG_BASE}/article/list/2`,
  ];

  let homeHtml = '';
  for (const page of seedPages) {
    try {
      const html = await fetchText(page);
      if (page.includes('?type=blog')) homeHtml = html;
      collectArticleUrls(html).forEach((url) => urls.add(url));
    } catch (error) {
      console.warn(`Skipped seed page ${page}: ${error.message}`);
    }
  }

  for (const category of categoryUrlsFromHome(homeHtml)) {
    try {
      const html = await fetchText(category);
      collectArticleUrls(html).forEach((url) => urls.add(url));
    } catch (error) {
      console.warn(`Skipped category ${category}: ${error.message}`);
    }
  }

  return [...urls].sort();
}

function uniquePostPath(postsDir, slug) {
  let candidate = join(postsDir, `${slug}.md`);
  let suffix = 2;
  while (existsSync(candidate)) {
    candidate = join(postsDir, `${slug}-${suffix}.md`);
    suffix += 1;
  }
  return candidate;
}

async function main() {
  const args = process.argv.slice(2);
  const write = args.includes('--write');
  const hexoRoot = args.find((arg) => !arg.startsWith('--')) || process.cwd();
  const postsDir = join(hexoRoot, 'source', '_posts');
  const existing = buildExistingPostIndex(readExistingPosts(postsDir));
  const urls = await collectRemoteUrls();
  const imported = [];
  const skipped = [];
  const failed = [];

  mkdirSync(postsDir, { recursive: true });

  for (const url of urls) {
    try {
      const post = await extractCsdnPost(await fetchText(url), url);
      if (isExistingPost(existing, post)) {
        skipped.push(post.title);
        continue;
      }
      const file = uniquePostPath(postsDir, post.slug);
      imported.push({ ...post, file });
      if (write) {
        writeFileSync(file, post.markdown);
        existing.titles.add(normalizeTitle(post.title));
        existing.ids.add(post.id);
      }
    } catch (error) {
      failed.push({ url, error: error.message });
    }
  }

  console.log(`${write ? 'Imported' : 'Would import'} ${imported.length} posts into ${postsDir}`);
  console.log(`Skipped ${skipped.length} existing posts`);
  console.log(`Discovered ${urls.length} remote article URLs`);
  if (imported.length) {
    for (const post of imported) console.log(`+ ${basename(post.file)} <- ${post.title}`);
  }
  if (failed.length) {
    console.log(`Failed ${failed.length} posts`);
    for (const failure of failed) console.log(`! ${failure.url} ${failure.error}`);
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
