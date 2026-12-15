'use strict';
const hljs = require('highlight.js/lib/core');
for (const language of ['java', 'python', 'powershell', 'bash', 'javascript', 'json', 'xml', 'css', 'sql']) {
    hljs.registerLanguage(language, require('highlight.js/lib/languages/' + language));
}
const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[ch]));
const aliases = { js: 'javascript', sh: 'bash', shell: 'bash', ps1: 'powershell', html: 'xml' };
const labels = {
    java: 'Java', python: 'Python', powershell: 'PowerShell', bash: 'Bash',
    javascript: 'JavaScript', json: 'JSON', xml: 'HTML / XML',
    css: 'CSS', sql: 'SQL', text: 'Văn bản / kết quả'
};
function renderCode({ text, lang }) {
    const raw = (lang || 'text').trim().split(/\s+/)[0].toLowerCase();
    const language = aliases[raw] || raw;
    const supported = !!hljs.getLanguage(language);
    const code = supported
        ? hljs.highlight(text, { language, ignoreIllegals: true }).value
        : escapeHtml(text);
    const label = labels[language] || 'Văn bản / kết quả';
    return '<div class="code-block"><div class="code-language">' + label +
        '</div><pre><code class="hljs language-' + escapeHtml(supported ? language : 'plaintext') +
        '">' + code + '</code></pre></div>\n';
}
function renderInlineCode({ text }) {
    // Code ngắn nằm trong câu vẫn được tô màu; tên file/văn bản giữ màu trung tính.
    const language = /^(?:git|npm|node|javac|javadoc)\s/.test(text) ? 'bash'
        : /(?:[;=(){}]|\b(?:int|long|double|float|boolean|char|String|public|static|null|true|false|new|import)\b)/.test(text)
            ? 'java' : null;
    const content = language
        ? hljs.highlight(text, { language, ignoreIllegals: true }).value
        : escapeHtml(text);
    return '<code class="inline-code">' + content + '</code>';
}
module.exports = { renderCode, renderInlineCode };
