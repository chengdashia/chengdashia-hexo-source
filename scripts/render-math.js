const katex = require('katex');

function protectCode(markdown) {
  const blocks = [];
  const protectedMarkdown = markdown
    .replace(/```[\s\S]*?```/g, (block) => {
      const token = `@@MATH_RENDER_CODE_BLOCK_${blocks.length}@@`;
      blocks.push(block);
      return token;
    })
    .replace(/`[^`\n]*`/g, (block) => {
      const token = `@@MATH_RENDER_CODE_BLOCK_${blocks.length}@@`;
      blocks.push(block);
      return token;
    });

  return {
    markdown: protectedMarkdown,
    restore(value) {
      return value.replace(/@@MATH_RENDER_CODE_BLOCK_(\d+)@@/g, (_, index) => blocks[Number(index)]);
    },
  };
}

function renderFormula(latex, displayMode) {
  return katex.renderToString(latex.trim(), {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

function renderMath(markdown) {
  const protectedCode = protectCode(markdown);
  const rendered = protectedCode.markdown
    .replace(/\$\$([\s\S]*?)\$\$/g, (_, body) => renderFormula(body, true))
    .replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (_, body) => renderFormula(body, false));

  return protectedCode.restore(rendered);
}

if (typeof hexo !== 'undefined') {
  hexo.extend.filter.register('before_post_render', (data) => {
    data.content = renderMath(data.content);
    return data;
  });
}

module.exports = {
  renderMath,
};
