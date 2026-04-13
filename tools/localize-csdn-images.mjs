import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import process from 'node:process';

const CSDN_IMAGE_HOST_PATTERN = /(?:^|\.)csdnimg\.cn$/i;

function isCsdnImageUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) && CSDN_IMAGE_HOST_PATTERN.test(url.hostname);
  } catch {
    return false;
  }
}

function frontMatterValue(markdown, name) {
  const frontMatter = markdown.match(/^---\n([\s\S]*?)\n---/)?.[1] || '';
  return frontMatter.match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1]?.trim().replace(/^['"]|['"]$/g, '') || '';
}

function assetDatePath(markdown) {
  const date = frontMatterValue(markdown, 'date');
  const match = date.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return null;
  return `${match[1]}/${match[2]}/${match[3]}`;
}

function sanitizeFileName(value) {
  return String(value || 'image')
    .replace(/[?#].*$/, '')
    .replace(/[/\\:*?"<>|]+/g, '-')
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '') || 'image';
}

function imageFileName(urlValue) {
  const url = new URL(urlValue);
  let fileName = sanitizeFileName(basename(url.pathname));
  if (!extname(fileName)) fileName += '.png';
  return fileName;
}

function uniqueFileName(preferredName, usedNames) {
  const extension = extname(preferredName);
  const stem = extension ? preferredName.slice(0, -extension.length) : preferredName;
  let candidate = preferredName;
  let suffix = 2;
  while (usedNames.has(candidate)) {
    candidate = `${stem}-${suffix}${extension}`;
    suffix += 1;
  }
  usedNames.add(candidate);
  return candidate;
}

export function rewriteMarkdownImageUrls(markdown, options) {
  const { assetUrlBase } = options;
  const urlToLocal = new Map();
  const usedNames = new Set();
  const images = [];

  function localize(url) {
    if (!isCsdnImageUrl(url)) return url;
    if (!urlToLocal.has(url)) {
      const fileName = uniqueFileName(imageFileName(url), usedNames);
      const localUrl = `${assetUrlBase}/${fileName}`;
      urlToLocal.set(url, { url, fileName, localUrl });
      images.push(urlToLocal.get(url));
    }
    return urlToLocal.get(url).localUrl;
  }

  let rewritten = markdown.replace(/(!\[[^\]]*\]\()((?:https?:\/\/)[^)]+csdnimg\.cn[^)]*)(\))/gi, (_match, start, url, end) => {
    return `${start}${localize(url)}${end}`;
  });

  rewritten = rewritten.replace(/(<img\b[^>]*\bsrc=["'])((?:https?:\/\/)[^"']+csdnimg\.cn[^"']*)(["'][^>]*>)/gi, (_match, start, url, end) => {
    return `${start}${localize(url)}${end}`;
  });

  return { markdown: rewritten, images };
}

export function postAssetInfo(postPath, markdown) {
  const datePath = assetDatePath(markdown);
  if (!datePath) return null;
  const postSlug = basename(postPath, extname(postPath));
  const assetUrlBase = `/${datePath}/${postSlug}`;
  const assetDir = join('source', datePath, postSlug);
  return { assetDir, assetUrlBase, postSlug };
}

function downloadImage(image, assetDir) {
  const targetPath = join(assetDir, image.fileName);
  if (existsSync(targetPath) && statSync(targetPath).size > 0) return false;
  execFileSync('curl', [
    '-fsSL',
    '--compressed',
    '--retry',
    '3',
    '--retry-delay',
    '1',
    '--connect-timeout',
    '20',
    '--max-time',
    '120',
    '-A',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/123 Safari/537.36',
    '-H',
    'referer: https://blog.csdn.net/',
    '-o',
    targetPath,
    image.url,
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  return true;
}

function localizePost(postPath, write) {
  const markdown = readFileSync(postPath, 'utf8');
  if (!/^csdn:/m.test(markdown)) return { skipped: true, imageCount: 0 };
  const info = postAssetInfo(postPath, markdown);
  if (!info) throw new Error(`Unable to derive post asset directory for ${postPath}`);
  const result = rewriteMarkdownImageUrls(markdown, info);
  if (!result.images.length) return { skipped: true, imageCount: 0 };

  if (write) {
    mkdirSync(info.assetDir, { recursive: true });
    for (const image of result.images) downloadImage(image, info.assetDir);
    writeFileSync(postPath, result.markdown);
  }

  return { skipped: false, imageCount: result.images.length, assetDir: info.assetDir };
}

function main() {
  const args = process.argv.slice(2);
  const write = args.includes('--write');
  const postsDir = args.find((arg) => !arg.startsWith('--')) || 'source/_posts';
  const posts = readdirSync(postsDir)
    .filter((entry) => entry.endsWith('.md'))
    .map((entry) => join(postsDir, entry));
  let postCount = 0;
  let imageCount = 0;
  const failed = [];

  for (const post of posts) {
    try {
      const result = localizePost(post, write);
      if (!result.skipped) {
        postCount += 1;
        imageCount += result.imageCount;
        console.log(`${write ? 'Localized' : 'Would localize'} ${result.imageCount} images in ${post}`);
      }
    } catch (error) {
      failed.push(`${post}: ${error.message}`);
    }
  }

  console.log(`${write ? 'Localized' : 'Would localize'} ${imageCount} images across ${postCount} posts`);
  if (failed.length) {
    console.error(`Failed ${failed.length} posts`);
    for (const failure of failed) console.error(`! ${failure}`);
    process.exitCode = 1;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main();
}
