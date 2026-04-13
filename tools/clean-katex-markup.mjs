import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as cheerio from 'cheerio';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function normalizeMathText(text) {
  return text
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\\{2,}([A-Za-z]+)/g, '\\$1')
    .replace(/\\([_[\]*|'])/g, '$1')
    .replace(/\s*([{}()[\],:+\-])\s*/g, '$1')
    .replace(/\s*=\s*/g, ' = ')
    .replace(/\s*(≈|≠|≤|≥|→|∈|×|∗)\s*/g, ' $1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

function stripDisplayDelimiters(text) {
  const duplicateDisplayBoundary = text.lastIndexOf('\\] \\[');
  if (duplicateDisplayBoundary !== -1) {
    text = `\\[${text.slice(duplicateDisplayBoundary + '\\] \\['.length)}`;
  }

  const trimmed = text.trim();
  if (trimmed.startsWith('\\[') && trimmed.endsWith('\\]')) {
    return trimmed.slice(2, -2).trim();
  }

  return trimmed;
}

function canonicalMath(text) {
  return normalizeMathText(text)
    .replace(/\\([A-Za-z]+)/g, '$1')
    .replace(/−/g, '-')
    .replace(/∗/g, '*')
    .replace(/∣/g, '|')
    .replace(/[’′]/g, "'")
    .replace(/[{}\[\]_\s^*]/g, '')
    .replace(/≈/g, '=')
    .replace(/≠/g, '!=')
    .replace(/→/g, '->')
    .replace(/∈/g, 'in');
}

function suffixByDuplicate(text) {
  let best = '';

  for (let i = 1; i <= text.length - 1; i += 1) {
    if (!/\s/.test(text[i - 1])) continue;

    const prefix = text.slice(0, i).trim();
    const suffix = text.slice(i).trim();
    if (!prefix || !suffix) continue;

    if (canonicalMath(prefix) === canonicalMath(suffix)) {
      best = suffix;
    }
  }

  return best;
}

function tokenStartBefore(text, index) {
  let start = index;
  while (start > 0 && !/\s/.test(text[start - 1])) start -= 1;
  return start;
}

function previousTokenStart(text, index) {
  let end = index;
  while (end > 0 && /\s/.test(text[end - 1])) end -= 1;
  let start = end;
  while (start > 0 && !/\s/.test(text[start - 1])) start -= 1;
  return start;
}

function suffixByLatexCommand(text) {
  const command = text.match(/\\([A-Za-z]+)/);
  if (!command || command.index === undefined) return '';

  let start = tokenStartBefore(text, command.index);
  const commandName = command[1];
  const charBeforeCommand = text[command.index - 1] ?? '';
  const before = text.slice(0, start).trimEnd();
  const relationBeforeCommand = before.match(/(.+?)([≠≈≤≥=<>→∈|])\s*$/);

  if (!/\s|[{}:=+\-*/|(_^]/.test(charBeforeCommand) && commandName !== 'rightarrow') {
    start = command.index;
  } else if (relationBeforeCommand) {
    start = previousTokenStart(text, before.length - relationBeforeCommand[2].length);
  } else if (['in', 'rightarrow', 'to', 'neq', 'le', 'ge', 'approx', 'times'].includes(commandName)) {
    start = previousTokenStart(text, start);
  }

  return text.slice(start).trim();
}

function polishLatex(text) {
  return stripDisplayDelimiters(text)
    .replace(/\\{2,}([A-Za-z]+)/g, '\\$1')
    .replace(/\\([_[\]*|'])/g, '$1')
    .replace(/≠/g, '\\neq')
    .replace(/≈/g, '\\approx')
    .replace(/≤/g, '\\le')
    .replace(/≥/g, '\\ge')
    .replace(/→/g, '\\rightarrow')
    .replace(/∈/g, '\\in')
    .replace(/∣/g, '|')
    .replace(/[’′]/g, "'")
    .replace(/\\'/g, "'")
    .replace(/∞/g, '\\infty')
    .replace(/∑/g, '\\sum')
    .replace(/∫/g, '\\int')
    .replace(/×/g, '\\times')
    .replace(/∗/g, '*')
    .replace(/\b([A-Za-z])([A-Za-z0-9])\s+(\\neq|\\approx|\\le|\\ge|=|\\rightarrow|\\in)\b/g, '$1_$2 $3')
    .replace(/\s*([{}()[\],:+\-])\s*/g, '$1')
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s*=\s*/g, ' = ')
    .replace(/\s+(\\neq|\\approx|\\le|\\ge|=|\\rightarrow|\\in|\\times)\s+/g, ' $1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractLatexFromMathml(mathmlText) {
  const raw = mathmlText
    .replace(/\u200b/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\\{2,}([A-Za-z]+)/g, '\\$1');
  const hasDisplayDelimiter = raw.includes('\\] \\[') || (raw.startsWith('\\[') && raw.endsWith('\\]'));
  const displayStripped = stripDisplayDelimiters(raw);
  if (hasDisplayDelimiter) {
    return polishLatex(displayStripped);
  }

  const normalized = normalizeMathText(displayStripped);
  const duplicateSuffix = suffixByDuplicate(displayStripped);

  if (duplicateSuffix) {
    return polishLatex(duplicateSuffix);
  }

  const commandSuffix = suffixByLatexCommand(displayStripped);
  if (commandSuffix) {
    return polishLatex(commandSuffix);
  }

  return polishLatex(displayStripped);
}

function findKatexSpanEnd(markdown, start) {
  const tagPattern = /<\/?span\b[^>]*>/gi;
  tagPattern.lastIndex = start;
  let depth = 0;
  let match;

  while ((match = tagPattern.exec(markdown)) !== null) {
    if (match[0].startsWith('</')) {
      depth -= 1;
      if (depth === 0) return tagPattern.lastIndex;
    } else {
      depth += 1;
    }
  }

  return -1;
}

export function cleanKatexMarkup(markdown) {
  const startPattern = /<span class="katex--(inline|display)"[^>]*>/g;
  let result = '';
  let cursor = 0;
  let match;

  while ((match = startPattern.exec(markdown)) !== null) {
    const end = findKatexSpanEnd(markdown, match.index);
    if (end === -1) continue;

    const fragment = markdown.slice(match.index, end);
    const $ = cheerio.load(fragment, { xmlMode: false, decodeEntities: false });
    const mathmlText = $('.katex-mathml').first().text();
    if (!mathmlText.trim()) continue;

    const latex = extractLatexFromMathml(mathmlText);
    const replacement = match[1] === 'display' ? `$$\n${latex}\n$$` : `$${latex}$`;

    result += markdown.slice(cursor, match.index);
    result += replacement;
    cursor = end;
    startPattern.lastIndex = end;
  }

  result += markdown.slice(cursor);
  return result;
}

function protectCode(markdown) {
  const blocks = [];
  const protectedMarkdown = markdown
    .replace(/```[\s\S]*?```/g, (block) => {
      const token = `@@KATEX_CLEAN_CODE_BLOCK_${blocks.length}@@`;
      blocks.push(block);
      return token;
    })
    .replace(/`[^`\n]*`/g, (block) => {
      const token = `@@KATEX_CLEAN_CODE_BLOCK_${blocks.length}@@`;
      blocks.push(block);
      return token;
    });

  return {
    markdown: protectedMarkdown,
    restore(value) {
      return value.replace(/@@KATEX_CLEAN_CODE_BLOCK_(\d+)@@/g, (_, index) => blocks[Number(index)]);
    },
  };
}

export function cleanMarkdownFormulas(markdown) {
  const protectedCode = protectCode(markdown);

  const cleaned = protectedCode.markdown
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, body) => `$$\n${extractLatexFromMathml(body)}\n$$`)
    .replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (_, body) => `$${extractLatexFromMathml(body)}$`);

  return protectedCode.restore(cleaned);
}

function markdownFiles(dir) {
  const entries = readdirSync(dir);
  const files = [];

  for (const entry of entries) {
    const path = join(dir, entry);
    const stats = statSync(path);
    if (stats.isDirectory()) {
      files.push(...markdownFiles(path));
    } else if (entry.endsWith('.md')) {
      files.push(path);
    }
  }

  return files;
}

export function cleanPostFiles(postsDir = join(root, 'source/_posts')) {
  const changed = [];

  for (const file of markdownFiles(postsDir)) {
    const original = readFileSync(file, 'utf8');
    const cleaned = cleanMarkdownFormulas(cleanKatexMarkup(original));
    if (cleaned !== original) {
      writeFileSync(file, cleaned);
      changed.push(file);
    }
  }

  return changed;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const changed = cleanPostFiles();
  console.log(`Cleaned ${changed.length} Markdown file(s).`);
  for (const file of changed) {
    console.log(file);
  }
}
