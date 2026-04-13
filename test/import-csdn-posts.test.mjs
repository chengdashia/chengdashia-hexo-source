import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildExistingPostIndex,
  collectArticleUrls,
  extractCsdnPost,
  isExistingPost,
  slugifyTitle,
} from '../tools/import-csdn-posts.mjs';

const articleHtml = `
<!doctype html>
<html>
<head>
  <script type="application/ld+json">
    {"datePublished":"2024-10-22T09:22:38+08:00","headline":"使用Docker部署Python Flask（深度学习）应用"}
  </script>
</head>
<body>
  <h1 class="title-article" id="articleContentId">使用Docker部署Python Flask（深度学习）应用</h1>
  <span class="time blog-postTime" data-time="2024-10-22 09:22:38"></span>
  <div class="article-tag">
    <a class="tag-link-new">#python</a>
    <a class="tag-link-new">#docker</a>
  </div>
  <a class="item-target" title="Docker"><span class="tit">Docker</span></a>
  <div id="content_views" class="markdown_views">
    <svg><path id="raphael-marker-block"></path></svg>
    <div class="toc"><h4>目录</h4></div>
    <h2><a name="t0"></a>创建 Flask 应用</h2>
    <p>部署示例</p>
    <pre><code class="prism language-python"><span class="token keyword">print</span>(&quot;hello&quot;)</code></pre>
    <p><img src="https://img-blog.csdnimg.cn/example.png" alt="运行截图"></p>
  </div>
</body>
</html>
`;

test('collectArticleUrls extracts unique CSDN article URLs', () => {
  const html = `
    <a href="https://blog.csdn.net/m0_49683806/article/details/143138863">one</a>
    <a href="https://blog.csdn.net/m0_49683806/article/details/143138863?spm=1001">dup</a>
    <a href="//blog.csdn.net/m0_49683806/article/details/139443499">two</a>
  `;

  assert.deepEqual(collectArticleUrls(html), [
    'https://blog.csdn.net/m0_49683806/article/details/139443499',
    'https://blog.csdn.net/m0_49683806/article/details/143138863',
  ]);
});

test('extractCsdnPost builds Hexo markdown from article HTML', async () => {
  const post = await extractCsdnPost(
    articleHtml,
    'https://blog.csdn.net/m0_49683806/article/details/143138863',
  );

  assert.equal(post.id, '143138863');
  assert.equal(post.title, '使用Docker部署Python Flask（深度学习）应用');
  assert.equal(post.date, '2024-10-22 09:22:38');
  assert.deepEqual(post.categories, ['Docker']);
  assert.deepEqual(post.tags, ['python', 'docker']);
  assert.equal(post.slug, '使用Docker部署Python-Flask-深度学习-应用');
  assert.match(post.markdown, /^---\ntitle: 使用Docker部署Python Flask（深度学习）应用\n/m);
  assert.match(post.markdown, /csdn: https:\/\/blog\.csdn\.net\/m0_49683806\/article\/details\/143138863/);
  assert.match(post.markdown, /## 创建 Flask 应用/);
  assert.match(post.markdown, /``` python\nprint\("hello"\)\n```/);
  assert.match(post.markdown, /!\[运行截图\]\(https:\/\/img-blog\.csdnimg\.cn\/example\.png\)/);
  assert.doesNotMatch(post.markdown, /目录/);
});

test('buildExistingPostIndex and isExistingPost detect existing titles and source URLs', () => {
  const existing = buildExistingPostIndex([
    {
      file: 'source/_posts/docker.md',
      content: `---\ntitle: 使用Docker部署Python Flask（深度学习）应用\ndate: 2024-10-22\n---\n`,
    },
    {
      file: 'source/_posts/fedadapt.md',
      content: `---\ntitle: FedAdapt\ncsdn: https://blog.csdn.net/m0_49683806/article/details/135693760\n---\n`,
    },
  ]);

  assert.equal(isExistingPost(existing, { title: '使用Docker部署Python Flask（深度学习）应用', id: '143138863' }), true);
  assert.equal(isExistingPost(existing, { title: '另一个标题', id: '135693760' }), true);
  assert.equal(isExistingPost(existing, { title: '另一个标题', id: '139443499' }), false);
});

test('slugifyTitle keeps readable Chinese names and removes unsafe path characters', () => {
  assert.equal(slugifyTitle('Windows10+CLion+OpenCV4.5.2开发环境搭建'), 'Windows10-CLion-OpenCV4-5-2开发环境搭建');
  assert.equal(slugifyTitle('Docker 的资源控制'), 'Docker-的资源控制');
});
