import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

const require = createRequire(import.meta.url);

async function loadCodeBlockScripts(html) {
  const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'http://localhost/' });
  const { window } = dom;
  global.window = window;
  global.document = window.document;
  const $ = require('jquery');
  window.$ = $;
  window.jQuery = $;
  window.document.queryCommandSupported = () => true;
  window.document.execCommand = (command) => {
    window.__execCommand = command;
    return true;
  };

  for (const file of [
    'source/libs/codeBlock/codeBlockFuction.js',
    'source/libs/codeBlock/codeLang.js',
    'source/libs/codeBlock/codeCopy.js',
    'source/libs/codeBlock/codeShrink.js',
  ]) {
    window.eval(readFileSync(join(process.cwd(), file), 'utf8'));
  }
  window.document.dispatchEvent(new window.Event('DOMContentLoaded', { bubbles: true }));
  await new Promise((resolve) => window.setTimeout(resolve, 0));
  return { window, $ };
}

test('code block toolbar supports Hexo highlight figure output', async () => {
  const { window, $ } = await loadCodeBlockScripts(`
    <article id="articleContent">
      <figure class="highlight bash">
        <table><tr>
          <td class="gutter"><pre><span class="line">1</span><br></pre></td>
          <td class="code"><pre><span class="line">echo hello</span><br></pre></td>
        </tr></table>
      </figure>
    </article>
  `);

  assert.equal($('.code-area').length, 1);
  assert.equal($('.code_lang').text(), 'bash');
  assert.equal($('.code_copy').length, 1);
  assert.equal($('.code-expand').length, 1);

  assert.doesNotThrow(() => $('.code_copy').trigger('click'));
  assert.equal(window.__execCommand, 'copy');

  $('.code-expand').trigger('click');
  assert.equal($('.code-area').hasClass('code-closed'), true);
});
