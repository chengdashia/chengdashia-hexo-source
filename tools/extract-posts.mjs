import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import process from 'node:process';

import * as cheerio from 'cheerio';

function textList($, selector) {
  return [...new Set([...$(selector)]
    .map((node) => $(node).text().trim())
    .filter(Boolean))];
}

function yamlScalar(value) {
  if (!value) return "''";
  if (/[:#\-\[\]{}&,*!|>'\"%@`]/.test(value)) {
    return JSON.stringify(value);
  }
  return value;
}

function yamlList(name, values) {
  if (!values.length) return `${name}: []`;
  return `${name}:\n${values.map((value) => `- ${yamlScalar(value)}`).join('\n')}`;
}

function extractCover($) {
  const style = $('.post-cover').attr('style') || '';
  const match = style.match(/url\((['"]?)(.*?)\1\)/);
  return match?.[2] || '';
}

function cleanArticleHtml($) {
  const content = $('#articleContent').clone();
  content.find('a.headerlink').remove();
  content.find('pre code').each((_, node) => {
    const code = $(node);
    const language = (code.attr('class') || '').match(/language-([^\s]+)/)?.[1] || '';
    const text = code.text();
    code.parent().replaceWith(`<pre${language ? ` class="${language}"` : ''}><code>${escapeHtml(text)}</code></pre>`);
  });
  content.find('img').each((_, node) => {
    const image = $(node);
    const title = image.attr('title') || image.attr('alt') || '';
    if (title && !image.attr('alt')) image.attr('alt', title);
    image.removeAttr('title');
  });
  return content.html() || '';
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
  })
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function buildFrontMatter(post) {
  const lines = [
    '---',
    `title: ${yamlScalar(post.title)}`,
    `date: ${post.date}`,
    yamlList('categories', post.categories),
    yamlList('tags', post.tags),
  ];
  if (post.cover) lines.push(`cover: ${yamlScalar(post.cover)}`);
  lines.push('---');
  return lines.join('\n');
}

export async function extractPost(html, relativePath) {
  const $ = cheerio.load(html, { decodeEntities: false });
  const parts = relativePath.split('/');
  const slug = parts.length >= 2 ? parts.at(-2) : basename(relativePath, '.html');
  const title = $('.post-title').first().text().trim() || slug;
  const dateText = $('.post-date').first().text();
  const date = dateText.match(/\d{4}-\d{2}-\d{2}/)?.[0] || parts.slice(0, 3).join('-');
  const categories = textList($, '.post-cate .post-category');
  const tags = textList($, '.article-tag .chip');
  const cover = extractCover($);
  const body = toMarkdown(cleanArticleHtml($));
  const post = { slug, title, date, categories, tags, cover, body };
  return {
    ...post,
    markdown: `${buildFrontMatter(post)}\n\n${body}\n`,
  };
}

function collectPostFiles(root) {
  const files = [];
  function visit(dir) {
    for (const entry of readdirSync(dir)) {
      const fullPath = join(dir, entry);
      const stat = statSync(fullPath);
      if (stat.isDirectory()) visit(fullPath);
      if (stat.isFile() && entry === 'index.html' && /^20\d{2}\/\d{2}\/\d{2}\//.test(relative(root, fullPath))) {
        files.push(fullPath);
      }
    }
  }
  visit(root);
  return files.sort();
}

function copyDir(src, dest) {
  if (!existsSync(src)) return;
  mkdirSync(dest, { recursive: true });
  for (const entry of readdirSync(src)) {
    const from = join(src, entry);
    const to = join(dest, entry);
    if (statSync(from).isDirectory()) copyDir(from, to);
    else copyFileSync(from, to);
  }
}

function copyPostAssets(staticRoot, hexoRoot, postFiles) {
  for (const postFile of postFiles) {
    const srcDir = dirname(postFile);
    const relDir = relative(staticRoot, srcDir);
    const destDir = join(hexoRoot, 'source', relDir);
    mkdirSync(destDir, { recursive: true });
    for (const entry of readdirSync(srcDir)) {
      const from = join(srcDir, entry);
      if (entry === 'index.html' || !statSync(from).isFile()) continue;
      copyFileSync(from, join(destDir, entry));
    }
  }
}

async function main() {
  const [staticRoot, hexoRoot] = process.argv.slice(2);
  if (!staticRoot || !hexoRoot) {
    console.error('Usage: node scripts/extract-posts.mjs <static-site-root> <hexo-source-root>');
    process.exit(1);
  }

  const postsDir = join(hexoRoot, 'source', '_posts');
  mkdirSync(postsDir, { recursive: true });
  const files = collectPostFiles(staticRoot);
  for (const file of files) {
    const rel = relative(staticRoot, file);
    const post = await extractPost(readFileSync(file, 'utf8'), rel);
    writeFileSync(join(postsDir, `${post.slug}.md`), post.markdown);
  }

  copyPostAssets(staticRoot, hexoRoot, files);
  for (const dir of ['medias', 'css', 'js', 'libs', 'gallery']) {
    copyDir(join(staticRoot, dir), join(hexoRoot, 'source', dir));
  }
  for (const asset of ['favicon.png', 'favicon-old.png', 'CNAME']) {
    const from = join(staticRoot, asset);
    if (existsSync(from)) copyFileSync(from, join(hexoRoot, 'source', asset));
  }

  console.log(`Recovered ${files.length} posts into ${postsDir}`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
