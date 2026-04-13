import test from 'node:test';
import assert from 'node:assert/strict';

import { cleanKatexMarkup, cleanMarkdownFormulas, extractLatexFromMathml } from '../tools/clean-katex-markup.mjs';

test('extracts the LaTeX half from duplicated KaTeX mathml text', () => {
  assert.equal(extractLatexFromMathml('E \\[ X \\] \\\\mathbb{E}\\[X\\]'), '\\mathbb{E}[X]');
  assert.equal(extractLatexFromMathml('X X'), 'X');
  assert.equal(extractLatexFromMathml('k k'), 'k');
  assert.equal(extractLatexFromMathml('w k w\\_k'), 'w_k');
  assert.equal(extractLatexFromMathml('w k ≠ E \\[ X \\] wk ≠ \\\\mathbb{E}\\[X\\]'), 'w_k \\neq \\mathbb{E}[X]');
  assert.equal(extractLatexFromMathml('k → ∞ k \\\\rightarrow \\\\infty'), 'k \\rightarrow \\infty');
  assert.equal(extractLatexFromMathml('g ( w ) = 0 g(w)=0'), 'g(w) = 0');
  assert.equal(extractLatexFromMathml('W Q W^Q'), 'W^Q');
  assert.equal(extractLatexFromMathml('v π ( s ′ ) v_\\pi(s\\’)'), "v_\\pi(s')");
  assert.equal(extractLatexFromMathml('v_{\\pi_1}(s)\\ge v_{\\pi_2}(s)'), 'v_{\\pi_1}(s)\\ge v_{\\pi_2}(s)');
  assert.equal(extractLatexFromMathml('{\\color{red}v_{\\pi}(s)}'), '{\\color{red}v_{\\pi}(s)}');
  assert.equal(extractLatexFromMathml('p ( r ∣ s , a ) p(r|s,a)'), 'p(r|s,a)');
  assert.equal(extractLatexFromMathml('w ∗ w^\\*'), 'w^*');
  assert.equal(
    extractLatexFromMathml('w i d e = (224 − k e r n e l _ s i z e+2 * p a d d i n g)/ s t r i d e+1 = 54 wide = (224-kernel\\_size+2 * padding)/ stride+1 = 54'),
    'wide = (224-kernel_size+2 * padding)/stride+1 = 54',
  );
});

test('replaces embedded inline and display KaTeX markup with markdown formulas', () => {
  const markdown = [
    '目标是 <span class="katex--inline"><span class="katex"><span class="katex-mathml"> E \\[ X \\] \\\\mathbb{E}\\[X\\] </span><span class="katex-html"><span>ignored</span></span></span></span>。',
    '<span class="katex--display"><span class="katex-display"><span class="katex"><span class="katex-mathml"> \\[ ( f ∗ g ) ( x ) = ∫ − ∞ ∞ f ( τ ) g ( x − τ ) d τ \\] \\[ (f \\* g)(x) = \\\\int\\_{-\\\\infty}^{\\\\infty} f(\\\\tau) g(x - \\\\tau) d\\\\tau \\] </span><span class="katex-html"><span>ignored</span></span></span></span></span>',
  ].join('\n');

  const cleaned = cleanKatexMarkup(markdown);

  assert.equal(
    cleaned,
    [
      '目标是 $\\mathbb{E}[X]$。',
      '$$',
      '(f * g)(x) = \\int_{-\\infty}^{\\infty}f(\\tau)g(x-\\tau)d\\tau',
      '$$',
    ].join('\n'),
  );
});

test('normalizes formulas already converted to markdown delimiters', () => {
  const markdown = '变量 $X X$ 和第 $k k$ 步，目标 $g(w) = 0$。\n$$\nw k w\\_k\n$$';

  assert.equal(cleanMarkdownFormulas(markdown), '变量 $X$ 和第 $k$ 步，目标 $g(w) = 0$。\n$$\nw_k\n$$');
});
