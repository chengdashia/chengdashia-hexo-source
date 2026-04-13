import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();

test('build output includes Matery index pages for tags and categories', () => {
  assert.equal(existsSync(join(root, 'public/tags/index.html')), true);
  assert.equal(existsSync(join(root, 'public/categories/index.html')), true);
});

test('friends page renders recovered friend links', () => {
  const html = readFileSync(join(root, 'public/friends/index.html'), 'utf8');

  assert.match(html, /太阳当空丶赵/);
  assert.match(html, /不会写代码的小白/);
  assert.match(html, /https:\/\/zhaojiuyi\.github\.io\//);
});

test('SpringCloud XML snippets are rendered with Prism-compatible markup', () => {
  const html = readFileSync(join(root, 'public/2022/07/16/SpringCloud/index.html'), 'utf8');

  assert.match(html, /<pre class="line-numbers language-markup" data-language="markup">/);
  assert.match(html, /<code class="language-markup">/);
  assert.doesNotMatch(html, /<figure class="highlight xml">/);
});

test('site CSS has a local fallback for embedded KaTeX formulas', () => {
  const css = readFileSync(join(root, 'source/css/my.css'), 'utf8');

  assert.match(css, /\.katex(?:\s|\n)*\.katex-mathml/);
  assert.match(css, /clip:\s*rect\(1px,\s*1px,\s*1px,\s*1px\)/);
  assert.match(css, /\.katex(?:\s|\n)*\.katex-html/);
  assert.match(css, /display:\s*inline-block/);
});
