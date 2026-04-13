import { statSync, readFileSync } from 'node:fs';

const indexHtml = readFileSync('public/index.html', 'utf8');
const searchSize = statSync('public/search.xml').size;
const failures = [];

if (searchSize > 1_000_000) {
  failures.push(`search.xml is ${(searchSize / 1024 / 1024).toFixed(2)}MB; expected <= 1.00MB`);
}

if (indexHtml.includes('https://ssl.captcha.qq.com/TCaptcha.js')) {
  failures.push('Tencent captcha script is loaded on the home page');
}

if (indexHtml.includes('preload="auto"') || indexHtml.includes("preload='auto'")) {
  failures.push('Music/video preload is still set to auto');
}

if (!indexHtml.includes("$input.addEventListener('focus', loadSearchData)") ||
    !indexHtml.includes("$input.addEventListener('input', loadSearchData)")) {
  failures.push('Search data is not deferred until search interaction');
}

const articleImageCount = (indexHtml.match(/<img src="\/medias\/featureimages\//g) || []).length;
const lazyImageCount = (indexHtml.match(/loading="lazy"/g) || []).length;
if (articleImageCount > 0 && lazyImageCount < articleImageCount) {
  failures.push(`Only ${lazyImageCount}/${articleImageCount} article images use loading="lazy"`);
}

if (failures.length > 0) {
  console.error('Performance budget failed:');
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log('Performance budget passed');
