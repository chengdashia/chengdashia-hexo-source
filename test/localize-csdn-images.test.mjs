import test from 'node:test';
import assert from 'node:assert/strict';

import * as localizer from '../tools/localize-csdn-images.mjs';

test('rewrites CSDN image URLs to the Hexo post asset path', () => {
  assert.equal(typeof localizer.rewriteMarkdownImageUrls, 'function');

  const markdown = [
    '---',
    'title: VMware 安装 CentOS7',
    'date: 2024-01-19 12:40:45',
    'csdn: https://blog.csdn.net/m0_49683806/article/details/135694722',
    '---',
    '',
    '![截图](https://i-blog.csdnimg.cn/blog_migrate/78051a358278dd13076abe1f90b56239.png)',
    '<img src="https://img-blog.csdnimg.cn/example.jpeg" alt="html image">',
  ].join('\n');

  const result = localizer.rewriteMarkdownImageUrls(markdown, {
    postSlug: 'VMware-安装-CentOS7',
    assetUrlBase: '/2024/01/19/VMware-安装-CentOS7',
  });

  assert.deepEqual(result.images.map((image) => image.fileName), [
    '78051a358278dd13076abe1f90b56239.png',
    'example.jpeg',
  ]);
  assert.match(result.markdown, /!\[截图\]\(\/2024\/01\/19\/VMware-安装-CentOS7\/78051a358278dd13076abe1f90b56239\.png\)/);
  assert.match(result.markdown, /<img src="\/2024\/01\/19\/VMware-安装-CentOS7\/example\.jpeg" alt="html image">/);
  assert.doesNotMatch(result.markdown, /csdnimg/);
});

test('keeps duplicate image basenames unique within one post', () => {
  const first = 'https://i-blog.csdnimg.cn/blog_migrate/repeated.png';
  const second = 'https://img-blog.csdnimg.cn/repeated.png';
  const markdown = `![a](${first})\n![b](${second})\n![a again](${first})`;

  const result = localizer.rewriteMarkdownImageUrls(markdown, {
    postSlug: 'sample',
    assetUrlBase: '/2024/01/01/sample',
  });

  assert.deepEqual(result.images.map((image) => image.fileName), [
    'repeated.png',
    'repeated-2.png',
  ]);
  assert.match(result.markdown, /!\[a\]\(\/2024\/01\/01\/sample\/repeated\.png\)/);
  assert.match(result.markdown, /!\[b\]\(\/2024\/01\/01\/sample\/repeated-2\.png\)/);
  assert.match(result.markdown, /!\[a again\]\(\/2024\/01\/01\/sample\/repeated\.png\)/);
});
