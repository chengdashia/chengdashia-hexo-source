import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { extractPost } from '../tools/extract-posts.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));

test('extracts front matter and converts article HTML to markdown', async () => {
  const html = readFileSync(join(__dirname, 'fixtures/post.html'), 'utf8');
  const post = await extractPost(html, '2022/05/16/hadoop/index.html');

  assert.equal(post.slug, 'hadoop');
  assert.equal(post.title, '示例文章');
  assert.equal(post.date, '2022-05-16');
  assert.deepEqual(post.categories, ['hadoop']);
  assert.deepEqual(post.tags, ['hadoop', 'kafka']);
  assert.equal(post.cover, '/medias/index/6.jpg');
  assert.match(post.markdown, /^---\ntitle: 示例文章\n/m);
  assert.match(post.markdown, /categories:\n- hadoop/);
  assert.match(post.markdown, /tags:\n- hadoop\n- kafka/);
  assert.match(post.markdown, /## 标题/);
  assert.match(post.markdown, /!\[配图\]\(\/2022\/05\/16\/hadoop\/image\.png\)/);
  assert.match(post.markdown, /``` bash\necho hello\n```/);
});
