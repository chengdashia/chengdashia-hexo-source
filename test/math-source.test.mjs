import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import katex from 'katex';

const postsRoot = join(process.cwd(), 'source/_posts');

function markdownFiles(dir) {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    const stats = statSync(path);
    if (stats.isDirectory()) return markdownFiles(path);
    return entry.endsWith('.md') ? [path] : [];
  });
}

function withoutCode(markdown) {
  return markdown
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]*`/g, '');
}

function formulas(markdown) {
  const matches = [];
  const pattern = /\$\$([\s\S]*?)\$\$|(?<!\\)\$([^$\n]+?)(?<!\\)\$/g;
  let match;

  while ((match = pattern.exec(withoutCode(markdown))) !== null) {
    const body = (match[1] ?? match[2]).trim();
    if (body) {
      matches.push({
        body,
        displayMode: match[1] !== undefined,
        line: markdown.slice(0, match.index).split('\n').length,
      });
    }
  }

  return matches;
}

test('post markdown no longer contains embedded KaTeX HTML exports', () => {
  const offenders = markdownFiles(postsRoot).filter((file) => {
    const markdown = readFileSync(file, 'utf8');
    return /<span class="katex|katex-mathml|katex-html/.test(markdown);
  });

  assert.deepEqual(offenders, []);
});

test('all post markdown formulas are parseable by KaTeX', () => {
  const errors = [];

  for (const file of markdownFiles(postsRoot)) {
    for (const formula of formulas(readFileSync(file, 'utf8'))) {
      try {
        katex.renderToString(formula.body, {
          displayMode: formula.displayMode,
          throwOnError: true,
          strict: false,
        });
      } catch (error) {
        errors.push(`${file}:${formula.line}: ${error.message} :: ${formula.body}`);
      }
    }
  }

  assert.deepEqual(errors, []);
});
