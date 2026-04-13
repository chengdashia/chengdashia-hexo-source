import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { renderMath } = require('../scripts/render-math.js');

test('renders inline and display markdown formulas to KaTeX HTML', () => {
  const rendered = renderMath('期望 $\\mathbb{E}[X]$。\n$$\nw_k \\neq \\mathbb{E}[X]\n$$');

  assert.match(rendered, /class="katex"/);
  assert.match(rendered, /class="katex-display"/);
  assert.doesNotMatch(rendered, /\$\\mathbb/);
  assert.doesNotMatch(rendered, /\$\$/);
});

test('does not render math delimiters inside code spans or fences', () => {
  const rendered = renderMath('正文 $x_i$，代码 `$x_i$`。\n```bash\necho \"$HOME\"\n```');

  assert.match(rendered, /class="katex"/);
  assert.match(rendered, /`\$x_i\$`/);
  assert.match(rendered, /echo "\$HOME"/);
});
